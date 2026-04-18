package com.flinsc.legal.api.repository;

import com.flinsc.legal.api.model.Tool;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ToolRepository extends JpaRepository<Tool, Long> {
    List<Tool> findByCategoryOrderByPublishedAtDesc(String category);
    List<Tool> findAllByOrderByPublishedAtDesc();
}
