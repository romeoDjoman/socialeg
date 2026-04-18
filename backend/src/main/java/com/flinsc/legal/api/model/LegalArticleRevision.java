package com.flinsc.legal.api.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class LegalArticleRevision {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "article_id")
    @JsonIgnore
    private LegalArticle article;

    @Column(columnDefinition = "TEXT")
    private String content;

    private String label; // ex: "Version 2023", "Amendement Loi n°X"
    
    private LocalDateTime validFrom;
    private LocalDateTime validTo;

    @Column(columnDefinition = "TEXT")
    private String changeReason;
    
    private String author;
}
