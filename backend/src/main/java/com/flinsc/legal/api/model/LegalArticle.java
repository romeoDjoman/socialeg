package com.flinsc.legal.api.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;

@Entity
@Data
@NoArgsConstructor
public class LegalArticle {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "document_id")
    @JsonIgnore
    private LegalDocument document;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "node_id")
    @JsonIgnore
    private DocumentNode node;

    private String number; // ex: Article 1, Art. 14.1
    private String title;
    
    @Column(columnDefinition = "TEXT")
    private String excerpt;

    @Column(columnDefinition = "TEXT")
    private String content;

    private LocalDateTime effectiveDate;
    
    @ElementCollection
    private List<String> tags;
    
    private String status; // ACTIVE, SUPERSEDED, ABROGATED

    @OneToMany(mappedBy = "article", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<LegalArticleRevision> revisions;

    public LegalArticle(Long id, LegalDocument document, DocumentNode node, String number, String title, String excerpt, String content, LocalDateTime effectiveDate, List<String> tags, String status, List<LegalArticleRevision> revisions) {
        this.id = id;
        this.document = document;
        this.node = node;
        this.number = number;
        this.title = title;
        this.excerpt = excerpt;
        this.content = content;
        this.effectiveDate = effectiveDate;
        this.tags = tags;
        this.status = status;
        this.revisions = revisions;
    }

    @Transient
    private Long jsonDocumentId;

    @Transient
    private Long jsonNodeId;

    @com.fasterxml.jackson.annotation.JsonProperty("documentId")
    public Long getDocumentId() {
        return document != null ? document.getId() : jsonDocumentId;
    }

    @com.fasterxml.jackson.annotation.JsonProperty("documentId")
    public void setDocumentId(Long documentId) {
        this.jsonDocumentId = documentId;
    }

    @com.fasterxml.jackson.annotation.JsonProperty("nodeId")
    public Long getNodeId() {
        return node != null ? node.getId() : jsonNodeId;
    }

    @com.fasterxml.jackson.annotation.JsonProperty("nodeId")
    public void setNodeId(Long nodeId) {
        this.jsonNodeId = nodeId;
    }
}
