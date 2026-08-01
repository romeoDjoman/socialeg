import { create } from 'zustand';
import { ApiService } from '../services/api';

export const useToolsStore = create((set) => ({
  tools: [],
  isLoading: false,
  error: null,

  fetchTools: async () => {
    set({ isLoading: true, error: null });
    try {
      const data = await ApiService.getTools();
      set({ tools: data || [], isLoading: false });
    } catch (error) {
      set({ error: error.message, isLoading: false, tools: [] });
    }
  }
}));
