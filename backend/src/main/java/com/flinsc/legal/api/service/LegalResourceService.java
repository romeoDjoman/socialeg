package com.flinsc.legal.api.service;

import com.flinsc.legal.api.model.LegalArticle;
import com.flinsc.legal.api.model.LegalDocument;
import com.flinsc.legal.api.model.DocumentNode;
import com.flinsc.legal.api.repository.LegalArticleRepository;
import com.flinsc.legal.api.repository.LegalDocumentRepository;
import com.flinsc.legal.api.repository.DocumentNodeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class LegalResourceService {

    @Autowired
    private LegalDocumentRepository documentRepository;

    @Autowired
    private DocumentNodeRepository nodeRepository;

    @Autowired
    private LegalArticleRepository articleRepository;

    @Autowired
    private com.flinsc.legal.api.repository.LegalArticleRevisionRepository revisionRepository;

    public List<LegalDocument> getAllDocuments() {
        return documentRepository.findByStatus("PUBLISHED");
    }

    public List<LegalDocument> getDocumentsByType(String type) {
        // Here we could filter by status AND type
        return documentRepository.findByType(type);
    }

    public LegalDocument getDocumentById(Long id) {
        return documentRepository.findById(id).orElse(null);
    }

    public List<DocumentNode> getTableOfContents(Long documentId) {
        return nodeRepository.findByDocument_IdOrderByOrderIndexAsc(documentId);
    }

    public Page<LegalArticle> getArticlesForDocument(Long documentId, int page, int size) {
        // Default to showing only ACTIVE articles for public consumption
        return articleRepository.findByDocument_Id(documentId, PageRequest.of(page, size));
    }

    public List<LegalArticle> getArticlesInNode(Long nodeId) {
        return articleRepository.findByNode_Id(nodeId);
    }
    
    public List<LegalArticle> searchArticles(String query) {
        if (query == null || query.trim().isEmpty()) {
            return List.of();
        }
        return articleRepository.searchFullText(query);
    }

    public List<com.flinsc.legal.api.model.LegalArticleRevision> getArticleRevisions(Long articleId) {
        return revisionRepository.findByArticleIdOrderByValidFromDesc(articleId);
    }

    // --- CRUD Operations ---

    public LegalDocument saveDocument(LegalDocument doc) {
        if (doc.getId() != null) {
            LegalDocument existing = documentRepository.findById(doc.getId()).orElse(null);
            if (existing != null) {
                existing.setTitle(doc.getTitle());
                existing.setType(doc.getType());
                existing.setStatus(doc.getStatus());
                existing.setOfficialSource(doc.getOfficialSource());
                existing.setPromulgationDate(doc.getPromulgationDate());
                existing.setLastRevisionDate(java.time.LocalDateTime.now());
                return documentRepository.save(existing);
            }
        }
        doc.setLastRevisionDate(java.time.LocalDateTime.now());
        return documentRepository.save(doc);
    }

    public void deleteDocument(Long id) {
        documentRepository.deleteById(id);
    }

    public DocumentNode saveNode(DocumentNode node, Long documentId, Long parentNodeId) {
        if (documentId != null) {
            node.setDocument(documentRepository.findById(documentId).orElse(null));
        }
        if (parentNodeId != null) {
            node.setParentNode(nodeRepository.findById(parentNodeId).orElse(null));
        }
        
        if (node.getId() != null) {
            DocumentNode existing = nodeRepository.findById(node.getId()).orElse(null);
            if (existing != null) {
                existing.setTitle(node.getTitle());
                existing.setLevelType(node.getLevelType());
                existing.setOrderIndex(node.getOrderIndex());
                if (node.getDocument() != null) existing.setDocument(node.getDocument());
                if (node.getParentNode() != null) existing.setParentNode(node.getParentNode());
                return nodeRepository.save(existing);
            }
        }
        return nodeRepository.save(node);
    }

    public void deleteNode(Long id) {
        nodeRepository.deleteById(id);
    }

    public LegalArticle saveArticle(LegalArticle article, Long documentId, Long nodeId) {
        if (documentId != null) {
            article.setDocument(documentRepository.findById(documentId).orElse(null));
        }
        if (nodeId != null) {
            article.setNode(nodeRepository.findById(nodeId).orElse(null));
        }

        if (article.getId() != null) {
            LegalArticle existing = articleRepository.findById(article.getId()).orElse(null);
            if (existing != null) {
                existing.setNumber(article.getNumber());
                existing.setTitle(article.getTitle());
                existing.setExcerpt(article.getExcerpt());
                existing.setContent(article.getContent());
                existing.setStatus(article.getStatus());
                existing.setTags(article.getTags());
                existing.setEffectiveDate(article.getEffectiveDate());
                if (article.getDocument() != null) existing.setDocument(article.getDocument());
                if (article.getNode() != null) existing.setNode(article.getNode());
                return articleRepository.save(existing);
            }
        }
        return articleRepository.save(article);
    }

    public void deleteArticle(Long id) {
        articleRepository.deleteById(id);
    }
}
