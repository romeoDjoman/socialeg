package com.flinsc.legal.api.service;

import com.flinsc.legal.api.model.Expert;
import com.flinsc.legal.api.repository.ExpertRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ExpertService {
    @Autowired
    private ExpertRepository expertRepository;

    public List<Expert> getAllExperts() {
        return expertRepository.findAll();
    }

    public Expert getExpertById(Long id) {
        return expertRepository.findById(id).orElse(null);
    }
}
