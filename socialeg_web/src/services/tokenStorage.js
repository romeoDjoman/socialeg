/**
 * @file tokenStorage.js
 * @description Couche d'abstraction pour la persistance locale des jetons d'authentification.
 * Permet d'isoler l'accès au stockage du token et de faciliter une future migration vers HttpOnly cookies si nécessaire.
 */

const TOKEN_KEY = 'socialeg_jwt_token';
const USER_KEY = 'socialeg_current_user';

export const tokenStorage = {
  /**
   * Récupère le jeton JWT/Sanctum Bearer
   * @returns {string | null}
   */
  getToken() {
    try {
      return localStorage.getItem(TOKEN_KEY);
    } catch (e) {
      console.warn('Impossible de lire le token depuis le stockage local', e);
      return null;
    }
  },

  /**
   * Enregistre le jeton dans le stockage local
   * @param {string} token
   */
  setToken(token) {
    try {
      if (token) {
        localStorage.setItem(TOKEN_KEY, token);
      } else {
        localStorage.removeItem(TOKEN_KEY);
      }
    } catch (e) {
      console.warn('Impossible d\'écrire le token dans le stockage local', e);
    }
  },

  /**
   * Récupère les données utilisateur mises en cache
   * @returns {object | null}
   */
  getUser() {
    try {
      const raw = localStorage.getItem(USER_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      console.warn('Impossible de lire l\'utilisateur depuis le stockage local', e);
      return null;
    }
  },

  /**
   * Enregistre l'objet utilisateur dans le stockage local
   * @param {object} user
   */
  setUser(user) {
    try {
      if (user) {
        localStorage.setItem(USER_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(USER_KEY);
      }
    } catch (e) {
      console.warn('Impossible d\'écrire l\'utilisateur dans le stockage local', e);
    }
  },

  /**
   * Supprime l'ensemble des données d'authentification locales
   */
  clearAuth() {
    try {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
      localStorage.removeItem('auth-storage'); // Rétrocompatibilité ancien store Zustand
    } catch (e) {
      console.warn('Erreur lors du nettoyage du stockage local', e);
    }
  }
};
