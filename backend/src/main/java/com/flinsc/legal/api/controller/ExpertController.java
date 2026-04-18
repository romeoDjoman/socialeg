package com.flinsc.legal.api.controller;

import com.flinsc.legal.api.model.Expert;
import com.flinsc.legal.api.service.ExpertService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/experts")
public class ExpertController {

    @Autowired
    private ExpertService expertService;

    @GetMapping
    public ResponseEntity<List<Expert>> getAllExperts() {
        return ResponseEntity.ok(expertService.getAllExperts());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Expert> getExpertDetails(@PathVariable Long id) {
        Expert expert = expertService.getExpertById(id);
        if (expert != null) {
            return ResponseEntity.ok(expert);
        }
        return ResponseEntity.notFound().build();
    }
}
