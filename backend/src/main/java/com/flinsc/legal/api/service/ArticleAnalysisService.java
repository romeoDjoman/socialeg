package com.flinsc.legal.api.service;

import com.flinsc.legal.api.model.ArticleAnalysis;
import com.flinsc.legal.api.repository.ArticleAnalysisRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ArticleAnalysisService {

    @Autowired
    private ArticleAnalysisRepository articleAnalysisRepository;

    public List<ArticleAnalysis> getAllArticles() {
        return articleAnalysisRepository.findAll();
    }

    public ArticleAnalysis getArticleById(Long id) {
        return articleAnalysisRepository.findById(id).orElse(null);
    }
}
