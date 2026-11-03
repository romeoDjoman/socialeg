/**
 * @file useAuthStore.js
 * @description Store Zustand d'authentification et de profil pour Socialeg Web.
 * Gère la session, la réactivité du statut Premium et la synchronisation avec Laravel Sanctum.
 */

import { create } from 'zustand';
import { authService } from '../services/authService';
import { userService } from '../services/userService';
import { tokenStorage } from '../services/tokenStorage';

export const useAuthStore = create((set, get) => {
  // Écoute de l'événement global de déconnexion sur 401
  if (typeof window !== 'undefined') {
    window.addEventListener('socialeg:unauthorized', () => {
      get().handleSessionExpired();
    });
  }

  const initialToken = tokenStorage.getToken();
  const initialUser = tokenStorage.getUser();

  return {
    user: initialUser,
    token: initialToken,
    isAuthenticated: Boolean(initialToken),
    isInitialized: false,
    isLoading: false,
    error: null,
    validationErrors: null,

    /**
     * Indique si l'utilisateur possède un compte Premium / Pro actif
     */
    get isPremium() {
      const status = get().user?.subscriptionStatus;
      return status === 'premium' || status === 'active' || status === 'enterprise';
    },

    /**
     * Initialise la session au démarrage de l'application (restauration silencieuse)
     */
    initializeAuth: async () => {
      const token = tokenStorage.getToken();
      const user = tokenStorage.getUser();

      if (!token) {
        set({ isInitialized: true, isAuthenticated: false, user: null, token: null });
        return;
      }

      set({ token, user, isAuthenticated: true });

      try {
        // Rafraîchissement asynchrone non-bloquant du profil
        const freshUser = await userService.getMe();
        if (freshUser && freshUser.id) {
          set({ user: freshUser, isInitialized: true });
        }
      } catch (err) {
        if (err.status === 401) {
          get().logout();
        }
      } finally {
        set({ isInitialized: true });
      }
    },

    /**
     * Connexion utilisateur
     * @param {string} identifier - Email
     * @param {string} password - Mot de passe
     */
    login: async (identifier, password) => {
      set({ isLoading: true, error: null, validationErrors: null });
      try {
        const { token, user } = await authService.login(identifier, password);
        set({
          token,
          user,
          isAuthenticated: true,
          isLoading: false,
          error: null,
          validationErrors: null,
        });
        return { token, user };
      } catch (err) {
        set({
          isLoading: false,
          error: err.message || 'Identifiants invalides.',
          validationErrors: err.validationErrors || null,
        });
        throw err;
      }
    },

    /**
     * Inscription d'un nouvel utilisateur
     * @param {object} payload - Données d'inscription avec téléphone obligatoire
     */
    register: async (payload) => {
      set({ isLoading: true, error: null, validationErrors: null });
      try {
        const { token, user } = await authService.register(payload);
        set({
          token,
          user,
          isAuthenticated: true,
          isLoading: false,
          error: null,
          validationErrors: null,
        });
        return { token, user };
      } catch (err) {
        set({
          isLoading: false,
          error: err.message || 'Erreur lors de la création du compte.',
          validationErrors: err.validationErrors || null,
        });
        throw err;
      }
    },

    /**
     * Déconnexion sécurisée
     */
    logout: async () => {
      set({ isLoading: true });
      try {
        await authService.logout();
      } finally {
        set({
          user: null,
          token: null,
          isAuthenticated: false,
          isLoading: false,
          error: null,
          validationErrors: null,
        });
      }
    },

    /**
     * Gestion spécifique de l'expiration de session (code HTTP 401)
     */
    handleSessionExpired: () => {
      tokenStorage.clearAuth();
      set({
        user: null,
        token: null,
        isAuthenticated: false,
        error: 'Votre session a expiré. Veuillez vous reconnecter.',
      });
    },

    /**
     * Mise à jour des informations de profil
     * @param {object} data
     */
    updateProfile: async (data) => {
      set({ isLoading: true, error: null });
      try {
        const updatedUser = await userService.updateProfile(data);
        set({ user: updatedUser, isLoading: false });
        return updatedUser;
      } catch (err) {
        set({
          isLoading: false,
          error: err.message || 'Erreur lors de la mise à jour du profil.',
          validationErrors: err.validationErrors || null,
        });
        throw err;
      }
    },

    /**
     * Rafraîchit les données du profil depuis le backend
     */
    refreshUser: async () => {
      try {
        const user = await userService.getMe();
        if (user) {
          set({ user });
        }
      } catch (e) {
        console.warn('Impossible de rafraîchir le profil', e);
      }
    },

    /**
     * Réinitialise les erreurs du store
     */
    clearErrors: () => {
      set({ error: null, validationErrors: null });
    },
  };
});
