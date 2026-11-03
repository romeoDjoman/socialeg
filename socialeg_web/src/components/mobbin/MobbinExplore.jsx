import React, { useState, useRef, useEffect } from 'react';
import {
  Lock,
  Pause,
  Play,
  SlidersHorizontal,
  Signal,
  Wifi,
  BatteryFull,
  ArrowRight,
  Scale,
  BookOpen,
  Newspaper,
  FileText,
  Zap,
  Sparkles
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
   Composants écrans smartphones iOS miniatures fidèles à la Capture 1
   ------------------------------------------------------------------------- */
function IosStatusBar() {
  return (
    <div className="mb-ios-statusbar">
      <span>9:41</span>
      <span className="mb-ios-icons">
        <Signal size={11} />
        <Wifi size={11} />
        <BatteryFull size={13} />
      </span>
    </div>
  );
}

function ScreenSimulator({ total = 3850000, salary = 475000, years = 5 }) {
  return (
    <div style={{ padding: '6px 16px 16px', display: 'flex', flexDirection: 'column', flex: 1, color: '#fff' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: 13 }}>
        <span>Simulation STC</span>
        <span style={{ opacity: 0.6 }}>✕</span>
      </div>
      <div style={{ marginTop: 10, background: 'rgba(255,255,255,0.08)', borderRadius: 8, padding: '6px 10px', fontSize: 10, opacity: 0.85 }}>
        Ancienneté : <strong>{years} ans</strong>
      </div>
      <div style={{ textAlign: 'center', margin: '22px 0 6px', fontSize: 28, fontWeight: 700, letterSpacing: '-0.03em' }}>
        {Math.round(total / 1000).toLocaleString('fr-FR')}
        <span style={{ fontSize: 14 }}> k</span>
      </div>
      <div style={{ textAlign: 'center', fontSize: 10, opacity: 0.6 }}>FCFA bruts estimés</div>
      <div style={{ marginTop: 14, background: 'rgba(255,255,255,0.08)', borderRadius: 10, padding: '8px 10px', display: 'flex', justifyContent: 'space-between', fontSize: 10 }}>
        <span>
          <strong>Salaire</strong>
          <br />
          <span style={{ opacity: 0.6 }}>{salary.toLocaleString('fr-FR')} FCFA</span>
        </span>
        <span style={{ alignSelf: 'center', background: 'rgba(255,255,255,0.15)', padding: '3px 8px', borderRadius: 99 }}>
          Modifier
        </span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 6, marginTop: 14, textAlign: 'center', fontSize: 13, fontWeight: 600 }}>
        {['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', '‹'].map((k) => (
          <span key={k} style={{ padding: '3px 0', borderRadius: 4, background: 'rgba(255,255,255,0.06)' }}>
            {k}
          </span>
        ))}
      </div>
    </div>
  );
}

