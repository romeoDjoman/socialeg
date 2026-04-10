package com.flinsc.legal.api.controller;

import com.flinsc.legal.api.model.News;
import com.flinsc.legal.api.service.NewsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/news")
public class NewsController {

    @Autowired
    private NewsService newsService;

    @GetMapping
    public ResponseEntity<List<News>> getAllNews() {
        return ResponseEntity.ok(newsService.getAllNews());
    }

    @GetMapping("/admin")
    public ResponseEntity<List<News>> getAllAdminNews() {
        return ResponseEntity.ok(newsService.getAllAdminNews());
    }

    @GetMapping("/{id}")
    public ResponseEntity<News> getNewsDetails(@PathVariable Long id) {
        News news = newsService.getNewsById(id);
        if (news != null) {
            return ResponseEntity.ok(news);
        }
        return ResponseEntity.notFound().build();
    }

    @PostMapping("/admin")
    public ResponseEntity<News> createNews(@RequestBody News news) {
        return ResponseEntity.ok(newsService.createNews(news));
    }

    @PutMapping("/admin/{id}")
    public ResponseEntity<News> updateNews(@PathVariable Long id, @RequestBody News news) {
        News updatedNews = newsService.updateNews(id, news);
        if (updatedNews != null) {
            return ResponseEntity.ok(updatedNews);
        }
        return ResponseEntity.notFound().build();
    }

    @DeleteMapping("/admin/{id}")
    public ResponseEntity<Void> deleteNews(@PathVariable Long id) {
        newsService.deleteNews(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/admin/categories")
    public ResponseEntity<List<String>> getDistinctCategories() {
        return ResponseEntity.ok(newsService.getDistinctCategories());
    }

    @GetMapping("/admin/authors")
    public ResponseEntity<List<String>> getDistinctAuthors() {
        return ResponseEntity.ok(newsService.getDistinctAuthors());
    }
}
