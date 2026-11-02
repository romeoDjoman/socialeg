'use client';

import React, { useState } from 'react';
import { X, Check } from 'lucide-react';

interface MobbinProModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobbinProModal({ isOpen, onClose }: MobbinProModalProps) {
  const [billing, setBilling] = useState<'yearly' | 'quarterly'>('yearly');
  const pro = billing === 'yearly' ? '6 500' : '9 500';
  const team = billing === 'yearly' ? '10 000' : '14 000';

  const proFeatures = [
    'Tous les textes légaux annotés',
    'Simulateurs RH illimités',
    'Exports PDF & Word certifiés',
    'Collections privées illimitées',
    'Alertes de veille juridique immédiates',
    'Recherche avancée IA & MCP',
  ];

  const teamFeatures = [
    'Invitation de collaborateurs',
    'Dossiers partagés & commentaires d’équipe',
    'Gestion d’équipe centralisée',
    'Facturation annuelle consolidée',
    'Accès API & intégrations RH',
  ];

  if (!isOpen) return null;

  return (
    <div className="mb-pro-modal-backdrop" onClick={onClose}>
      <div
        className="mb-pro-modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label="Passer Pro"
      >
        <button className="mb-pro-close-btn" onClick={onClose} aria-label="Fermer">
          <X size={18} />
        </button>

        <div style={{ textAlign: 'center' }}>
          <div className="mb-pro-3d-badge">PRO</div>
          <h2
            style={{
              fontSize: 'clamp(26px, 4vw, 40px)',
              fontWeight: 700,
              letterSpacing: '-0.03em',
              margin: '12px 0 8px',
            }}
          >
            Débloquez tous les textes, outils et fonctionnalités.
          </h2>
          <p style={{ color: 'var(--mb-text-secondary)', margin: '0 0 20px' }}>
            À partir de {pro} FCFA par mois &mdash; sans engagement.
          </p>

          <div className="mb-segmented-pill inline-flex">
            <button
              className={`mb-segmented-btn ${billing === 'yearly' ? 'is-active' : ''}`}
              onClick={() => setBilling('yearly')}
            >
              Annuel
            </button>
            <button
              className={`mb-segmented-btn ${billing === 'quarterly' ? 'is-active' : ''}`}
              onClick={() => setBilling('quarterly')}
            >
              Trimestriel
            </button>
          </div>

          <p style={{ fontSize: 13, color: 'var(--mb-text-secondary)', marginTop: 12 }}>
            <span style={{ color: 'var(--mb-accent-blue)', fontWeight: 600 }}>Économisez 30 %</span>{' '}
            avec l&rsquo;abonnement annuel
          </p>
        </div>

        <div className="mb-pro-pricing-grid mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Pro Plan Card */}
          <div
            className="mb-pro-plan-card rounded-24 border p-6 flex flex-col justify-between"
            style={{
              backgroundColor: 'var(--mb-bg-secondary)',
              borderColor: 'var(--mb-border)',
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <strong style={{ fontSize: 20 }}>Pro</strong>
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 600,
                    border: '1px solid var(--mb-text-primary)',
                    borderRadius: 99,
                    padding: '1px 8px',
                  }}
                >
                  Populaire
                </span>
              </div>
              <span style={{ fontSize: 13, color: 'var(--mb-text-secondary)', marginTop: 4, display: 'block' }}>
                Pour juristes, RH et indépendants
              </span>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, margin: '18px 0' }}>
                <span style={{ fontSize: 34, fontWeight: 700, letterSpacing: '-0.03em' }}>{pro}</span>
                <span style={{ fontSize: 11.5, color: 'var(--mb-text-secondary)', lineHeight: 1.3 }}>
                  FCFA / mois
                  <br />
                  {billing === 'yearly' ? 'facturé annuellement' : 'facturé trimestriellement'}
                </span>
              </div>
              <button
                className="mb-get-pro-btn"
                style={{ height: 44, width: '100%', marginBottom: 16 }}
                onClick={onClose}
              >
                Passer Pro
              </button>
              <ul className="mb-pro-feature-list flex flex-col gap-2">
                {proFeatures.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-text-secondary">
                    <Check size={15} className="text-blue-600 shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Team Plan Card */}
          <div
            className="mb-pro-plan-card rounded-24 border p-6 flex flex-col justify-between"
            style={{
              backgroundColor: 'var(--mb-bg-primary)',
              borderColor: 'var(--mb-border)',
            }}
          >
            <div>
              <strong style={{ fontSize: 20 }}>Équipe</strong>
              <span style={{ fontSize: 13, color: 'var(--mb-text-secondary)', marginTop: 4, display: 'block' }}>
                Pour cabinets d&rsquo;avocats et directions RH
              </span>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, margin: '18px 0' }}>
                <span style={{ fontSize: 34, fontWeight: 700, letterSpacing: '-0.03em' }}>{team}</span>
                <span style={{ fontSize: 11.5, color: 'var(--mb-text-secondary)', lineHeight: 1.3 }}>
                  FCFA / membre / mois
                  <br />
                  {billing === 'yearly' ? 'facturé annuellement' : 'facturé trimestriellement'}
                </span>
              </div>
              <button
                className="mb-create-collection-btn"
                style={{ height: 44, width: '100%', marginBottom: 16 }}
                onClick={onClose}
              >
                Créer une équipe
              </button>
              <ul className="mb-pro-feature-list flex flex-col gap-2">
                <li className="text-xs font-semibold text-text-tertiary">Tout le plan Pro, plus :</li>
                {teamFeatures.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-text-secondary">
                    <Check size={15} className="text-blue-600 shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

