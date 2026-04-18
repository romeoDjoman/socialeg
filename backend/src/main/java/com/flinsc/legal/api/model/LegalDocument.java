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
public class LegalDocument {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String type; // ex: CODE, LAW, DECREE
    private String title;
    
    private String status; // PUBLISHED, DRAFT, ARCHIVED
    
    @Column(columnDefinition = "TEXT")
    private String officialSource;
    
    private LocalDateTime promulgationDate;
    private LocalDateTime lastRevisionDate;
}
