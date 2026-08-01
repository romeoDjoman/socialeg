import { create } from 'zustand';
import { ApiService } from '../services/api';

/**
 * @typedef {Object} BoxState
 * @property {Array} favoriteDocuments - Liste des ID de documents en favoris
 * @property {Array} favoriteArticles - Liste des ID d'articles en favoris
 * @property {Array} favoriteTools - Liste des ID d'outils en favoris
 * @property {boolean} isLoading
 * @property {function} toggleFavorite
 * @property {function} isFavorited
 */

export const useBoxStore = create((set, get) => ({
  favoriteDocuments: [],
  favoriteArticles: [],
  favoriteTools: [],
  isLoading: false,

  toggleFavorite: async (type, itemId) => {
    // type attendu : 'document', 'article', 'tool'
    set({ isLoading: true });
    try {
      const response = await ApiService.toggleFavorite(type, itemId);
      
      const listName = type === 'document' ? 'favoriteDocuments' 
                     : type === 'article' ? 'favoriteArticles' 
                     : 'favoriteTools';
      
      const currentList = get()[listName];
      const isCurrentlyFavorited = currentList.includes(itemId);

      if (isCurrentlyFavorited) {
        set({ [listName]: currentList.filter(id => id !== itemId) });
      } else {
        set({ [listName]: [...currentList, itemId] });
      }
    } catch (error) {
      console.error('Erreur lors de la modification des favoris', error);
    } finally {
      set({ isLoading: false });
    }
  },

  isFavorited: (type, itemId) => {
    const listName = type === 'document' ? 'favoriteDocuments' 
                   : type === 'article' ? 'favoriteArticles' 
                   : 'favoriteTools';
    return get()[listName].includes(itemId);
  }
}));
