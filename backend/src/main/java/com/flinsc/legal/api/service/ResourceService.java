package com.flinsc.legal.api.service;

import com.flinsc.legal.api.model.Category;
import com.flinsc.legal.api.model.Domain;
import com.flinsc.legal.api.model.Resource;
import com.flinsc.legal.api.repository.CategoryRepository;
import com.flinsc.legal.api.repository.DomainRepository;
import com.flinsc.legal.api.repository.ResourceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ResourceService {

    @Autowired
    private DomainRepository domainRepository;

    @Autowired
    private CategoryRepository categoryRepository;

    @Autowired
    private ResourceRepository resourceRepository;

    public List<Domain> getAllDomains() {
        return domainRepository.findAll();
    }

    public Domain getDomainByIdOrSlug(String id) {
        try {
            Long domainId = Long.parseLong(id);
            return domainRepository.findById(domainId).orElse(null);
        } catch (NumberFormatException e) {
            return domainRepository.findBySlugId(id).orElse(null);
        }
    }

    public List<Category> getCategoriesByDomain(Long domainId) {
        return categoryRepository.findByDomainId(domainId);
    }

    public Category getCategoryByIdOrSlug(String id) {
        try {
            Long categoryId = Long.parseLong(id);
            return categoryRepository.findById(categoryId).orElse(null);
        } catch (NumberFormatException e) {
            return categoryRepository.findBySlugId(id).orElse(null);
        }
    }

    public List<Resource> getResourcesByCategory(Long categoryId) {
        return resourceRepository.findByCategoryId(categoryId);
    }

    public List<Resource> getResourcesByDomain(Long domainId) {
        return resourceRepository.findByCategoryDomainId(domainId);
    }

    public Resource getResourceById(Long id) {
        return resourceRepository.findById(id).orElseThrow(() -> new RuntimeException("Resource not found"));
    }

    public List<Resource> searchResources(String query) {
        return resourceRepository.findByTitleContainingIgnoreCase(query);
    }
}
