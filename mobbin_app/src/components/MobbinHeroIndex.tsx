'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { heroColumns, HeroColumn, NavAction } from '@/data/socialegMobbinData';

function HoverPreview({ type, label }: { type: string; label: string }) {
  const sides: Record<string, string[]> = {
    domain: ['Codes', 'Décrets', 'Arrêtés', 'CCIB', 'Avis'],
    text: ['Livre I', 'Livre II', 'Livre III', 'Annexes', 'Index'],
    tool: ['Situation', 'Salaire', 'Préavis', 'Congés', 'Résultat'],
    flow: ['Étape 1', 'Étape 2', 'Étape 3', 'Étape 4', 'Fin']
  };

  const options: Record<string, string[]> = {
    domain: ['Tous les textes', 'En vigueur', 'Consolidés 2026', 'Abrogés'],
    text: ['Articles', 'Sommaire', 'Annotations', 'Jurisprudence'],
    tool: ['Licenciement', 'Rupture conv.', 'Démission', 'Retraite'],
    flow: ['Préparer', 'Calculer', 'Notifier', 'Archiver']
  };

  const currentSides = sides[type] || [];
  const currentOptions = options[type] || [];

  return (
    <div className="mb-hover-preview-card" aria-hidden="true">
      <div className="mb-preview-statusbar">
        <span>9:41</span>
        <span>●●● ▮</span>
      </div>
      <div className="mb-preview-pillbar">
        <span>Filtrer</span>
        <span>Trier</span>
        <span>Socialeg</span>
      </div>
      <div className="mb-preview-body">
        <div className="mb-preview-title">
          <span>{label}</span>
          <span style={{ color: '#94a3b8' }}>✕</span>
        </div>
        <div className="mb-preview-split">
          <div className="mb-preview-side">
            {currentSides.map((s, i) => (
              <span key={s} className={i === 0 ? 'active' : ''}>
                {s}
              </span>
            ))}
          </div>
          <div className="mb-preview-options">
            {currentOptions.map((o, i) => (
              <div key={o} className="mb-preview-radio">
                <span className={`mb-preview-radio-dot ${i === 1 ? 'checked' : ''}`} />
                <span>{o}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="mb-preview-footer">
          <span className="mb-preview-clear">Effacer</span>
          <span className="mb-preview-apply">Ouvrir</span>
        </div>
      </div>
    </div>
  );
}

export function MobbinHeroIndex({ onNavigate }: { onNavigate?: (action: NavAction) => void }) {
  const router = useRouter();
  const [hovered, setHovered] = useState<string | null>(null);

  const handleClick = (action: NavAction) => {
    if (onNavigate) {
      onNavigate(action);
    } else {
      router.push('/explore/mobile');
    }
  };

  return (
    <section className="mb-hero-grid" aria-label="Index Socialeg & Mobbin">
      {heroColumns.map((col) => (
        <div className="mb-hero-col" key={col.id}>
          <span className="mb-hero-col-label">{col.label}</span>
          <div className="mb-hero-col-list">
            {col.items.map((item) => {
              const key = `${col.id}-${item.label}`;
              return (
                <div
                  key={key}
                  className="mb-hero-item"
                  onMouseEnter={() => setHovered(key)}
                  onMouseLeave={() => setHovered(null)}
                  onClick={() => handleClick(item.action)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && handleClick(item.action)}
                >
                  {item.label}
                  {hovered === key && <HoverPreview type={col.preview} label={item.label} />}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </section>
  );
}

