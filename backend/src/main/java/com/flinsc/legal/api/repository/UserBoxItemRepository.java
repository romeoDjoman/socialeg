package com.flinsc.legal.api.repository;

import com.flinsc.legal.api.model.UserBoxItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface UserBoxItemRepository extends JpaRepository<UserBoxItem, Long> {
    List<UserBoxItem> findByUserId(Long userId);

    boolean existsByUserIdAndResourceId(Long userId, Long resourceId);
}
