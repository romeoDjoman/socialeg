package com.flinsc.legal.api.service;

import com.flinsc.legal.api.model.DocumentNode;
import com.flinsc.legal.api.model.LegalArticle;
import com.flinsc.legal.api.model.LegalDocument;
import com.flinsc.legal.api.repository.DocumentNodeRepository;
import com.flinsc.legal.api.repository.LegalArticleRepository;
import com.flinsc.legal.api.repository.LegalDocumentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.dataformat.csv.CsvMapper;
import com.fasterxml.jackson.dataformat.csv.CsvSchema;

import java.time.LocalDateTime;
import java.util.*;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

@Service
public class LegalImportService {

    @Autowired
    private LegalDocumentRepository documentRepository;

    @Autowired
    private DocumentNodeRepository nodeRepository;

    @Autowired
    private LegalArticleRepository articleRepository;

    private final ObjectMapper objectMapper = new ObjectMapper();
    private final CsvMapper csvMapper = new CsvMapper();

    private static final Pattern HEADER_PATTERN = Pattern.compile("^(#+)\\s+(.*)$");
    private static final Pattern ARTICLE_PATTERN = Pattern.compile("^####\\s+Article\\s+(.*?)\\s*:(.*)$", Pattern.CASE_INSENSITIVE);
    private static final Pattern SIMPLE_ARTICLE_PATTERN = Pattern.compile("^####\\s+Article\\s+(.*)$", Pattern.CASE_INSENSITIVE);

    @Transactional
    public void importMarkdown(Long documentId, String content, boolean clearExisting) {
        LegalDocument document = getDocument(documentId);
        if (clearExisting) clearData(documentId);

        String[] lines = content.split("\n");
        Map<Integer, DocumentNode> lastNodeAtLevel = new HashMap<>();
        LegalArticle currentArticle = null;
        StringBuilder currentContent = new StringBuilder();

        int orderIndex = 1;

        for (String line : lines) {
            line = line.trim();
            if (line.isEmpty()) continue;

            Matcher headerMatcher = HEADER_PATTERN.matcher(line);
            if (headerMatcher.matches()) {
                if (currentArticle != null) {
                    saveArticleWithContent(currentArticle, currentContent);
                    currentArticle = null;
                    currentContent = new StringBuilder();
                }

                int level = headerMatcher.group(1).length();
                String title = headerMatcher.group(2).trim();

                Matcher articleMatcher = ARTICLE_PATTERN.matcher(line);
                Matcher simpleArticleMatcher = SIMPLE_ARTICLE_PATTERN.matcher(line);

                if (level == 4 && (articleMatcher.matches() || simpleArticleMatcher.matches())) {
                    String number = extractArticleNumber(articleMatcher, simpleArticleMatcher);
                    String articleTitle = extractArticleTitle(articleMatcher);
                    
                    DocumentNode parentNode = lastNodeAtLevel.get(3);
                    currentArticle = createBaseArticle(document, parentNode, number, articleTitle);
                } else {
                    String levelType = getLevelType(level);
                    DocumentNode parentNode = (level > 1) ? lastNodeAtLevel.get(level - 1) : null;
                    
                    DocumentNode node = nodeRepository.save(new DocumentNode(null, document, parentNode, levelType, title, 
                            generateSlug(title), orderIndex++));
                    
                    lastNodeAtLevel.put(level, node);
                    for (int i = level + 1; i <= 4; i++) lastNodeAtLevel.remove(i);
                }
            } else if (currentArticle != null) {
                currentContent.append(line).append("\n");
            }
        }
        if (currentArticle != null) saveArticleWithContent(currentArticle, currentContent);
    }

    @Transactional
    public void importJson(Long documentId, String content, boolean clearExisting) throws Exception {
        LegalDocument document = getDocument(documentId);
        if (clearExisting) clearData(documentId);

        JsonNode root = objectMapper.readTree(content);
        if (root.has("nodes")) {
            processJsonNodes(document, null, root.get("nodes"), 1);
        }
    }

