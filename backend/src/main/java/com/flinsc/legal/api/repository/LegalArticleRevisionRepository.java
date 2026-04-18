package com.flinsc.legal.api.repository;

import com.flinsc.legal.api.model.LegalArticleRevision;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface LegalArticleRevisionRepository extends JpaRepository<LegalArticleRevision, Long> {
    List<LegalArticleRevision> findByArticleIdOrderByValidFromDesc(Long articleId);
}
