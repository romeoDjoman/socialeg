/**
 * @file ProtectedRoute.jsx
 * @description Composant de garde de route pour React Router v6.
 * Redirige les utilisateurs non connectés vers /login en mémorisant l'URL demandée.
 */

import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../store/useAuthStore';

export default function ProtectedRoute({ children, requirePremium = false }) {
  const { isAuthenticated, isInitialized, isPremium } = useAuthStore();
  const location = useLocation();

  // Attendre l'initialisation de la session au premier chargement
  if (!isInitialized) {
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '60vh',
          color: 'var(--mb-text-secondary)',
          fontSize: '14px',
          fontWeight: 500,
        }}
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
          Chargement de votre session Socialeg…
        </span>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (requirePremium && !isPremium) {
    return <Navigate to="/pricing" state={{ requireUpgrade: true }} replace />;
  }

  return children;
}
