package com.flinsc.legal.api.repository;

import com.flinsc.legal.api.model.Category;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CategoryRepository extends JpaRepository<Category, Long> {
    List<Category> findByDomainId(Long domainId);

    Optional<Category> findBySlugId(String slugId);
}
