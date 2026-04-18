package com.flinsc.legal.api.repository;

import com.flinsc.legal.api.model.Analysis;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface AnalysisRepository extends JpaRepository<Analysis, Long> {
    List<Analysis> findByStatusOrderByPublishedAtDesc(String status);
    
    @Query("SELECT a FROM Analysis a WHERE a.status = :status AND (LOWER(a.title) LIKE LOWER(CONCAT('%', :query, '%')) OR LOWER(a.excerpt) LIKE LOWER(CONCAT('%', :query, '%')))")
    List<Analysis> searchPublishedAnalyses(@Param("query") String query, @Param("status") String status);
}
