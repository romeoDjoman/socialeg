package com.flinsc.legal.api.controller;

import com.flinsc.legal.api.model.DocumentNode;
import com.flinsc.legal.api.model.LegalArticle;
import com.flinsc.legal.api.model.LegalDocument;
import com.flinsc.legal.api.service.LegalResourceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/legal")
public class LegalResourceController {

    @Autowired
    private LegalResourceService legalResourceService;

    @Autowired
    private com.flinsc.legal.api.service.LegalImportService legalImportService;

    @GetMapping("/ping")
    public ResponseEntity<String> ping() {
        return ResponseEntity.ok("pong");
    }

    @GetMapping("/documents")
    public ResponseEntity<List<LegalDocument>> getAllDocuments() {
        return ResponseEntity.ok(legalResourceService.getAllDocuments());
    }

    @GetMapping("/documents/type/{type}")
    public ResponseEntity<List<LegalDocument>> getDocumentsByType(@PathVariable String type) {
        return ResponseEntity.ok(legalResourceService.getDocumentsByType(type));
    }

    @GetMapping("/documents/{id}")
    public ResponseEntity<LegalDocument> getDocumentDetails(@PathVariable Long id) {
        LegalDocument doc = legalResourceService.getDocumentById(id);
        if (doc != null) {
            return ResponseEntity.ok(doc);
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping("/documents/{id}/toc")
    public ResponseEntity<List<DocumentNode>> getTableOfContents(@PathVariable Long id) {
        return ResponseEntity.ok(legalResourceService.getTableOfContents(id));
    }

    @GetMapping("/documents/{id}/articles")
    public ResponseEntity<Page<LegalArticle>> getArticles(
            @PathVariable Long id,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return ResponseEntity.ok(legalResourceService.getArticlesForDocument(id, page, size));
    }

    @GetMapping("/nodes/{nodeId}/articles")
    public ResponseEntity<List<LegalArticle>> getArticlesInNode(@PathVariable Long nodeId) {
        return ResponseEntity.ok(legalResourceService.getArticlesInNode(nodeId));
    }

    @GetMapping("/search")
    public ResponseEntity<List<LegalArticle>> searchArticles(@RequestParam String q) {
        return ResponseEntity.ok(legalResourceService.searchArticles(q));
    }

    @GetMapping("/articles/{id}/revisions")
    public ResponseEntity<List<com.flinsc.legal.api.model.LegalArticleRevision>> getArticleRevisions(@PathVariable Long id) {
        return ResponseEntity.ok(legalResourceService.getArticleRevisions(id));
    }

    // --- Write Operations ---

    @PostMapping("/documents")
    public ResponseEntity<LegalDocument> createDocument(@RequestBody LegalDocument doc) {
        return ResponseEntity.ok(legalResourceService.saveDocument(doc));
    }

    @PutMapping("/documents/{id}")
    public ResponseEntity<LegalDocument> updateDocument(@PathVariable Long id, @RequestBody LegalDocument doc) {
        doc.setId(id);
        return ResponseEntity.ok(legalResourceService.saveDocument(doc));
    }

    @DeleteMapping("/documents/{id}")
    public ResponseEntity<Void> deleteDocument(@PathVariable Long id) {
        legalResourceService.deleteDocument(id);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/nodes")
    public ResponseEntity<DocumentNode> createNode(@RequestBody DocumentNode node) {
        // IDs are passed in the JSON, we extract them from the transient fields or use a Map
        return ResponseEntity.ok(legalResourceService.saveNode(node, 
                node.getDocumentId(), node.getParentNodeId()));
    }

    @PutMapping("/nodes/{id}")
    public ResponseEntity<DocumentNode> updateNode(@PathVariable Long id, @RequestBody DocumentNode node) {
        node.setId(id);
        return ResponseEntity.ok(legalResourceService.saveNode(node, 
                node.getDocumentId(), node.getParentNodeId()));
    }

    @DeleteMapping("/nodes/{id}")
    public ResponseEntity<Void> deleteNode(@PathVariable Long id) {
        legalResourceService.deleteNode(id);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/articles")
    public ResponseEntity<LegalArticle> createArticle(@RequestBody LegalArticle article) {
        return ResponseEntity.ok(legalResourceService.saveArticle(article, 
                article.getDocumentId(), article.getNodeId()));
    }

    @PutMapping("/articles/{id}")
    public ResponseEntity<LegalArticle> updateArticle(@PathVariable Long id, @RequestBody LegalArticle article) {
        article.setId(id);
        return ResponseEntity.ok(legalResourceService.saveArticle(article, 
                article.getDocumentId(), article.getNodeId()));
    }

    @DeleteMapping("/articles/{id}")
    public ResponseEntity<Void> deleteArticle(@PathVariable Long id) {
        legalResourceService.deleteArticle(id);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/documents/{id}/import")
    public ResponseEntity<Void> importDocument(
            @PathVariable Long id, 
            @RequestBody String content, 
            @RequestParam(defaultValue = "markdown") String format,
            @RequestParam(defaultValue = "true") boolean clear) throws Exception {
        
        System.out.println("IMPORT REQUEST: documentId=" + id + ", format=" + format);
        
        switch (format.toLowerCase()) {
            case "json":
                legalImportService.importJson(id, content, clear);
                break;
            case "csv":
                legalImportService.importCsv(id, content, clear);
                break;
            default:
                legalImportService.importMarkdown(id, content, clear);
        }
        return ResponseEntity.ok().build();
    }
}
