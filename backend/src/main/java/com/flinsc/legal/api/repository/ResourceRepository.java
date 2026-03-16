package com.flinsc.legal.api.repository;

import com.flinsc.legal.api.model.Resource;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ResourceRepository extends JpaRepository<Resource, Long> {
    List<Resource> findByCategoryId(Long categoryId);

    List<Resource> findByCategoryDomainId(Long domainId);

    List<Resource> findByTitleContainingIgnoreCase(String title);
}
