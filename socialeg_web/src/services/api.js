/**
 * @file api.js
 * @description Service de communication avec le backend Laravel 11 / Filament API REST.
 */

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://socialeg-backend-laravel.onrender.com/api';

/**
 * Wrapper interne pour les appels fetch.
 * Ajoute automatiquement le token d'authentification s'il est présent dans le localStorage.
 */
async function fetchClient(endpoint, options = {}) {
  // Récupération du state complet du store Auth pour le token (simulé ici via localStorage pour éviter un import circulaire direct si non nécessaire, mais on pourrait aussi importer useAuthStore)
  const authStorage = localStorage.getItem('auth-storage');
  let token = null;
  if (authStorage) {
    try {
      const parsed = JSON.parse(authStorage);
      token = parsed.state?.token;
    } catch (e) {
      console.error('Erreur lecture auth-storage', e);
    }
  }

  const defaultHeaders = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  };

  if (token) {
    defaultHeaders['Authorization'] = `Bearer ${token}`;
  }

  const config = {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, config);

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'Une erreur est survenue avec l\'API');
  }

  return response.json();
}

export const ApiService = {
  /**
   * Authentification utilisateur
   * @param {string} email 
   * @param {string} password 
   * @returns {Promise<{token: string, user: import('../types').User}>}
   */
  async login(email, password) {
    return fetchClient('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  },

  /**
   * Récupère la liste des documents juridiques
   * @param {Object} params - Filtres (domain_slug, category, etc.)
   * @returns {Promise<import('../types').LegalDocument[]>}
   */
  async getDocuments(params = {}) {
    const query = new URLSearchParams(params).toString();
    return fetchClient(`/legal-documents?${query}`);
  },

  /**
   * Récupère un document juridique précis et son arborescence (Livre, Chapitre, Articles)
   * @param {number} documentId 
   * @returns {Promise<{document: import('../types').LegalDocument, nodes: any[]}>}
   */
  async getDocumentDetails(documentId) {
    return fetchClient(`/legal-documents/${documentId}`);
  },

  /**
   * Ajoute ou retire un document/article des favoris (Ma Boîte)
   * @param {string} type - 'document' | 'article' | 'tool'
   * @param {number} itemId 
   * @returns {Promise<{status: string, is_favorited: boolean}>}
   */
  async toggleFavorite(type, itemId) {
    return fetchClient(`/favorites/toggle`, {
      method: 'POST',
      body: JSON.stringify({ type, item_id: itemId }),
    });
  },

  /**
   * Vérifie et actualise le statut Premium de l'utilisateur courant
   * @returns {Promise<{isPremium: boolean}>}
   */
  async checkPremiumStatus() {
    return fetchClient('/auth/premium-status');
  },

  /**
   * Récupère les actualités
   * @returns {Promise<any[]>}
   */
  async getNews() {
    return fetchClient('/news');
  },

  /**
   * Récupère la liste des outils / simulateurs
   * @returns {Promise<any[]>}
   */
  async getTools() {
    return fetchClient('/tools');
  }
};
