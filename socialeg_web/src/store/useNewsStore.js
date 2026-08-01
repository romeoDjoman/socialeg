import { create } from 'zustand';
import { ApiService } from '../services/api';

export const useNewsStore = create((set) => ({
  news: [],
  isLoading: false,
  error: null,

  fetchNews: async () => {
    set({ isLoading: true, error: null });
    try {
      const data = await ApiService.getNews();
      set({ news: data || [], isLoading: false });
    } catch (error) {
      set({ error: error.message, isLoading: false, news: [] });
    }
  }
}));
