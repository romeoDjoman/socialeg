package com.flinsc.legal.api.controller;

import com.flinsc.legal.api.model.Category;
import com.flinsc.legal.api.model.Domain;
import com.flinsc.legal.api.model.Resource;
import com.flinsc.legal.api.service.ResourceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/resources")
public class ResourceController {

    @Autowired
    private ResourceService resourceService;

    @GetMapping("/domains")
    public ResponseEntity<List<Domain>> getAllDomains() {
        return ResponseEntity.ok(resourceService.getAllDomains());
    }

    @GetMapping("/domains/{id}")
    public ResponseEntity<Domain> getDomainDetails(@PathVariable String id) {
        Domain domain = resourceService.getDomainByIdOrSlug(id);
        if (domain != null) {
            return ResponseEntity.ok(domain);
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping("/domains/{id}/categories")
    public ResponseEntity<List<Category>> getCategoriesForDomain(@PathVariable String id) {
        Domain domain = resourceService.getDomainByIdOrSlug(id);
        if (domain != null) {
            return ResponseEntity.ok(resourceService.getCategoriesByDomain(domain.getId()));
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping("/domains/{id}/resources")
    public ResponseEntity<List<Resource>> getResourcesForDomain(@PathVariable String id) {
        Domain domain = resourceService.getDomainByIdOrSlug(id);
        if (domain != null) {
            return ResponseEntity.ok(resourceService.getResourcesByDomain(domain.getId()));
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping("/categories/{id}/resources")
    public ResponseEntity<List<Resource>> getResourcesForCategory(@PathVariable String id) {
        Category category = resourceService.getCategoryByIdOrSlug(id);
        if (category != null) {
            return ResponseEntity.ok(resourceService.getResourcesByCategory(category.getId()));
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Resource> getResourceDetails(@PathVariable Long id) {
        return ResponseEntity.ok(resourceService.getResourceById(id));
    }

    @GetMapping("/search")
    public ResponseEntity<List<Resource>> searchResources(@RequestParam String q) {
        return ResponseEntity.ok(resourceService.searchResources(q));
    }
}
