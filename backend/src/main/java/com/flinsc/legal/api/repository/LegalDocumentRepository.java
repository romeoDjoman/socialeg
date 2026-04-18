package com.flinsc.legal.api.repository;

import com.flinsc.legal.api.model.LegalDocument;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface LegalDocumentRepository extends JpaRepository<LegalDocument, Long> {
    List<LegalDocument> findByStatus(String status);
    List<LegalDocument> findByType(String type);
}
