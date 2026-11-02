'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Scale, FolderOpen, Newspaper, Bookmark, Plus } from 'lucide-react';
import { NavAction } from '@/data/socialegMobbinData';

interface CollectionItem {
  id: string;
  name: string;
  count: number;
  segment: 'textes' | 'simulations' | 'actualites';
  icon?: any;
  action?: NavAction;
}

export function MobbinSavedView({
  onNavigate,
}: {
  onNavigate?: (action: NavAction) => void;
}) {
  const [segment, setSegment] = useState<'textes' | 'simulations' | 'actualites'>('textes');
  const [loading, setLoading] = useState(true);
  const [collections, setCollections] = useState<CollectionItem[]>([
    {
      id: 'c-codes',
      name: 'Codes & conventions collectives',
      count: 4,
      segment: 'textes',
      icon: Scale,
      action: { tab: 'resources' },
    },
    {
      id: 'c-dossiers',
      name: 'Dossiers salariés & simulations STC',
      count: 3,
      segment: 'simulations',
      icon: FolderOpen,
      action: { tab: 'dossiers' },
    },
    {
      id: 'c-veille',
      name: 'Veille réformes & SMIG 2026',
      count: 7,
      segment: 'actualites',
      icon: Newspaper,
      action: { tab: 'news' },
    },
  ]);

  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 300);
    return () => clearTimeout(t);
  }, [segment]);

  const currentList = collections.filter((c) => c.segment === segment);

  const createCollection = () => {
    const name = window.prompt('Nom de la nouvelle collection :');
    if (!name || !name.trim()) return;
    setCollections((prev) => [
      ...prev,
      {
        id: `c-${Date.now()}`,
        name: name.trim(),
        count: 0,
        segment,
        icon: Bookmark,
      },
    ]);
  };

  return (
    <div className="mb-saved-page tab-fade-in mx-auto max-w-[1680px] px-5 md:px-8 py-8">
      <h1 className="mb-saved-title">Enregistrés &amp; Collections</h1>

      {/* Toolbar */}
      <div className="mb-saved-toolbar">
        <div className="mb-segmented-pill">
          {[
            { id: 'textes', label: 'Textes' },
            { id: 'simulations', label: 'Simulations' },
            { id: 'actualites', label: 'Actualités' },
          ].map((s) => (
            <button
              key={s.id}
              className={`mb-segmented-btn ${segment === s.id ? 'is-active' : ''}`}
              onClick={() => setSegment(s.id as any)}
            >
              {s.label}
            </button>
          ))}
        </div>
        <div className="mb-filterbar-divider" />
        <button className="mb-create-collection-btn" onClick={createCollection}>
          <Plus size={14} className="inline mr-1" />
          Créer une collection
        </button>
      </div>

      {/* 3D Stacked Cards Grid */}
      <div className="mb-collections-grid">
        {loading
          ? [0, 1, 2].map((i) => (
              <div key={i} className="mb-collection-card animate-pulse" aria-hidden="true">
                <div className="mb-collection-thumb" />
                <div style={{ height: 14, width: '40%', borderRadius: 6, background: 'var(--mb-bg-secondary)' }} />
                <div style={{ height: 11, width: '20%', borderRadius: 6, background: 'var(--mb-bg-secondary)' }} />
              </div>
            ))
          : currentList.map((c) => {
              const Icon = c.icon || Bookmark;
              return (
                <div
                  key={c.id}
                  className="mb-collection-card group"
                  onClick={() => c.action && onNavigate?.(c.action)}
                >
                  {/* Stacked 3D Tilted Card Thumb */}
                  <div className="mb-collection-thumb">
                    <div style={{ position: 'relative', width: 120, height: 100 }}>
                      {/* Left tilted card */}
                      <div
                        style={{
                          position: 'absolute',
                          left: 0,
                          top: 14,
                          width: 54,
                          height: 78,
                          borderRadius: 10,
                          background: 'var(--mb-bg-tertiary)',
                          transform: 'rotate(-10deg)',
                          transition: 'transform 0.2s ease',
                        }}
                        className="group-hover:-translate-x-1"
                      />
                      {/* Right tilted card */}
                      <div
                        style={{
                          position: 'absolute',
                          right: 0,
                          top: 14,
                          width: 54,
                          height: 78,
                          borderRadius: 10,
                          background: 'var(--mb-bg-tertiary)',
                          transform: 'rotate(10deg)',
                          transition: 'transform 0.2s ease',
                        }}
                        className="group-hover:translate-x-1"
                      />
                      {/* Center card */}
                      <div
                        style={{
                          position: 'absolute',
                          left: 30,
                          top: 4,
                          width: 60,
                          height: 90,
                          borderRadius: 10,
                          background: 'var(--mb-bg-primary)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'var(--mb-text-secondary)',
                          boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                        }}
                        className="group-hover:scale-105 transition-transform"
                      >
                        <Icon size={24} />
                      </div>
                    </div>
                  </div>

                  <div>
                    <p className="mb-collection-name">{c.name}</p>
                    <p className="mb-collection-count">
                      {c.count === 0 ? 'Aucun élément' : `${c.count} élément(s)`}
                    </p>
                  </div>
                </div>
              );
            })}
      </div>
    </div>
  );
}

