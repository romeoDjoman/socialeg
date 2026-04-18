package com.flinsc.legal.api.repository;

import com.flinsc.legal.api.model.Expert;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ExpertRepository extends JpaRepository<Expert, Long> {
}
