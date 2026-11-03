import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Sparkles,
  Scale,
  BookOpen,
  ShieldCheck,
  FileText,
  Calculator,
  ChevronRight,
  CheckCircle2
} from 'lucide-react';
import MobbinNavbar from '../mobbin/MobbinNavbar';
import { MobbinHeroIndex, MobbinFilterBar, MobbinShowcaseGrid } from '../mobbin/MobbinExplore';
import { MobbinSpotlight, MobbinProModal } from '../mobbin/MobbinOverlays';
import { MobbinCustomerStories } from '../mobbin/MobbinCustomerStories';
import ShortcutsModal from '../mobbin/ShortcutsModal';
import { showcaseCards } from '../mobbin/mobbinData';

export default function LandingPage() {
  const navigate = useNavigate();

  // Thème clair par défaut (style Mobbin épuré)
  const [themeMode, setThemeMode] = useState(() => {
    return localStorage.getItem('mb-theme-mode') || 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    const isDark = themeMode === 'dark';
    if (isDark) {
      root.classList.add('mb-dark');
      root.setAttribute('data-theme', 'dark');
    } else {
      root.classList.remove('mb-dark');
      root.setAttribute('data-theme', 'light');
    }
    localStorage.setItem('mb-theme-mode', themeMode);
  }, [themeMode]);

  // États des modales et filtres
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isProOpen, setIsProOpen] = useState(false);
  const [isShortcutsOpen, setIsShortcutsOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [exploreDomain, setExploreDomain] = useState('travail');
  const [exploreCategory, setExploreCategory] = useState('all');

  // Raccourcis clavier globaux (⌘K, ?, Échap)
  useEffect(() => {
    const handleKeyDown = (e) => {
      const isInput =
        ['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName) ||
        document.activeElement?.isContentEditable;

      // ⌘K ou Ctrl+K : Recherche universelle
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
        return;
      }

      // ? pour ouvrir l'aide raccourcis (inhibition stricte lors de la saisie dans un champ)
      if (e.key === '?' && !isInput) {
        e.preventDefault();
        setIsShortcutsOpen((prev) => !prev);
        return;
      }

      // Échap : Fermeture universelle
      if (e.key === 'Escape') {
        setIsSearchOpen(false);
        setIsProOpen(false);
        setIsShortcutsOpen(false);
        setIsMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavigate = (action) => {
    if (action.tab === 'news') {
      setExploreCategory('news');
      const el = document.querySelector('.mb-showcase-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (action.tab === 'resources') {
      setExploreCategory('resources');
      const el = document.querySelector('.mb-showcase-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (action.tab === 'testimonials' || action.slug) {
      const el = document.querySelector('.mb-customer-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (action.tab === 'pricing') {
      setIsProOpen(true);
    } else if (action.tab === 'mcp') {
      const el = document.querySelector('.mb-mcp-banner');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      setIsSearchOpen(true);
    }
  };

  return (
    <div className={`mb-app-shell ${themeMode === 'dark' ? 'mb-dark' : ''}`}>
      {/* 1. BARRE DE NAVIGATION SUPÉRIEURE (MOBBIN HEADER) */}
      <MobbinNavbar
        activeTab="explore"
        onNavigate={handleNavigate}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenPro={() => setIsProOpen(true)}
        onOpenShortcuts={() => setIsShortcutsOpen(true)}
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
        themeMode={themeMode}
        setThemeMode={setThemeMode}
        userName="Invité"
        userEmail="contact@socialeg.ci"
        isAuthenticated={false}
      />

      <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* 2. ZONE HERO ÉDITORIALE D'INTRODUCTION (SECTION B) */}
        <section className="mb-hero-editorial" aria-label="Introduction Socialeg">
          <div className="mb-hero-editorial-badge">
            <Sparkles size={13} style={{ color: 'var(--mb-accent-blue)' }} />
            <span>Plateforme Juridique &amp; RH de Référence en Côte d&rsquo;Ivoire</span>
          </div>

          <h1 className="mb-hero-editorial-title">
            Le droit social ivoirien, clarifié et accessible.
          </h1>

          <p className="mb-hero-editorial-subtitle">
            Explorez les textes juridiques consolidés, sécurisez vos calculs d&rsquo;indemnités de licenciement et suivez les réformes sociales en temps réel.
          </p>

          {/* Chips d'indicateurs certifiés */}
          <div className="mb-hero-editorial-chips">
            <div className="mb-hero-chip">
              <CheckCircle2 size={13} style={{ color: '#16a34a' }} />
              <span>Code du Travail 2015 (Loi 2015-532)</span>
            </div>
            <div className="mb-hero-chip">
              <CheckCircle2 size={13} style={{ color: '#16a34a' }} />
              <span>Décrets 96-200 &amp; 96-201</span>
            </div>
            <div className="mb-hero-chip">
              <CheckCircle2 size={13} style={{ color: '#16a34a' }} />
              <span>Convention CCIB</span>
            </div>
            <div className="mb-hero-chip">
              <CheckCircle2 size={13} style={{ color: '#16a34a' }} />
              <span>SMIG officiel à 75 000 FCFA</span>
            </div>
          </div>
        </section>

        {/* 3. MÉGA-INDEX INTERACTIF EN 4 COLONNES AVEC SURVOL FLOTTANT (SECTION C) */}
        <MobbinHeroIndex onNavigate={handleNavigate} />

        {/* 4. BARRE DE FILTRES HORIZONTALE (SECTION D) & BANNIÈRE FLASH (SECTION E) */}
        <MobbinFilterBar
          domain={exploreDomain}
          setDomain={setExploreDomain}
          activeTab={exploreCategory}
          onTabChange={setExploreCategory}
          onOpenFilter={() => setIsSearchOpen(true)}
          flashNews={{
            title: 'Revalorisation du SMIG à 75 000 FCFA & révision de la grille conventionnelle',
            actionTab: 'news'
          }}
          showFlash={true}
        />

        {/* 5. GRILLE DE CONTENUS : VITRINES INTERACTIVES & ÉCRANS MODÈLES (SECTION F) */}
        <MobbinShowcaseGrid
          cards={showcaseCards}
          onOpenCard={(action) => {
            setIsSearchOpen(true);
          }}
        />

        {/* 6. TÉMOIGNAGES & CAS D'USAGE TYPES EN CÔTE D'IVOIRE (SECTION G) */}
        <MobbinCustomerStories
          onOpenStory={(story) => {
            if (story.slug === 'mcp') {
              setIsSearchOpen(true);
            } else {
              setIsProOpen(true);
            }
          }}
        />

        {/* 7. BANNIÈRE D'APPEL À L'ACTION FINALE */}
        <section
          style={{
            background: 'var(--mb-bg-primary)',
            borderTop: '1px solid var(--mb-border)',
            padding: '80px 24px',
            textAlign: 'center'
          }}
        >
          <div style={{ maxWidth: '640px', margin: '0 auto' }}>
            <h2
              style={{
                fontSize: '32px',
                fontWeight: 800,
                letterSpacing: '-0.03em',
                color: 'var(--mb-text-primary)',
                margin: '0 0 12px 0'
              }}
            >
              Prenez une longueur d&rsquo;avance sur le droit social.
            </h2>
            <p
              style={{
                fontSize: '16px',
                color: 'var(--mb-text-secondary)',
                lineHeight: 1.6,
                margin: '0 0 32px 0'
              }}
            >
              Rejoignez des centaines de professionnels RH et juristes dès aujourd&rsquo;hui en Côte d&rsquo;Ivoire.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '16px' }}>
              <button
                className="mb-detail-primary-btn"
                onClick={() => setIsProOpen(true)}
                style={{
                  height: '48px',
                  padding: '0 32px',
                  borderRadius: '9999px',
                  fontSize: '15px',
                  fontWeight: 700,
                  background: '#111111',
                  color: '#ffffff',
                  border: 'none',
                  cursor: 'pointer'
                }}
              >
                Créer un compte gratuit
              </button>
            </div>
          </div>
        </section>

        {/* 8. PIED DE PAGE MINIMALISTE */}
        <footer
          style={{
            padding: '32px 40px',
            maxWidth: '1680px',
            width: '100%',
            margin: '0 auto',
            boxSizing: 'border-box',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '16px',
            fontSize: '13px',
            color: 'var(--mb-text-secondary)',
            borderTop: '1px solid var(--mb-border)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontWeight: 800, color: 'var(--mb-text-primary)' }}>Socialeg</span>
            <span>&copy; 2026 Socialeg LegalTech Côte d&rsquo;Ivoire. Tous droits réservés.</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            <button
              onClick={() => setIsShortcutsOpen(true)}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--mb-text-secondary)',
                cursor: 'pointer',
                fontSize: '13px'
              }}
            >
              Raccourcis (?)
            </button>
            <button
              onClick={() => setIsProOpen(true)}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--mb-text-secondary)',
                cursor: 'pointer',
                fontSize: '13px'
              }}
            >
              Tarifs PRO
            </button>
            <button
              onClick={() => setIsSearchOpen(true)}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--mb-text-secondary)',
                cursor: 'pointer',
                fontSize: '13px'
              }}
            >
              Rechercher (⌘K)
            </button>
          </div>
        </footer>
      </main>

      {/* OVERLAYS MOBBIN : SPOTLIGHT, MODALE PRO ET RACCOURCIS */}
      {isSearchOpen && (
        <MobbinSpotlight
          onClose={() => setIsSearchOpen(false)}
          onNavigate={handleNavigate}
          onKeyword={(kw) => {
            setIsSearchOpen(false);
          }}
        />
      )}

      {isProOpen && <MobbinProModal onClose={() => setIsProOpen(false)} />}

      {isShortcutsOpen && (
        <ShortcutsModal onClose={() => setIsShortcutsOpen(false)} />
      )}
    </div>
  );
}
