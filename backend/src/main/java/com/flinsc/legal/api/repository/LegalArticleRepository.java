package com.flinsc.legal.api.repository;

import com.flinsc.legal.api.model.LegalArticle;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface LegalArticleRepository extends JpaRepository<LegalArticle, Long> {
    List<LegalArticle> findByNode_Id(Long nodeId);
    Page<LegalArticle> findByDocument_Id(Long documentId, Pageable pageable);
    List<LegalArticle> findByNumberContaining(String number);
    void deleteAllByDocument_Id(Long documentId);

    @Query(value = "SELECT * FROM legal_article " +
           "WHERE to_tsvector('french', COALESCE(number, '') || ' ' || COALESCE(content, '')) " +
           "@@ websearch_to_tsquery('french', :query) " +
           "ORDER BY ts_rank(to_tsvector('french', COALESCE(number, '') || ' ' || COALESCE(content, '')), " +
           "websearch_to_tsquery('french', :query)) DESC", nativeQuery = true)
    List<LegalArticle> searchFullText(@Param("query") String query);
}
