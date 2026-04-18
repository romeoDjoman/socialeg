package com.flinsc.legal.api.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Tool {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    // e.g. "CONTRACT", "MODEL", "GUIDE"
    private String category;

    // Store internal path or external URL for download
    private String fileUrl;
    
    // File format e.g. "PDF", "Word", "Excel"
    private String fileFormat;

    private String fileSize;

    private LocalDateTime publishedAt;

    private int downloadCount = 0;

    @PrePersist
    protected void onCreate() {
        if (publishedAt == null) {
            publishedAt = LocalDateTime.now();
        }
    }
}
