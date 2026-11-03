import React, { useState, useRef, useEffect } from 'react';
import {
  Lock,
  Pause,
  Play,
  SlidersHorizontal,
  ArrowRight,
  Scale,
  BookOpen,
  Newspaper,
  FileText,
  Zap,
  Sparkles,
  Calculator,
  Layers,
  Search,
  CheckCircle2
} from 'lucide-react';
import { heroColumns, showcaseCards } from './mobbinData';

/* -------------------------------------------------------------------------
   Carte d'aperçu flottante au survol d'un élément du méga-index (UX Mobbin)
   ------------------------------------------------------------------------- */
function HoverPreview({ type, label }) {
  const sides = {
    domain: ['Codes', 'Décrets', 'Arrêtés', 'CCIB', 'Avis'],
    text: ['Livre I', 'Livre II', 'Livre III', 'Annexes', 'Index'],
    tool: ['Situation', 'Salaire', 'Préavis', 'Congés', 'Résultat'],
    flow: ['Étape 1', 'Étape 2', 'Étape 3', 'Étape 4', 'Fin']
  }[type] || [];
  const options = {
    domain: ['Tous les textes', 'En vigueur', 'Consolidés 2026', 'Abrogés'],
    text: ['Articles', 'Sommaire', 'Annotations', 'Jurisprudence'],
    tool: ['Licenciement', 'Rupture conv.', 'Démission', 'Retraite'],
    flow: ['Préparer', 'Calculer', 'Notifier', 'Archiver']
  }[type] || [];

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
            {sides.map((s, i) => (
              <span key={s} className={i === 0 ? 'active' : ''}>
                {s}
              </span>
            ))}
          </div>
          <div className="mb-preview-options">
            {options.map((o, i) => (
              <div key={o} className="mb-preview-radio">
                <span className={`mb-preview-radio-dot ${i === 2 ? 'checked' : ''}`} />
                {o}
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

/* -------------------------------------------------------------------------
   Méga-index 4 colonnes avec barre d'annonce interactive (Capture 1)
   ------------------------------------------------------------------------- */
export function MobbinHeroIndex({ onNavigate }) {
  const [hovered, setHovered] = useState(null);
  const containerRef = useRef(null);

  // Fermeture au clic extérieur ou appui sur Escape
  useEffect(() => {
    if (!hovered) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setHovered(null);
    };
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setHovered(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handleClickOutside);
    document.addEventListener('click', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handleClickOutside);
      document.removeEventListener('click', handleClickOutside);
    };
  }, [hovered]);

  const handleItemClick = (e, item, key) => {
    // Détection écran tactile, mobile/tablette (< 768px) ou pointer coarse
    const isMobileOrTouch = typeof window !== 'undefined' && (
      window.innerWidth <= 768 ||
      (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) ||
      ('ontouchstart' in window)
    );

    if (isMobileOrTouch) {
      if (hovered === key) {
        // Deuxième appui sur le même item : déclenche la navigation
        onNavigate(item.action);
      } else {
        // Premier appui : ouvre la prévisualisation sans naviguer
        e.preventDefault();
        e.stopPropagation();
        setHovered(key);
      }
    } else {
      // Clic souris desktop : navigation directe
      onNavigate(item.action);
    }
  };

  return (
    <section className="mb-hero-section" ref={containerRef} aria-label="Index Socialeg">
      {/* 1. Top Pill Announcement (Capture 1) */}
      <div className="mb-hero-announcement-bar">
        <div className="mb-announcement-pill">
          <Sparkles size={13} className="text-blue-600" />
          <span>Index interactif Socialeg &bull; Survolez les rubriques pour prévisualiser les écrans</span>
        </div>
        <span className="mb-announcement-kbd-hint">
          Appuyez sur <kbd className="mb-kbd">⌘K</kbd> pour chercher
        </span>
      </div>

      {/* 2. 4 Columns (Domaines, Textes officiels, Outils pratiques, Parcours) */}
      <div className="mb-hero-grid">
        {heroColumns.map((col) => (
          <div className="mb-hero-col" key={col.id}>
            <span className="mb-hero-col-label">{col.label}</span>
            <div className="mb-hero-col-list">
              {col.items.map((item) => {
                const key = `${col.id}-${item.label}`;
                return (
                  <div
                    key={key}
                    className={`mb-hero-item ${hovered === key ? 'is-preview-active' : ''}`}
                    onMouseEnter={() => setHovered(key)}
                    onMouseLeave={() => {
                      const isTouch = typeof window !== 'undefined' && (
                        (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) ||
                        ('ontouchstart' in window)
                      );
                      if (!isTouch) setHovered(null);
                    }}
                    onClick={(e) => handleItemClick(e, item, key)}
                    role="link"
                    tabIndex={0}
                    aria-haspopup="dialog"
                    aria-expanded={hovered === key}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') onNavigate(item.action);
                      if (e.key === ' ' || e.key === 'Spacebar') {
                        e.preventDefault();
                        setHovered((h) => (h === key ? null : key));
                      }
                    }}
                  >
                    {item.label}
                    {hovered === key && <HoverPreview type={col.preview} label={item.label} />}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------
   Barre de filtres horizontale & Bannière Flash Info (Capture 1)
   ------------------------------------------------------------------------- */
export function MobbinFilterBar({
  activeTab = 'all',
  onTabChange,
  domain = 'travail',
  setDomain,
  onOpenFilter,
  flashNews,
  showFlash = true
}) {
  const navTabs = [
    { id: 'all', label: 'Tout explorer' },
    { id: 'news', label: 'Actualité' },
    { id: 'resources', label: 'Textes officiels' },
    { id: 'analyses', label: 'Décryptages' },
    { id: 'guides', label: 'Modèles RH' }
  ];

  const currentFlash = flashNews || {
    title: 'Revalorisation du SMIG à 75 000 FCFA & révision de la grille conventionnelle',
    actionTab: 'news'
  };

  return (
    <div className="mb-filterbar-container">
      <div className="mb-filterbar">
        <div className="mb-filterbar-left">
          {/* Segmented Pill: Travail / Prévoyance */}
          <div className="mb-segmented-pill" role="tablist" aria-label="Domaine">
            {[
              { id: 'travail', label: 'Travail' },
              { id: 'prevoyance', label: 'Prévoyance' }
            ].map((d) => (
              <button
                key={d.id}
                className={`mb-segmented-btn ${domain === d.id ? 'is-active' : ''}`}
                onClick={() => setDomain && setDomain(d.id)}
              >
                {d.label}
              </button>
            ))}
          </div>

          <div className="mb-filterbar-divider" />

          {/* Navigation par onglets (Tout explorer, Actualité, Textes...) */}
          <nav className="mb-tabs-list" role="tablist" aria-label="Catégories principales">
            {navTabs.map((t) => (
              <button
                key={t.id}
                className={`mb-tab-btn ${activeTab === t.id ? 'is-active' : ''}`}
                onClick={() => onTabChange && onTabChange(t.id)}
              >
                {t.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Bouton Filtrer à droite */}
        <button className="mb-filter-action-btn" onClick={onOpenFilter} aria-label="Ouvrir les filtres">
          <SlidersHorizontal size={16} />
          <span>Filtrer</span>
        </button>
      </div>

      {/* Barre Flash Info (Capture 1) */}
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
              onClick={() => onTabChange && onTabChange(currentFlash.actionTab || 'news')}
            >
              Consulter l&rsquo;information
            </button>
          </span>
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------
   Composants de prévisualisation Web réels (Standard visuel Section 3)
   ------------------------------------------------------------------------- */
function PreviewNews({ data }) {
  return (
    <div className="mb-pv-container">
      <div className="mb-pv-news-meta">
        <span className="mb-pv-tag mb-pv-tag--legal">{data.tag}</span>
        <span className="mb-pv-date">{data.date}</span>
      </div>
      <div className="mb-pv-news-title">{data.flashTitle}</div>
      <div className="mb-pv-news-footer">
        <span className="mb-pv-source">{data.source}</span>
        <span>&bull;</span>
        <span>{data.readTime}</span>
      </div>
    </div>
  );
}

function PreviewReader({ data }) {
  return (
    <div className="mb-pv-container">
      <div className="mb-pv-reader-header">
        <span className="mb-pv-doc-title">{data.docTitle}</span>
        <span className="mb-pv-status-pill">{data.statusBadge}</span>
      </div>
      <div className="mb-pv-article-num">{data.articleNumber} &mdash; {data.articleTitle}</div>
      <div className="mb-pv-article-snippet">{data.snippet}</div>
      <div className="mb-pv-meta-note">{data.meta}</div>
    </div>
  );
}

function PreviewSimulator({ data }) {
  return (
    <div className="mb-pv-container">
      <div className="mb-pv-sim-top">
        <span className="mb-pv-sim-name">{data.calculatorName}</span>
      </div>
      <div className="mb-pv-sim-rates">
        {data.rates.map((r) => (
          <div key={r.label} className="mb-pv-rate-item">
            <span className="mb-pv-rate-lbl">{r.label}</span>
            <span className="mb-pv-rate-val">{r.rate}</span>
          </div>
        ))}
      </div>
      <div className="mb-pv-sim-result-box">
        <div className="mb-pv-sim-inputs">
          <span>{data.seniority}</span>
          <span>&bull;</span>
          <span>{data.avgSalary}</span>
        </div>
        <div className="mb-pv-sim-total">
          <span className="mb-pv-sim-amount">{data.resultAmount}</span>
        </div>
      </div>
    </div>
  );
}

function PreviewTemplate({ data }) {
  return (
    <div className="mb-pv-container">
      <div className="mb-pv-tpl-header">
        <span className="mb-pv-format-badge">{data.format}</span>
        <span className="mb-pv-compliance-badge">{data.complianceTag}</span>
      </div>
      <div className="mb-pv-tpl-name">{data.docName}</div>
      <div className="mb-pv-tpl-checklist">
        {data.checklist.map((item, idx) => (
          <div key={idx} className="mb-pv-check-row">
            <CheckCircle2 size={12} className="mb-pv-check-icon" />
            <span>{item}</span>
          </div>
        ))}
      </div>
      <div className="mb-pv-meta-note">{data.downloads}</div>
    </div>
  );
}

function PreviewExplorer({ data }) {
  return (
    <div className="mb-pv-container">
      <div className="mb-pv-domain-grid">
        {data.domains.map((d) => (
          <div key={d.name} className="mb-pv-domain-chip">
            <span className="mb-pv-domain-dot" />
            <div className="mb-pv-domain-info">
              <span className="mb-pv-domain-name">{d.name}</span>
              <span className="mb-pv-domain-count">{d.count}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PreviewSearch({ data }) {
  return (
    <div className="mb-pv-container">
      <div className="mb-pv-search-input-mock">
        <Search size={14} className="mb-pv-search-icon" />
        <span className="mb-pv-search-placeholder">{data.placeholder}</span>
        <kbd className="mb-pv-search-kbd">⌘K</kbd>
      </div>
      <div className="mb-pv-pills-row">
        {data.popularPills.map((pill) => (
          <span key={pill} className="mb-pv-pill-item">{pill}</span>
        ))}
      </div>
      <div className="mb-pv-meta-note">{data.totalIndexed}</div>
    </div>
  );
}

function getCardIcon(type) {
  switch (type) {
    case 'news': return Newspaper;
    case 'reader': return BookOpen;
    case 'simulator': return Calculator;
    case 'template': return FileText;
    case 'domains': return Layers;
    case 'search': return Search;
    default: return Sparkles;
  }
}

/* -------------------------------------------------------------------------
   Grille Vitrines Interactives & Capacités Métier (Standard Section 3)
   ------------------------------------------------------------------------- */
export function MobbinShowcaseGrid({ cards = showcaseCards, onOpenCard }) {
  return (
    <section className="mb-showcase-section" aria-label="Vitrines interactives des fonctionnalités">
      {/* En-tête de section */}
      <div className="mb-section-header">
        <div>
          <h2 className="mb-section-title">
            Vitrines interactives de la plateforme
          </h2>
          <p className="mb-section-subtitle">
            Explorez les fonctionnalités concrètes de Socialeg : veille, textes consolidés, simulateurs et modèles.
          </p>
        </div>
        <button
          className="mb-section-link"
          onClick={() => onOpenCard && onOpenCard({ tab: 'resources' })}
        >
          <span>Tout le catalogue</span>
          <ArrowRight size={14} />
        </button>
      </div>

      {/* Grille des 6 cartes vitrines au standard Section 3 */}
      <div className="mb-showcase-grid">
        {cards.map((c) => {
          const Icon = getCardIcon(c.iconType);
          return (
            <div
              key={c.id}
              className="mb-feature-card"
              onClick={() => onOpenCard && onOpenCard(c.action)}
              role="article"
              tabIndex={0}
            >
              <div className="mb-feature-card-header">
                <span className="mb-feature-card-badge">{c.badge}</span>
                <span className="mb-feature-card-icon">
                  <Icon size={16} />
                </span>
              </div>

              <h3 className="mb-feature-card-title">{c.title}</h3>
              <p className="mb-feature-card-desc">{c.description}</p>

              <div className="mb-feature-preview-box">
                {c.iconType === 'news' && <PreviewNews data={c.data} />}
                {c.iconType === 'reader' && <PreviewReader data={c.data} />}
                {c.iconType === 'simulator' && <PreviewSimulator data={c.data} />}
                {c.iconType === 'template' && <PreviewTemplate data={c.data} />}
                {c.iconType === 'domains' && <PreviewExplorer data={c.data} />}
                {c.iconType === 'search' && <PreviewSearch data={c.data} />}
              </div>

              <div className="mb-feature-card-footer">
                <span className="mb-feature-cta-text">{c.ctaText}</span>
                <ArrowRight size={14} className="mb-feature-cta-arrow" />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
