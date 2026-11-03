/**
 * @file userService.js
 * @description Service de gestion du profil utilisateur et du compte Socialeg.
 */

import { apiClient } from './apiClient';
import { tokenStorage } from './tokenStorage';

export const userService = {
  /**
   * Récupère le profil complet de l'utilisateur connecté depuis le backend.
   * Endpoint Laravel : GET /api/users/me
   * @returns {Promise<object>}
   */
  async getMe() {
    const user = await apiClient.get('/users/me');
    if (user && user.id) {
      tokenStorage.setUser(user);
    }
    return user;
  },

  /**
   * Met à jour les informations du profil utilisateur.
   * Endpoint Laravel : PUT /api/users/me
   * @param {object} data
   * @param {string} [data.firstName]
   * @param {string} [data.lastName]
   * @param {string} [data.profileType]
   * @param {string} [data.phone]
   * @param {string} [data.email]
   * @returns {Promise<object>}
   */
  async updateProfile(data) {
    const updatedUser = await apiClient.put('/users/me', data);
    if (updatedUser && updatedUser.id) {
      tokenStorage.setUser(updatedUser);
    }
    return updatedUser;
  },

  /**
   * Modifie le mot de passe du compte.
   * Endpoint Laravel : POST /api/auth/change-password
   * @param {string} currentPassword
   * @param {string} newPassword
   */
  async changePassword(currentPassword, newPassword) {
    return apiClient.post('/auth/change-password', {
      currentPassword,
      password: newPassword,
    });
  },

  /**
   * Téléverse un nouvel avatar utilisateur.
   * Endpoint Laravel : POST /api/upload
   * @param {File} file - Fichier image (max: 2 Mo)
   * @returns {Promise<object>}
   */
  async uploadAvatar(file) {
    const formData = new FormData();
    formData.append('files', file);

    const response = await apiClient.post('/upload', formData);
    if (response?.user) {
      tokenStorage.setUser(response.user);
      return response.user;
    }
    return response;
  },

  /**
   * Supprime définitivement le compte utilisateur (conformité légale & RGPD).
   * Endpoint Laravel : DELETE /api/users/me
   */
  async deleteAccount() {
    try {
      await apiClient.delete('/users/me');
    } finally {
      tokenStorage.clearAuth();
    }
  },
};
