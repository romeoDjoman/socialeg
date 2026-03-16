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
public class Resource {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    private String type; // ARTICLE, GUIDE, MODEL, ANNALES etc.

    private String accessType; // FREE, PREMIUM, PAID

    private Double price;
    private Integer pages;
    private String author;

    private Integer downloads = 0;
    private Double rating = 0.0;

    @Column(columnDefinition = "TEXT")
    private String content; // The actual content text or excerpt

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "category_id")
    @JsonIgnore
    private Category category;

    private LocalDateTime publishDate;
}
