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
        return newsRepository.findAllByStatusOrderByPublishDateDesc("published");
    }

    public List<News> getAllAdminNews() {
        return newsRepository.findAllByOrderByPublishDateDesc(); // all statuses for Admin
    }

    public News getNewsById(Long id) {
        return newsRepository.findById(id).orElse(null);
    }

    public News createNews(News news) {
        if (news.getStatus() == null) {
            news.setStatus("draft");
        }
        if (news.getPublishDate() == null) {
            news.setPublishDate(java.time.LocalDateTime.now());
        }
        return newsRepository.save(news);
    }

    public News updateNews(Long id, News newsDetails) {
        News news = getNewsById(id);
        if (news != null) {
            news.setTitle(newsDetails.getTitle());
            news.setContent(newsDetails.getContent());
            news.setExcerpt(newsDetails.getExcerpt());
            news.setCategory(newsDetails.getCategory());
            news.setColorHex(newsDetails.getColorHex());
            news.setImageUrl(newsDetails.getImageUrl());
            news.setAuthor(newsDetails.getAuthor());
            news.setStatus(newsDetails.getStatus());
            if (newsDetails.getPublishDate() != null) {
                news.setPublishDate(newsDetails.getPublishDate());
            }
            return newsRepository.save(news);
        }
        return null;
    }

    public void deleteNews(Long id) {
        newsRepository.deleteById(id);
    }

    public List<String> getDistinctCategories() {
        return newsRepository.findDistinctCategories();
    }

    public List<String> getDistinctAuthors() {
        return newsRepository.findDistinctAuthors();
    }
}
