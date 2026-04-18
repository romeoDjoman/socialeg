package com.flinsc.legal.api.controller;

import com.flinsc.legal.api.model.Tool;
import com.flinsc.legal.api.service.ToolService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/tools")
@CrossOrigin(origins = "*") // In production, replace with specific origins
public class ToolController {

    private final ToolService toolService;

    @Autowired
    public ToolController(ToolService toolService) {
        this.toolService = toolService;
    }

    @GetMapping
    public ResponseEntity<List<Tool>> getAllTools(@RequestParam(required = false) String category) {
        if (category != null && !category.isEmpty()) {
            return ResponseEntity.ok(toolService.getToolsByCategory(category));
        }
        return ResponseEntity.ok(toolService.getAllTools());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Tool> getToolById(@PathVariable Long id) {
        return toolService.getToolById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Tool> createTool(@RequestBody Tool tool) {
        return ResponseEntity.ok(toolService.saveTool(tool));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Tool> updateTool(@PathVariable Long id, @RequestBody Tool toolDetails) {
        return toolService.getToolById(id)
                .map(existingTool -> {
                    existingTool.setTitle(toolDetails.getTitle());
                    existingTool.setDescription(toolDetails.getDescription());
                    existingTool.setCategory(toolDetails.getCategory());
                    existingTool.setFileUrl(toolDetails.getFileUrl());
                    existingTool.setFileFormat(toolDetails.getFileFormat());
                    existingTool.setFileSize(toolDetails.getFileSize());
                    return ResponseEntity.ok(toolService.saveTool(existingTool));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTool(@PathVariable Long id) {
        toolService.deleteTool(id);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/{id}/download")
    public ResponseEntity<Void> incrementDownload(@PathVariable Long id) {
        toolService.incrementDownloadCount(id);
        return ResponseEntity.ok().build();
    }
}
