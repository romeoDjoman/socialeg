'use client';

import React from 'react';
import { SlidersHorizontal, Zap } from 'lucide-react';

interface MobbinFilterBarProps {
  activeTab: string;
  onTabChange: (tabId: string) => void;
  domain: string;
  setDomain: (domain: string) => void;
  onOpenFilter: () => void;
  flashNews?: { title: string; actionTab?: string };
  showFlash?: boolean;
}

export function MobbinFilterBar({
  activeTab,
  onTabChange,
  domain,
  setDomain,
  onOpenFilter,
  flashNews,
  showFlash = true,
}: MobbinFilterBarProps) {
  const navTabs = [
    { id: 'all', label: 'Tout explorer' },
    { id: 'news', label: 'Actualité' },
    { id: 'resources', label: 'Textes officiels' },
    { id: 'analyses', label: 'Décryptages' },
    { id: 'guides', label: 'Modèles RH' },
  ];

  const currentFlash = flashNews || {
    title: "Revalorisation du SMIG à 75 000 FCFA & révision de la grille conventionnelle",
    actionTab: "news"
  };

  return (
    <div className="w-full">
      <div className="mb-filterbar">
        <div className="mb-filterbar-left">
          {/* Segmented Pill: Domain selection */}
          <div className="mb-segmented-pill" role="tablist" aria-label="Domaine juridique">
            {[
              { id: 'travail', label: 'Travail' },
              { id: 'prevoyance', label: 'Prévoyance' },
            ].map((d) => (
              <button
                key={d.id}
                className={`mb-segmented-btn ${domain === d.id ? 'is-active' : ''}`}
                onClick={() => setDomain(d.id)}
              >
                {d.label}
              </button>
            ))}
          </div>

          <div className="mb-filterbar-divider" />

          {/* Navigation tab bar */}
          <nav className="mb-tabs-list" role="tablist" aria-label="Sections">
            {navTabs.map((t) => (
              <button
                key={t.id}
                className={`mb-tab-btn ${activeTab === t.id ? 'is-active' : ''}`}
                onClick={() => onTabChange(t.id)}
              >
                {t.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Filter button */}
        <button className="mb-filter-action-btn" onClick={onOpenFilter}>
          <SlidersHorizontal size={17} />
          <span>Filtrer</span>
        </button>
      </div>

      {/* Flash News Banner */}
      {showFlash && (
        <div className="mb-pro-banner mb-flash-banner">
          <span className="mb-flash-badge-inline">
            <Zap size={11} fill="currentColor" color="currentColor" />
            <span>FLASH INFO</span>
          </span>
          <span className="mb-flash-banner-text">
            {currentFlash.title} &mdash;{' '}
            <button
              className="mb-pro-banner-link"
              onClick={() => onTabChange(currentFlash.actionTab || 'news')}
            >
              Consulter l&rsquo;information
            </button>
          </span>
        </div>
      )}
    </div>
  );
}

