'use client';

import React, { useState, useMemo, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import {
  TrendingUp,
  Layers,
  FileText,
  Calculator,
  Workflow,
  Smartphone,
  Monitor,
  Bookmark,
  Search,
  X,
  ArrowRight,
} from 'lucide-react';
import {
  spotlightApps,
  spotlightScreens,
  spotlightKeywords,
  spotlightGroups,
  heroColumns,
  NavAction,
} from '@/data/socialegMobbinData';

interface MobbinSpotlightProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate?: (action: NavAction) => void;
}

export function MobbinSpotlight({ isOpen, onClose, onNavigate }: MobbinSpotlightProps) {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [section, setSection] = useState<'trending' | 'categories' | 'texts' | 'tools' | 'flows'>('trending');
  const [platform, setPlatform] = useState<'mobile' | 'desktop'>('mobile');
  const inputRef = useRef<HTMLInputElement>(null);

  const nav = [
    { id: 'trending', label: 'Tendances', icon: TrendingUp },
    { id: 'categories', label: 'Domaines', icon: Layers },
    { id: 'texts', label: 'Textes', icon: FileText },
    { id: 'tools', label: 'Outils', icon: Calculator },
    { id: 'flows', label: 'Parcours', icon: Workflow },
  ] as const;

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const allEntries = useMemo(() => {
    const rows: { label: string; action: NavAction; group: string; count?: number }[] = [];
    Object.values(spotlightGroups).forEach((groups) =>
      groups.forEach((g) => g.rows.forEach((r) => rows.push({ ...r, group: g.title })))
    );
    heroColumns.forEach((c) =>
      c.items.forEach((i) => rows.push({ label: i.label, action: i.action, group: c.label }))
    );
    const seen = new Set();
    return rows.filter((r) => (seen.has(r.label) ? false : seen.add(r.label)));
  }, []);

  const go = (action: NavAction) => {
    if (onNavigate) {
      onNavigate(action);
    } else {
      router.push('/explore/mobile');
    }
    onClose();
  };

  if (!isOpen) return null;

  const q = query.trim().toLowerCase();
  const results = q
    ? allEntries.filter(
        (r) => r.label.toLowerCase().includes(q) || r.group.toLowerCase().includes(q)
      )
    : [];

  return (
    <div className="mb-spotlight-backdrop" onClick={onClose}>
      <div
        className="mb-spotlight-dialog"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label="Recherche Socialeg & Mobbin"
      >
        {/* Top Input Header */}
        <div className="mb-spotlight-top">
          <div className="mb-spotlight-input-row">
            <input
              ref={inputRef}
              className="mb-spotlight-input"
              placeholder="Textes, simulateurs, articles, ou mots-clés…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && results[0]) {
                  go(results[0].action);
                }
              }}
            />
            <div className="mb-spotlight-platform-icons">
              <button
                className={`mb-spotlight-platform-btn ${platform === 'mobile' ? 'is-active' : ''}`}
                onClick={() => setPlatform('mobile')}
                title="Vue mobile"
              >
                <Smartphone size={17} />
              </button>
              <button
                className={`mb-spotlight-platform-btn ${platform === 'desktop' ? 'is-active' : ''}`}
                onClick={() => setPlatform('desktop')}
                title="Vue bureau"
              >
                <Monitor size={17} />
              </button>
              <button
                className="mb-spotlight-platform-btn"
                onClick={() => go({ tab: 'saved' })}
                title="Enregistrés"
              >
                <Bookmark size={17} />
              </button>
            </div>
          </div>

          <button className="mb-spotlight-chip" onClick={() => go({ tab: 'resources' })}>
            <Layers size={14} /> Droit social CI &bull; Base consolidée
          </button>
        </div>

        {/* Dual Panel Body */}
        <div className="mb-spotlight-body">
          {/* Left Vertical Nav */}
          <nav className="mb-spotlight-nav">
            {nav.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                className={`mb-spotlight-nav-btn ${section === id && !q ? 'is-active' : ''}`}
                onMouseEnter={() => !q && setSection(id)}
                onClick={() => {
                  setQuery('');
                  setSection(id);
                }}
              >
                <Icon size={16} /> {label}
              </button>
            ))}
          </nav>

          {/* Right Content Pane */}
          <div className="mb-spotlight-content">
            {q ? (
              <div className="mb-spotlight-list-group">
                <div className="mb-spotlight-sec-title">{results.length} résultat(s) trouvé(s)</div>
                {results.map((r) => (
                  <div key={r.label} className="mb-spotlight-list-row" onClick={() => go(r.action)}>
                    <span>{r.label}</span>
                    <span className="mb-spotlight-list-count">{r.group}</span>
                  </div>
                ))}
              </div>
            ) : section === 'trending' ? (
              <>
                <div>
                  <div className="mb-spotlight-sec-title">Applications & Textes populaires</div>
                  <div className="mb-spotlight-apps-row">
                    {spotlightApps.map((a) => (
                      <div
                        key={a.label}
                        className="mb-spotlight-app-icon"
                        style={{ background: a.bg, color: a.fg }}
                        title={a.title}
                        onClick={() => go(a.action)}
                      >
                        {a.label}
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="mb-spotlight-sec-title">Écrans & calculateurs fréquents</div>
                  <div className="mb-spotlight-screens-grid">
                    {spotlightScreens.map((s) => (
                      <div
                        key={s.label}
                        className="mb-spotlight-screen-card"
                        onClick={() => go(s.action)}
                      >
                        <span>{s.label}</span>
                        <ArrowRight size={14} style={{ opacity: 0.6 }} />
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="mb-spotlight-sec-title">Mots-clés de recherche rapides</div>
                  <div className="mb-spotlight-pills-wrap">
                    {spotlightKeywords.map((k) => (
                      <button
                        key={k}
                        className="mb-spotlight-pill"
                        onClick={() => setQuery(k)}
                      >
                        {k}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <div className="mb-spotlight-list-group">
                {spotlightGroups[section as keyof typeof spotlightGroups]?.map((grp) => (
                  <div key={grp.title} className="mb-4">
                    <div className="mb-spotlight-sec-title">{grp.title}</div>
                    {grp.rows.map((row) => (
                      <div
                        key={row.label}
                        className="mb-spotlight-list-row"
                        onClick={() => go(row.action)}
                      >
                        <span>{row.label}</span>
                        <span className="mb-spotlight-list-count">{row.count} fiches</span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}

