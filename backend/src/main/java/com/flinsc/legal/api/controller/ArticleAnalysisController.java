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
}
