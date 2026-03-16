package com.flinsc.legal.api.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Domain {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String slugId;
    private String name;
    private String description;
    private String icon;
    private String color;

    // Derived/Transient fields for statistics
    private Integer resourceCount;

    @OneToMany(mappedBy = "domain", cascade = CascadeType.ALL)
    private List<Category> categories;
}
