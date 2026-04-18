package com.flinsc.legal.api.controller;

import com.flinsc.legal.api.model.Analysis;
import com.flinsc.legal.api.service.AnalysisService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/analyses")
public class AnalysisController {

    @Autowired
    private AnalysisService analysisService;

    @GetMapping
    public ResponseEntity<List<Analysis>> getAllPublishedAnalyses() {
        return ResponseEntity.ok(analysisService.getAllPublishedAnalyses());
    }

    @GetMapping("/search")
    public ResponseEntity<List<Analysis>> searchAnalyses(@RequestParam String query) {
        return ResponseEntity.ok(analysisService.searchPublishedAnalyses(query));
    }

    @GetMapping("/admin")
    public ResponseEntity<List<Analysis>> getAllAdminAnalyses() {
        return ResponseEntity.ok(analysisService.getAllAdminAnalyses());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Analysis> getAnalysisDetails(@PathVariable Long id) {
        Analysis analysis = analysisService.getAnalysisById(id);
        if (analysis != null) {
            return ResponseEntity.ok(analysis);
        }
        return ResponseEntity.notFound().build();
    }

    @PostMapping("/admin")
    public ResponseEntity<Analysis> createAnalysis(@RequestBody Analysis analysis) {
        return ResponseEntity.ok(analysisService.createAnalysis(analysis));
    }

    @PutMapping("/admin/{id}")
    public ResponseEntity<Analysis> updateAnalysis(@PathVariable Long id, @RequestBody Analysis analysis) {
        Analysis updated = analysisService.updateAnalysis(id, analysis);
        if (updated != null) {
            return ResponseEntity.ok(updated);
        }
        return ResponseEntity.notFound().build();
    }

    @DeleteMapping("/admin/{id}")
    public ResponseEntity<Void> deleteAnalysis(@PathVariable Long id) {
        analysisService.deleteAnalysis(id);
        return ResponseEntity.ok().build();
    }
}
