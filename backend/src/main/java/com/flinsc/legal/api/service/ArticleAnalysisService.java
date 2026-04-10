package com.flinsc.legal.api.service;

import com.flinsc.legal.api.model.ArticleAnalysis;
import com.flinsc.legal.api.repository.ArticleAnalysisRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.List;

@Service
public class ArticleAnalysisService {

    private static final List<String> ALLOWED_CATEGORIES = Arrays.asList(
            "Droit du travail",
            "Prévoyance sociale"
    );

    @Autowired
    private ArticleAnalysisRepository articleAnalysisRepository;

    public List<ArticleAnalysis> getAllArticles() {
        return articleAnalysisRepository.findAllByOrderByPublishDateDesc();
    }

    public ArticleAnalysis getArticleById(Long id) {
        return articleAnalysisRepository.findById(id).orElse(null);
    }

    public ArticleAnalysis createArticle(ArticleAnalysis article) {
        if (article.getPublishDate() == null) {
            article.setPublishDate(java.time.LocalDateTime.now());
        }
        return articleAnalysisRepository.save(article);
    }

    public ArticleAnalysis updateArticle(Long id, ArticleAnalysis details) {
        ArticleAnalysis article = getArticleById(id);
        if (article != null) {
            article.setTitle(details.getTitle());
            article.setExcerpt(details.getExcerpt());
            article.setContent(details.getContent());
            article.setAuthor(details.getAuthor());
            article.setCategory(details.getCategory());
            article.setPremium(details.isPremium());
            if (details.getPublishDate() != null) {
                article.setPublishDate(details.getPublishDate());
            }
            return articleAnalysisRepository.save(article);
        }
        return null;
    }

    public void deleteArticle(Long id) {
        articleAnalysisRepository.deleteById(id);
    }

    public List<String> getAllowedCategories() {
        return ALLOWED_CATEGORIES;
    }

    public List<String> getDistinctAuthors() {
        return articleAnalysisRepository.findDistinctAuthors();
    }
}
