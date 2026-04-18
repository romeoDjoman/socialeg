package com.flinsc.legal.api.service;

import com.flinsc.legal.api.model.Tool;
import com.flinsc.legal.api.repository.ToolRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ToolService {

    private final ToolRepository toolRepository;

    @Autowired
    public ToolService(ToolRepository toolRepository) {
        this.toolRepository = toolRepository;
    }

    public List<Tool> getAllTools() {
        return toolRepository.findAllByOrderByPublishedAtDesc();
    }

    public List<Tool> getToolsByCategory(String category) {
        return toolRepository.findByCategoryOrderByPublishedAtDesc(category);
    }

    public Optional<Tool> getToolById(Long id) {
        return toolRepository.findById(id);
    }

    public Tool saveTool(Tool tool) {
        return toolRepository.save(tool);
    }

    public void deleteTool(Long id) {
        toolRepository.deleteById(id);
    }

    public void incrementDownloadCount(Long id) {
        toolRepository.findById(id).ifPresent(tool -> {
            tool.setDownloadCount(tool.getDownloadCount() + 1);
            toolRepository.save(tool);
        });
    }
}
