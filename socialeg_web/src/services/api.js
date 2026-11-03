/**
 * @file api.js
 * @description Façade de services pour l'application Socialeg Web.
 * Délégué aux modules spécialisés (apiClient, authService, userService).
 */

import { apiClient } from './apiClient';
import { authService } from './authService';
import { userService } from './userService';

export const ApiService = {
  // Services d'authentification
  login: (identifier, password) => authService.login(identifier, password),
  register: (data) => authService.register(data),
  logout: () => authService.logout(),
  forgotPassword: (email) => authService.forgotPassword(email),
  resetPassword: (params) => authService.resetPassword(params),

  // Services utilisateur
  getMe: () => userService.getMe(),
  updateProfile: (data) => userService.updateProfile(data),
  changePassword: (cur, next) => userService.changePassword(cur, next),
  uploadAvatar: (file) => userService.uploadAvatar(file),
  deleteAccount: () => userService.deleteAccount(),

  // Contenus juridiques
  async getDomains() {
    return apiClient.get('/domains');
  },

  async getDocuments(params = {}) {
    const query = new URLSearchParams(params).toString();
    const endpoint = query ? `/legal-documents?${query}` : '/legal-documents';
    return apiClient.get(endpoint);
  },

  async getDocumentDetails(documentId) {
    return apiClient.get(`/legal-documents/${documentId}`);
  },

  async getNews() {
    return apiClient.get('/news');
  },

  async getResources() {
    return apiClient.get('/resources');
  },

  async getAnalyses() {
    return apiClient.get('/analyses');
  },

  async getExperts() {
    return apiClient.get('/experts');
  },
};
