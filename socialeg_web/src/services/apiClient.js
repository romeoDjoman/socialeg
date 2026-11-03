/**
 * @file apiClient.js
 * @description Client HTTP centralisé pour Socialeg Web.
 * Gère l'injection automatique du Bearer token, le parsing des erreurs HTTP (401, 403, 419, 422),
 * et les timeouts réseau.
 */

import { tokenStorage } from './tokenStorage';

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api';

/**
 * Erreur HTTP personnalisée transportant le code de statut et les erreurs de validation
 */
export class ApiError extends Error {
  constructor(message, status, data = null, validationErrors = null) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
    this.validationErrors = validationErrors;
  }
}

/**
 * Exécute une requête fetch vers le backend Laravel avec gestion des tokens et des erreurs.
 * @param {string} endpoint - Chemin d'API commençant par '/' (ex: '/auth/local')
 * @param {RequestInit} [options={}] - Options standard fetch
 * @returns {Promise<any>}
 */
export async function apiRequest(endpoint, options = {}) {
  const token = tokenStorage.getToken();

  const isFormData = options.body instanceof FormData;

  const defaultHeaders = {
    Accept: 'application/json',
    'ngrok-skip-browser-warning': 'true',
  };

  if (!isFormData) {
    defaultHeaders['Content-Type'] = 'application/json';
  }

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

  const url = endpoint.startsWith('http')
    ? endpoint
    : `${API_BASE_URL.replace(/\/+$/, '')}/${endpoint.replace(/^\/+/, '')}`;

  // Gestion d'un timeout de 35s pour couvrir les réveils à froid
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 35000);

  try {
    const response = await fetch(url, {
      ...config,
      signal: options.signal || controller.signal,
    });

    clearTimeout(timeoutId);

    // Tentative de parsing JSON de la réponse
    let data = null;
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      data = await response.json().catch(() => null);
    } else {
      const text = await response.text().catch(() => '');
      data = text ? { raw: text } : null;
    }

    if (!response.ok) {
      // 1. Détection de token expiré ou session invalide (401)
      if (response.status === 401) {
        // Déclencher un événement global pour que le store et les routes réagissent
        if (typeof window !== 'undefined') {
          window.dispatchEvent(
            new CustomEvent('socialeg:unauthorized', {
              detail: { endpoint, status: 401 },
            })
          );
        }
        const message =
          data?.message ||
          'Session expirée ou non autorisée. Veuillez vous reconnecter.';
        throw new ApiError(message, 401, data);
      }

      // 2. Erreur de validation Laravel (422)
      if (response.status === 422) {
        const validationErrors = data?.errors || null;
        let errorMessage = data?.message || 'Données fournies invalides.';
        if (validationErrors && typeof validationErrors === 'object') {
          const firstKey = Object.keys(validationErrors)[0];
          if (firstKey && Array.isArray(validationErrors[firstKey])) {
            const rawMsg = validationErrors[firstKey][0];
            if (rawMsg === 'validation.phone') {
              errorMessage = 'Numéro de téléphone invalide pour l’indicatif sélectionné.';
              validationErrors[firstKey][0] = errorMessage;
            } else if (rawMsg.includes('unique') || rawMsg.includes('already taken')) {
              errorMessage = 'Cette adresse e-mail est déjà associée à un compte.';
              validationErrors[firstKey][0] = errorMessage;
            } else {
              errorMessage = rawMsg;
            }
          }
        }
        throw new ApiError(errorMessage, 422, data, validationErrors);
      }

      // 3. Accès interdit (403)
      if (response.status === 403) {
        const message =
          data?.message ||
          'Accès restreint. Cette ressource nécessite un abonnement actif.';
        throw new ApiError(message, 403, data);
      }

      // 4. Session / CSRF expirée (419)
      if (response.status === 419) {
        throw new ApiError('Session expirée. Veuillez recharger la page.', 419, data);
      }

      // 5. Autres erreurs (400, 404, 500...)
      const message =
        data?.error?.message ||
        data?.message ||
        `Erreur serveur (${response.status})`;
      throw new ApiError(message, response.status, data);
    }

    return data;
  } catch (err) {
    clearTimeout(timeoutId);
    if (err.name === 'AbortError') {
      throw new ApiError(
        'Le serveur met trop de temps à répondre. Veuillez patienter quelques instants puis réessayer.',
        408
      );
    }
    if (err instanceof ApiError) {
      throw err;
    }
    // Erreur réseau pure (connexion coupée)
    throw new ApiError(
      'Impossible de contacter le serveur Socialeg. Vérifiez votre connexion Internet.',
      0,
      err
    );
  }
}

export const apiClient = {
  get: (endpoint, options = {}) =>
    apiRequest(endpoint, { ...options, method: 'GET' }),
  post: (endpoint, body, options = {}) =>
    apiRequest(endpoint, {
      ...options,
      method: 'POST',
      body: body instanceof FormData ? body : JSON.stringify(body),
    }),
  put: (endpoint, body, options = {}) =>
    apiRequest(endpoint, {
      ...options,
      method: 'PUT',
      body: body instanceof FormData ? body : JSON.stringify(body),
    }),
  patch: (endpoint, body, options = {}) =>
    apiRequest(endpoint, {
      ...options,
      method: 'PATCH',
      body: body instanceof FormData ? body : JSON.stringify(body),
    }),
  delete: (endpoint, options = {}) =>
    apiRequest(endpoint, { ...options, method: 'DELETE' }),
};
