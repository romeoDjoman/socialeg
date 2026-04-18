package com.flinsc.legal.api.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.List;
import com.fasterxml.jackson.annotation.JsonIgnore;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Expert {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name = "user_id", nullable = true)
    private User user;

    private String fullName;

    private String titleRole;

    @Column(columnDefinition = "TEXT")
    private String bio;

    private String avatarUrl;

    private String linkedinUrl;
    
    @OneToMany(mappedBy = "expert")
    @JsonIgnore
    private List<Analysis> analyses;
}