function ScreenNews({ items }) {
  const newsItems = items || [
    { id: 1, category: 'LÉGISLATION', title: 'Revalorisation du SMIG à 75 000 FCFA', date: 'Oct 2026', tagClass: 'legal' },
    { id: 2, category: 'ÉCONOMIE & SOCIAL', title: 'Modernisation des cotisations e-CNPS', date: 'Sept 2026', tagClass: 'social' }
  ];

  return (
    <div style={{ padding: '6px 14px 14px', display: 'flex', flexDirection: 'column', gap: 10, color: '#111' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 800, fontSize: 13 }}>
        <span style={{ width: 20, height: 20, borderRadius: 99, background: '#111', color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 9 }}>
          S
        </span>
        socialeg
        <span style={{ marginLeft: 'auto', fontSize: 11, opacity: 0.6 }}>🔔</span>
      </div>
      <div style={{ fontSize: 11, fontWeight: 700 }}>Vos actualités ›</div>
      {newsItems.map((n) => (
        <div key={n.id} style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 8,
              flexShrink: 0,
              background: n.tagClass === 'social' ? '#d1fae5' : '#dbeafe',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <Newspaper size={15} color="#334155" />
          </div>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 8, color: '#64748b', fontWeight: 600 }}>{n.category}</div>
            <div
              style={{
                fontSize: 9.5,
                fontWeight: 700,
                lineHeight: 1.25,
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden'
              }}
            >
              {n.title}
            </div>
            <div style={{ fontSize: 7.5, color: '#94a3b8', marginTop: 2 }}>{n.date}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

function ScreenReader({ doc }) {
  return (
    <div style={{ padding: '6px 14px 14px', display: 'flex', flexDirection: 'column', flex: 1, color: '#1e293b' }}>
      <div style={{ alignSelf: 'center', fontSize: 8.5, background: 'rgba(49,46,129,0.08)', padding: '2px 8px', borderRadius: 99, color: '#4338ca', fontWeight: 600 }}>
        LOI N° 2015-532
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 10, margin: '8px 0', opacity: 0.5 }}>
        <BookOpen size={12} />
        <Scale size={12} />
        <FileText size={12} />
      </div>
      <div style={{ fontSize: 10, fontWeight: 700, marginTop: 8 }}>
        Article 18.1 &mdash; Rupture du contrat de travail
      </div>
      <div
        style={{
          fontSize: 8.5,
          lineHeight: 1.45,
          marginTop: 6,
          color: '#475569',
          display: '-webkit-box',
          WebkitLineClamp: 6,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden'
        }}
      >
        Le contrat de travail à durée indéterminée peut toujours cesser par la volonté de l'une des parties. Cette résiliation est subordonnée à un préavis notifié par écrit avec indication du motif légitime...
      </div>
      <div style={{ marginTop: 'auto', textAlign: 'center', fontSize: 8, opacity: 0.5 }}>
        428 articles &bull; Consolidé 2026
      </div>
    </div>
  );
}

function ScreenTemplate({ tool }) {
  return (
    <div style={{ padding: '6px 14px 14px', display: 'flex', flexDirection: 'column', flex: 1, color: '#111' }}>
      <div style={{ alignSelf: 'flex-end', opacity: 0.5, fontSize: 11 }}>✕</div>
      <div
        style={{
          margin: '16px auto 12px',
          width: 72,
          height: 90,
          borderRadius: 10,
          background: 'linear-gradient(160deg,#fef3c7,#fde68a)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 8px 16px rgba(0,0,0,0.15)'
        }}
      >
        <FileText size={28} color="#92400e" />
      </div>
      <div style={{ textAlign: 'center', fontSize: 10.5, fontWeight: 700, lineHeight: 1.3 }}>
        Lettre de notification de licenciement avec préavis
      </div>
      <div style={{ textAlign: 'center', fontSize: 8, opacity: 0.6, marginTop: 4 }}>
        DOCX &bull; 1 450 téléchargements
      </div>
      <div style={{ marginTop: 'auto', background: '#111', color: '#fff', borderRadius: 99, textAlign: 'center', padding: '6px 10px', fontSize: 9.5, fontWeight: 700 }}>
        Télécharger le modèle
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------
   Grille Vitrines Interactives & Écrans Modèles (Capture 1)
   ------------------------------------------------------------------------- */
export function MobbinShowcaseGrid({ cards = showcaseCards, onOpenCard }) {
  return (
    <section className="mb-showcase-section" aria-label="Vitrines interactives">
      {/* En-tête de section (Capture 1) */}
      <div className="mb-section-header">
        <div>
          <h2 className="mb-section-title">
            Vitrines interactives &amp; écrans modèles
          </h2>
          <p className="mb-section-subtitle">
            Simulateurs, textes officiels consolidés et actualités avec rendu fidèle iOS.
          </p>
        </div>
        <button
          className="mb-section-link"
          onClick={() => onOpenCard && onOpenCard({ tab: 'resources' })}
        >
          <span>Voir tout le catalogue</span>
          <ArrowRight size={14} />
        </button>
      </div>

      {/* Grille de téléphones miniatures */}
      <div className="mb-showcase-grid">
        {cards.map((c) => (
          <div
            key={c.id}
            className="mb-phone-card"
            onClick={() => onOpenCard && onOpenCard(c.action)}
            role="button"
            tabIndex={0}
          >
            {/* Barre d'outils supérieure de la carte Mobbin */}
            <div className="mb-phone-card-topbar">
              <span className="mb-phone-lock-btn">
                <Lock size={12} />
              </span>
              <span className="mb-phone-rating">
                {c.rating || '4.9'}
              </span>
            </div>

            {/* Écran smartphone miniature avec notch et bordures arrondies */}
            <div className={`mb-screen-preview mb-screen-theme-${c.screen}`}>
              <IosStatusBar />
              {c.screen === 'simulator' && <ScreenSimulator {...c.data} />}
              {c.screen === 'news' && <ScreenNews {...c.data} />}
              {c.screen === 'reader' && <ScreenReader {...c.data} />}
              {c.screen === 'template' && <ScreenTemplate {...c.data} />}
            </div>

            {/* Légende inférieure de la carte */}
            <div className="mb-phone-card-info">
              <h3 className="mb-phone-card-title">{c.title}</h3>
              <span className="mb-phone-card-category">{c.category}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
