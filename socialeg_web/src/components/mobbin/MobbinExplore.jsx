import React, { useState, useRef, useEffect } from 'react';
import {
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
  CheckCircle2,
  ChevronRight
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
   Méga-index 4 colonnes (Inspiré de Mobbin DiscoverPageHero)
   - Pas de cadre ni de fond de boîte
   - Titres de colonnes discrets avec flèche au survol
   - Liens en grande typographie grasse (22px bold)
   - Dimming fluide des frères non-survolés
   - Adaptation responsive : 4 cols desktop, 2x2 tablette, sélecteur d'onglets mobile
   ------------------------------------------------------------------------- */
export function MobbinHeroIndex({ onNavigate }) {
  const [hovered, setHovered] = useState(null);
  const [mobileTab, setMobileTab] = useState(heroColumns[0].id);
  const containerRef = useRef(null);

  // Fermeture de la prévisualisation au clic extérieur ou Échap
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
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handleClickOutside);
    };
  }, [hovered]);

  const handleItemClick = (e, item, key) => {
    const isTouch = typeof window !== 'undefined' && (
      window.innerWidth <= 768 ||
      (window.matchMedia && window.matchMedia('(pointer: coarse)').matches)
    );

    if (isTouch) {
      if (hovered === key) {
        onNavigate(item.action);
      } else {
        e.preventDefault();
        e.stopPropagation();
        setHovered(key);
      }
    } else {
      onNavigate(item.action);
    }
  };

  return (
    <section className="mb-hero-section" ref={containerRef} aria-label="Index Socialeg">
      {/* Top Announcement Pill & Shortcut Hint (Fidèle à mobbin_app) */}
      <div className="mb-hero-pill-row">
        <div className="mb-hero-pill-badge">
          <Sparkles size={14} className="mb-hero-sparkle-icon" />
          <span>Index interactif Socialeg &bull; Survolez les rubriques pour prévisualiser les écrans</span>
        </div>
        <span className="mb-hero-pill-shortcut">
          Appuyez sur <kbd>⌘K</kbd> pour chercher
        </span>
      </div>

      {/* Version Mobile : Sélecteur de catégorie en pills défilantes */}
      <div className="mb-hero-mobile-tabs" role="tablist" aria-label="Catégories de l'index">
        {heroColumns.map((col) => (
          <button
            key={col.id}
            role="tab"
            aria-selected={mobileTab === col.id}
            className={`mb-hero-mobile-tab-btn ${mobileTab === col.id ? 'is-active' : ''}`}
            onClick={() => setMobileTab(col.id)}
          >
            {col.label}
          </button>
        ))}
      </div>

      {/* Grille Desktop & Tablette (4 cols sur >=1024px, 2 cols sur 640-1023px) */}
      <div className="mb-hero-grid">
        {heroColumns.map((col) => {
          const isMobileActive = mobileTab === col.id;
          return (
            <div
              className={`mb-hero-col ${isMobileActive ? 'is-mobile-visible' : ''}`}
              key={col.id}
            >
              {/* En-tête de colonne avec micro-flèche au survol */}
              <button
                className="mb-hero-col-btn group"
                onClick={() => col.items[0] && onNavigate(col.items[0].action)}
                aria-label={`Explorer la section ${col.label}`}
              >
                <span className="mb-hero-col-label">{col.label}</span>
                <ArrowRight size={14} className="mb-hero-col-arrow" />
              </button>

              {/* Liste d'éléments en grande typographie Mobbin */}
              <ul className="mb-hero-items-list">
                {col.items.map((item) => {
                  const key = `${col.id}-${item.label}`;
                  const isHovered = hovered === key;
                  return (
                    <li key={key} className="mb-hero-item-wrapper">
                      <a
                        className={`mb-hero-item ${isHovered ? 'is-active' : ''}`}
                        onMouseEnter={() => setHovered(key)}
                        onMouseLeave={() => {
                          const isTouch = typeof window !== 'undefined' && window.innerWidth <= 768;
                          if (!isTouch) setHovered(null);
                        }}
                        onClick={(e) => handleItemClick(e, item, key)}
                        role="link"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') onNavigate(item.action);
                          if (e.key === ' ' || e.key === 'Spacebar') {
                            e.preventDefault();
                            setHovered((h) => (h === key ? null : key));
                          }
                        }}
                      >
                        {item.label}
                      </a>
                      {isHovered && <HoverPreview type={col.preview} label={item.label} />}
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------
   Barre de filtres horizontale & Bannière PRO (Capture 1 & 2)
   - Segmenté gauche (Travail / Prévoyance)
   - Onglets centraux avec soulignement actif (border-bottom 2px)
   - Bouton Filtrer à droite
   - Bannière PRO pleine largeur sous la barre de filtre
   ------------------------------------------------------------------------- */
export function MobbinFilterBar({
  activeTab = 'all',
  onTabChange,
  domain = 'travail',
  setDomain,
  onOpenFilter,
  onOpenPro,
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

  return (
    <div className="mb-filterbar-container">
      <div className="mb-filterbar">
        <div className="mb-filterbar-left">
          {/* Segmented Pill : Travail / Prévoyance */}
          <div className="mb-segmented-pill" role="tablist" aria-label="Domaine juridique">
            {[
              { id: 'travail', label: 'Travail' },
              { id: 'prevoyance', label: 'Prévoyance' }
            ].map((d) => (
              <button
                key={d.id}
                role="tab"
                aria-selected={domain === d.id}
                className={`mb-segmented-btn ${domain === d.id ? 'is-active' : ''}`}
                onClick={() => setDomain && setDomain(d.id)}
              >
                {d.label}
              </button>
            ))}
          </div>

          <div className="mb-filterbar-divider" />

          {/* Navigation par onglets avec soulignement noir actif */}
          <nav className="mb-tabs-list" role="tablist" aria-label="Catégories principales">
            {navTabs.map((t) => (
              <button
                key={t.id}
                role="tab"
                aria-selected={activeTab === t.id}
                className={`mb-tab-btn ${activeTab === t.id ? 'is-active' : ''}`}
                onClick={() => onTabChange && onTabChange(t.id)}
              >
                <span>{t.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Bouton Filtrer à droite */}
        <button
          className="mb-filter-action-btn"
          onClick={onOpenFilter}
          aria-label="Ouvrir les filtres avancés"
        >
          <SlidersHorizontal size={15} />
          <span>Filtrer</span>
        </button>
      </div>

      {/* Bannière FLASH INFO (Identique à mobbin_app) */}
      {showFlash && (
        <aside className="mb-pro-banner mb-flash-banner" aria-label="Flash info juridique">
          <span className="mb-flash-badge-inline">
            <Zap size={11} fill="currentColor" color="currentColor" />
            <span>FLASH INFO</span>
          </span>
          <span className="mb-flash-banner-text">
            {flashNews?.title || "Revalorisation du SMIG à 75 000 FCFA & révision de la grille conventionnelle"} &mdash;{' '}
            <button
              className="mb-pro-banner-link"
              onClick={() => onTabChange && onTabChange(flashNews?.actionTab || 'news')}
            >
              Consulter l&rsquo;information
            </button>
          </span>
        </aside>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------
   Helper icône de carte
   ------------------------------------------------------------------------- */
function getCardIcon(type) {
  switch (type) {
    case 'news':
      return Newspaper;
    case 'reader':
      return BookOpen;
    case 'simulator':
      return Calculator;
    case 'template':
      return FileText;
    case 'domains':
      return Scale;
    case 'search':
      return Sparkles;
    default:
      return Layers;
  }
}

/* -------------------------------------------------------------------------
   Section 2 : Grille des Fonctionnalités (STANDARD SECTION 3)
   - Aucune carte imbriquée à l'intérieur !
   - Même structure et design que .mb-customer-card
   - Badge de catégorie, titre fort, description, points clés et pied avec CTA
   ------------------------------------------------------------------------- */
export function MobbinShowcaseGrid({ cards = showcaseCards, onOpenCard }) {
  return (
    <section className="mb-showcase-section" aria-label="Fonctionnalités et instruments métier">
      {/* En-tête de section fidèle à mobbin_app */}
      <div className="mb-showcase-header">
        <div>
          <h2 className="mb-section-title">
            Vitrines interactives &amp; écrans modèles
          </h2>
          <p className="mb-section-subtitle">
            Simulateurs, textes officiels consolidés et actualités avec rendu fidèle iOS.
          </p>
        </div>
        <button
          onClick={() => onOpenCard && onOpenCard({ tab: 'all' })}
          className="mb-showcase-catalogue-link"
        >
          <span>Voir tout le catalogue</span>
          <ArrowRight size={16} />
        </button>
      </div>

      {/* Grille des 6 cartes au standard Section 3 */}
      <div className="mb-showcase-grid">
        {cards.map((c) => {
          const Icon = getCardIcon(c.iconType);
          return (
            <div
              key={c.id}
              className="mb-customer-card mb-showcase-card"
              onClick={() => onOpenCard && onOpenCard(c.action)}
              role="article"
              tabIndex={0}
            >
              <div className="mb-customer-card-body">
                {/* Ligne d'en-tête : Badge à gauche, icône à droite */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                  <span className="mb-customer-badge">{c.badge}</span>
                  <Icon size={18} style={{ color: 'var(--mb-text-tertiary)' }} />
                </div>

                {/* Titre principal */}
                <h3 className="mb-customer-card-title">{c.title}</h3>

                {/* Description éditoriale claire */}
                <p className="mb-customer-card-quote">&ldquo;{c.quote}&rdquo;</p>

                {/* Points forts certifiés (sans carte imbriquée) */}
                {c.highlights && c.highlights.length > 0 && (
                  <div className="mb-card-highlights">
                    {c.highlights.map((h, idx) => (
                      <div key={idx} className="mb-card-highlight-item">
                        <CheckCircle2 size={13} className="text-blue-600 shrink-0" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Pied de carte avec référence et bouton d'action */}
              <div className="mb-customer-card-footer">
                <div>
                  <div className="mb-customer-author">{c.author}</div>
                  <div className="mb-customer-role">{c.role}</div>
                </div>
                <div className="mb-feature-cta-row">
                  <span className="mb-feature-cta-text">{c.ctaText}</span>
                  <ArrowRight size={13} className="mb-feature-cta-arrow" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