    private void processJsonNodes(LegalDocument document, DocumentNode parent, JsonNode nodes, int orderStart) {
        int order = orderStart;
        for (JsonNode nodeJson : nodes) {
            DocumentNode node = nodeRepository.save(new DocumentNode(
                null, document, parent, 
                nodeJson.get("levelType").asText(), 
                nodeJson.get("title").asText(),
                generateSlug(nodeJson.get("title").asText()),
                order++
            ));

            if (nodeJson.has("articles")) {
                for (JsonNode artJson : nodeJson.get("articles")) {
                    articleRepository.save(new LegalArticle(
                        null, document, node,
                        artJson.get("number").asText(),
                        artJson.has("title") ? artJson.get("title").asText() : "",
                        artJson.has("excerpt") ? artJson.get("excerpt").asText() : "",
                        artJson.get("content").asText(),
                        LocalDateTime.now(), new ArrayList<>(), "ACTIVE", null
                    ));
                }
            }

            if (nodeJson.has("children")) {
                processJsonNodes(document, node, nodeJson.get("children"), 1);
            }
        }
    }

    @Transactional
    public void importCsv(Long documentId, String content, boolean clearExisting) throws Exception {
        LegalDocument document = getDocument(documentId);
        if (clearExisting) clearData(documentId);

        CsvSchema schema = CsvSchema.emptySchema().withHeader();
        List<Map<String, String>> rows = new ArrayList<>();
        csvMapper.readerFor(Map.class).with(schema).readValues(content).forEachRemaining(row -> {
            rows.add((Map<String, String>) row);
        });

        Map<String, DocumentNode> levelToNode = new HashMap<>(); // Key: level_type + title
        Map<Integer, DocumentNode> lastActiveNodes = new HashMap<>(); // By level index 1-4

        int orderIndex = 1;

        for (Map<String, String> row : rows) {
            String[] levels = { row.get("Livre"), row.get("Titre"), row.get("Chapitre"), row.get("Section") };
            DocumentNode currentParent = null;

            for (int i = 0; i < levels.length; i++) {
                String title = levels[i];
                if (title != null && !title.trim().isEmpty()) {
                    int levelIdx = i + 1;
                    String levelType = getLevelType(levelIdx);
                    
                    // Check if this node already exists in our current path
                    DocumentNode existing = lastActiveNodes.get(levelIdx);
                    if (existing == null || !existing.getTitle().equals(title)) {
                        DocumentNode parent = (i > 0) ? lastActiveNodes.get(i) : null;
                        DocumentNode newNode = nodeRepository.save(new DocumentNode(
                            null, document, parent, levelType, title, 
                            generateSlug(title), orderIndex++
                        ));
                        lastActiveNodes.put(levelIdx, newNode);
                        // Reset deeper levels
                        for (int k = levelIdx + 1; k <= 4; k++) lastActiveNodes.remove(k);
                        currentParent = newNode;
                    } else {
                        currentParent = existing;
                    }
                } else if (i > 0 && lastActiveNodes.get(i) != null) {
                    currentParent = lastActiveNodes.get(i);
                }
            }

            // Article info
            String artNum = row.get("ArticleNumber");
            if (artNum != null && !artNum.trim().isEmpty()) {
                articleRepository.save(new LegalArticle(
                    null, document, currentParent, artNum,
                    row.getOrDefault("ArticleTitle", ""),
                    "", row.getOrDefault("ArticleContent", ""),
                    LocalDateTime.now(), new ArrayList<>(), "ACTIVE", null
                ));
            }
        }
    }

    // --- Helpers ---

    private LegalDocument getDocument(Long id) {
        return documentRepository.findById(id).orElseThrow(() -> new IllegalArgumentException("Document not found"));
    }

    private void clearData(Long id) {
        articleRepository.deleteAllByDocument_Id(id);
        nodeRepository.deleteAllByDocument_Id(id);
    }

    private void saveArticleWithContent(LegalArticle art, StringBuilder content) {
        art.setContent(content.toString().trim());
        articleRepository.save(art);
    }

    private String extractArticleNumber(Matcher m1, Matcher m2) {
        if (m1.matches()) return "Article " + m1.group(1).trim();
        return m2.group(1).trim().toLowerCase().startsWith("article") ? m2.group(1).trim() : "Article " + m2.group(1).trim();
    }

    private String extractArticleTitle(Matcher m) {
        return m.matches() ? m.group(2).trim() : "";
    }

    private LegalArticle createBaseArticle(LegalDocument doc, DocumentNode parent, String num, String title) {
        return new LegalArticle(null, doc, parent, num, title, "", "", LocalDateTime.now(), new ArrayList<>(), "ACTIVE", null);
    }

    private String getLevelType(int level) {
        return switch (level) {
            case 1 -> "LIVRE";
            case 2 -> "TITRE";
            case 3 -> "CHAPITRE";
            default -> "SECTION";
        };
    }

    private String generateSlug(String title) {
        return title.toLowerCase().replaceAll("[^a-z0-9]+", "-").replaceAll("^-|-$", "");
    }
}
