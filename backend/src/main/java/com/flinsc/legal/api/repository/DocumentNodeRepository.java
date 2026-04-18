package com.flinsc.legal.api.repository;

import com.flinsc.legal.api.model.DocumentNode;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface DocumentNodeRepository extends JpaRepository<DocumentNode, Long> {
    List<DocumentNode> findByDocument_IdOrderByOrderIndexAsc(Long documentId);
    List<DocumentNode> findByParentNode_IdOrderByOrderIndexAsc(Long parentNodeId);
    void deleteAllByDocument_Id(Long documentId);
}
