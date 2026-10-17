import { create } from 'zustand';
import { ApiService } from '../services/api';

/**
 * @typedef {Object} DocumentState
 * @property {import('../types').LegalDocument | null} currentDocument - Le document de Niveau 2 ouvert
 * @property {Array} documentNodes - Arborescence / Sommaire (Livres, Chapitres, Articles)
 * @property {boolean} isLoading
 * @property {string | null} error
 * @property {function} loadDocument
 * @property {function} clearDocument
 */

export const useDocumentStore = create((set) => ({
  documents: [],
  isFetchingList: false,
  listError: null,
  
  currentDocument: null,
  documentNodes: [],
  isLoading: false,
  error: null,

  fetchDocuments: async (params = {}) => {
    set({ isFetchingList: true, listError: null });
    try {
      const data = await ApiService.getDocuments(params);
      const docs = Array.isArray(data) ? data : (data?.data || []);
      set({ documents: docs, isFetchingList: false });
    } catch (error) {
      set({ listError: error.message, isFetchingList: false, documents: [] });
    }
  },

  loadDocument: async (documentId) => {
    set({ isLoading: true, error: null });
    try {
      const data = await ApiService.getDocumentDetails(documentId);
      set({ 
        currentDocument: data.document, 
        documentNodes: data.nodes,
        isLoading: false 
      });
    } catch (error) {
      set({ error: error.message, isLoading: false, currentDocument: null, documentNodes: [] });
    }
  },

  clearDocument: () => {
    set({ currentDocument: null, documentNodes: [], error: null });
  }
}));
