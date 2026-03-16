package com.flinsc.legal.api.repository;

import com.flinsc.legal.api.model.Domain;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface DomainRepository extends JpaRepository<Domain, Long> {
    Optional<Domain> findBySlugId(String slugId);
}
