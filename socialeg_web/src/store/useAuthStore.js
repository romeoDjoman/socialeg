import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { ApiService } from '../services/api';

/**
 * @typedef {Object} AuthState
 * @property {import('../types').User | null} user
 * @property {string | null} token
 * @property {boolean} isAuthenticated
 * @property {boolean} isPremium
 * @property {boolean} isLoading
 * @property {string | null} error
 * @property {function} login
 * @property {function} logout
 * @property {function} refreshPremiumStatus
 */

/** @type {import('zustand').UseBoundStore<import('zustand').StoreApi<AuthState>>} */
export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isPremium: false,
      isLoading: false,
      error: null,

      login: async (email, password) => {
        set({ isLoading: true, error: null });
        try {
          const data = await ApiService.login(email, password);
          set({
            user: data.user,
            token: data.token,
            isAuthenticated: true,
            isPremium: data.user.isPremium || false,
            isLoading: false,
          });
        } catch (error) {
          set({ error: error.message, isLoading: false });
          throw error;
        }
      },

      logout: () => {
        set({
          user: null,
          token: null,
          isAuthenticated: false,
          isPremium: false,
          error: null,
        });
      },

      refreshPremiumStatus: async () => {
        try {
          const data = await ApiService.checkPremiumStatus();
          set({ isPremium: data.isPremium });
        } catch (error) {
          console.error('Erreur lors du rafraîchissement du statut premium', error);
        }
      },
    }),
    {
      name: 'auth-storage', // Clé utilisée dans le localStorage
      partialize: (state) => ({ token: state.token, user: state.user, isAuthenticated: state.isAuthenticated, isPremium: state.isPremium }),
    }
  )
);
