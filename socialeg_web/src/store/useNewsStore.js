import { create } from 'zustand';
import { ApiService } from '../services/api';

export const useNewsStore = create((set) => ({
  news: [],
  isLoading: false,
  error: null,
  activeNews: null,
  categoryFilter: 'TOUS',

  setActiveNews: (newsItem) => set({ activeNews: newsItem }),
  setCategoryFilter: (category) => set({ categoryFilter: category }),

  fetchNews: async () => {
    set({ isLoading: true, error: null });
    try {
      const data = await ApiService.getNews();
      const articles = Array.isArray(data) ? data : (data?.data || []);
      set({ news: articles, isLoading: false });
    } catch (error) {
      console.warn("API failed to fetch news:", error.message);
      set({ error: error.message, isLoading: false, news: [] });
    }
  }
}));
