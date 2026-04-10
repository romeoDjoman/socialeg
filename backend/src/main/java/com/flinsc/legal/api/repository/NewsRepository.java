package com.flinsc.legal.api.repository;

import com.flinsc.legal.api.model.News;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface NewsRepository extends JpaRepository<News, Long> {
    List<News> findAllByOrderByPublishDateDesc();
    
    List<News> findAllByStatusOrderByPublishDateDesc(String status);
    
    @org.springframework.data.jpa.repository.Query("SELECT DISTINCT n.category FROM News n WHERE n.category IS NOT NULL ORDER BY n.category")
    List<String> findDistinctCategories();

    @org.springframework.data.jpa.repository.Query("SELECT DISTINCT n.author FROM News n WHERE n.author IS NOT NULL ORDER BY n.author")
    List<String> findDistinctAuthors();
}
