package com.flinsc.legal.api.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@NoArgsConstructor
public class DocumentNode {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "document_id")
    @JsonIgnore
    private LegalDocument document;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "parent_node_id")
    @JsonIgnore
    private DocumentNode parentNode;

    private String levelType; // LIVRE, TITRE, CHAPITRE, SECTION
    private String title;
    private String slug;
    
    private Integer orderIndex;

    public DocumentNode(Long id, LegalDocument document, DocumentNode parentNode, String levelType, String title, String slug, Integer orderIndex) {
        this.id = id;
        this.document = document;
        this.parentNode = parentNode;
        this.levelType = levelType;
        this.title = title;
        this.slug = slug;
        this.orderIndex = orderIndex;
    }

    @Transient
    private Long jsonDocumentId;

    @Transient
    private Long jsonParentNodeId;

    @com.fasterxml.jackson.annotation.JsonProperty("parentNodeId")
    public Long getParentNodeId() {
        return parentNode != null ? parentNode.getId() : jsonParentNodeId;
    }

    @com.fasterxml.jackson.annotation.JsonProperty("parentNodeId")
    public void setParentNodeId(Long parentNodeId) {
        this.jsonParentNodeId = parentNodeId;
    }

    @com.fasterxml.jackson.annotation.JsonProperty("documentId")
    public Long getDocumentId() {
        return document != null ? document.getId() : jsonDocumentId;
    }

    @com.fasterxml.jackson.annotation.JsonProperty("documentId")
    public void setDocumentId(Long documentId) {
        this.jsonDocumentId = documentId;
    }
}
