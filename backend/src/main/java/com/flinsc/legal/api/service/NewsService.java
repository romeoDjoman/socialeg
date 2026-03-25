package com.flinsc.legal.api.service;

import com.flinsc.legal.api.model.News;
import com.flinsc.legal.api.repository.NewsRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class NewsService {

    @Autowired
    private NewsRepository newsRepository;

    public List<News> getAllNews() {
        return newsRepository.findAllByOrderByPublishDateDesc(); // plus récentes d'abord
    }

    public News getNewsById(Long id) {
        return newsRepository.findById(id).orElse(null);
    }
}
