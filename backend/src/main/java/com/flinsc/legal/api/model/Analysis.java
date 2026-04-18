package com.flinsc.legal.api.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;
import java.util.Set;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Analysis {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;

    @Column(unique = true)
    private String slug;

    @Column(columnDefinition = "TEXT")
    private String excerpt;

    @Column(columnDefinition = "TEXT")
    private String content;

    private LocalDateTime publishedAt;

    private String status;

    private Integer readingTimeMinutes;

    private int viewCount = 0;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "expert_id")
    private Expert expert;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "category_id")
    private AnalysisCategory category;

    @ManyToMany(fetch = FetchType.EAGER)
    @JoinTable(
        name = "analysis_tags_mapping",
        joinColumns = @JoinColumn(name = "analysis_id"),
        inverseJoinColumns = @JoinColumn(name = "tag_id")
    )
    private Set<AnalysisTag> tags;
}
