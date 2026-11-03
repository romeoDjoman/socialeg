/**
 * @file authService.js
 * @description Service d'authentification pour Socialeg Web communiquant avec Laravel Sanctum.
 */

import { apiClient } from './apiClient';
import { tokenStorage } from './tokenStorage';

export const authService = {
  /**
   * Connexion avec email et mot de passe.
   * Endpoint Laravel : POST /api/auth/local
   * @param {string} identifier - Adresse email
   * @param {string} password - Mot de passe
   * @returns {Promise<{ token: string, user: object }>}
   */
  async login(identifier, password) {
    const cleanIdentifier = (identifier || '').trim().toLowerCase();
    
    const response = await apiClient.post('/auth/local', {
      identifier: cleanIdentifier,
      password,
    });

    // Laravel retourne { jwt: "1|...", user: {...} }
    const token = response.jwt || response.token;
    const user = response.user;

    if (token) {
      tokenStorage.setToken(token);
    }
    if (user) {
      tokenStorage.setUser(user);
    }

    return { token, user };
  },

  /**
   * Inscription d'un nouvel utilisateur.
   * Endpoint Laravel : POST /api/auth/local/register
   * Exige 'phone' => 'required|phone:AUTO'
   * @param {object} params
   * @param {string} params.email
   * @param {string} params.password
   * @param {string} params.phone - Numéro au format international (ex: +2250701020304)
   * @param {string} [params.firstName]
   * @param {string} [params.lastName]
   * @param {string} [params.profileType]
   * @returns {Promise<{ token: string, user: object }>}
   */
  async register({ email, password, phone, firstName, lastName, profileType }) {
    const payload = {
      email: (email || '').trim().toLowerCase(),
      password,
      phone: (phone || '').trim(),
      firstName: (firstName || '').trim(),
      lastName: (lastName || '').trim(),
      profileType: profileType || 'salarie',
    };

    const response = await apiClient.post('/auth/local/register', payload);

    const token = response.jwt || response.token;
    const user = response.user;

    if (token) {
      tokenStorage.setToken(token);
    }
    if (user) {
      tokenStorage.setUser(user);
    }

    return { token, user };
  },

  /**
   * Déconnexion sécurisée : révoque le token courant côté backend et purge le stockage local.
   * Endpoint Laravel : POST /api/logout
   */
  async logout() {
    try {
      if (tokenStorage.getToken()) {
        await apiClient.post('/logout', {});
      }
    } catch (e) {
      console.warn('Révocation du token côté backend impossible ou déjà expiré', e);
    } finally {
      tokenStorage.clearAuth();
    }
  },

  /**
   * Demande de réinitialisation de mot de passe.
   * Endpoint Laravel : POST /api/auth/forgot-password
   * @param {string} email
   */
  async forgotPassword(email) {
    return apiClient.post('/auth/forgot-password', {
      email: (email || '').trim().toLowerCase(),
    });
  },

  /**
   * Réinitialisation de mot de passe avec jeton.
   * Endpoint Laravel : POST /api/auth/reset-password
   * @param {object} params
   * @param {string} params.email
   * @param {string} params.token
   * @param {string} params.password
   * @param {string} params.passwordConfirmation
   */
  async resetPassword({ email, token, password, passwordConfirmation }) {
    return apiClient.post('/auth/reset-password', {
      email: (email || '').trim().toLowerCase(),
      token,
      password,
      password_confirmation: passwordConfirmation,
    });
  },
};
