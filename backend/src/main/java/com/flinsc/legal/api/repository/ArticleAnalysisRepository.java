package com.flinsc.legal.api.repository;

import com.flinsc.legal.api.model.ArticleAnalysis;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface ArticleAnalysisRepository extends JpaRepository<ArticleAnalysis, Long> {
    List<ArticleAnalysis> findAllByOrderByPublishDateDesc();

    @Query("SELECT DISTINCT a.author FROM ArticleAnalysis a WHERE a.author IS NOT NULL ORDER BY a.author")
    List<String> findDistinctAuthors();
}
