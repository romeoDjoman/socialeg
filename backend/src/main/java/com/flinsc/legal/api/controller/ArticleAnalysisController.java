package com.flinsc.legal.api.controller;

import com.flinsc.legal.api.model.ArticleAnalysis;
import com.flinsc.legal.api.service.ArticleAnalysisService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/articles")
public class ArticleAnalysisController {

    @Autowired
    private ArticleAnalysisService articleAnalysisService;

    // --- Public endpoints ---
    @GetMapping
    public ResponseEntity<List<ArticleAnalysis>> getAllArticles() {
        return ResponseEntity.ok(articleAnalysisService.getAllArticles());
    }

    @GetMapping("/{id}")
    public ResponseEntity<ArticleAnalysis> getArticleDetails(@PathVariable Long id) {
        ArticleAnalysis article = articleAnalysisService.getArticleById(id);
        if (article != null) {
            return ResponseEntity.ok(article);
        }
        return ResponseEntity.notFound().build();
    }

    // --- Admin endpoints ---
    @GetMapping("/admin")
    public ResponseEntity<List<ArticleAnalysis>> getAllAdminArticles() {
        return ResponseEntity.ok(articleAnalysisService.getAllArticles());
    }

    @PostMapping("/admin")
    public ResponseEntity<ArticleAnalysis> createArticle(@RequestBody ArticleAnalysis article) {
        return ResponseEntity.ok(articleAnalysisService.createArticle(article));
    }

    @PutMapping("/admin/{id}")
    public ResponseEntity<ArticleAnalysis> updateArticle(@PathVariable Long id, @RequestBody ArticleAnalysis article) {
        ArticleAnalysis updated = articleAnalysisService.updateArticle(id, article);
        if (updated != null) {
            return ResponseEntity.ok(updated);
        }
        return ResponseEntity.notFound().build();
    }

    @DeleteMapping("/admin/{id}")
    public ResponseEntity<Void> deleteArticle(@PathVariable Long id) {
        articleAnalysisService.deleteArticle(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/admin/categories")
    public ResponseEntity<List<String>> getAllowedCategories() {
        return ResponseEntity.ok(articleAnalysisService.getAllowedCategories());
    }

    @GetMapping("/admin/authors")
    public ResponseEntity<List<String>> getDistinctAuthors() {
        return ResponseEntity.ok(articleAnalysisService.getDistinctAuthors());
    }
}
