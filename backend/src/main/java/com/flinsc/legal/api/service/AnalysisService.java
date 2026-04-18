package com.flinsc.legal.api.service;

import com.flinsc.legal.api.model.Analysis;
import com.flinsc.legal.api.repository.AnalysisRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AnalysisService {
    @Autowired
    private AnalysisRepository analysisRepository;

    public List<Analysis> getAllPublishedAnalyses() {
        return analysisRepository.findByStatusOrderByPublishedAtDesc("PUBLISHED");
    }

    public List<Analysis> getAllAdminAnalyses() {
        return analysisRepository.findAll();
    }

    public Analysis getAnalysisById(Long id) {
        return analysisRepository.findById(id).orElse(null);
    }

    public Analysis createAnalysis(Analysis analysis) {
        return analysisRepository.save(analysis);
    }

    public Analysis updateAnalysis(Long id, Analysis analysis) {
        if (analysisRepository.existsById(id)) {
            analysis.setId(id);
            return analysisRepository.save(analysis);
        }
        return null;
    }

    public void deleteAnalysis(Long id) {
        analysisRepository.deleteById(id);
    }

    public List<Analysis> searchPublishedAnalyses(String query) {
        return analysisRepository.searchPublishedAnalyses(query, "PUBLISHED");
    }
}
