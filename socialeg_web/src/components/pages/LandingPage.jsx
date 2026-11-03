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
import { useAuthStore } from '../../store/useAuthStore';

export default function LandingPage() {
  const navigate = useNavigate();
  const { user, isAuthenticated, logout, initializeAuth } = useAuthStore();

  useEffect(() => {
    initializeAuth();
  }, [initializeAuth]);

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
    if (action.tab === 'login') {
      navigate('/login');
      return;
    }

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
        onLogout={logout}
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
        themeMode={themeMode}
        setThemeMode={setThemeMode}
        userName={
          isAuthenticated && user
            ? user.firstName
              ? `${user.firstName} ${user.lastName || ''}`.trim()
              : user.name || user.email
            : 'Invité'
        }
        userEmail={isAuthenticated && user ? user.email : 'contact@socialeg.ci'}
        isAuthenticated={isAuthenticated}
      />

      <main className="mb-main-content">
        <div className="mb-content-container">
          {/* MÉGA-INDEX INTERACTIF EN 4 COLONNES (DIRECTEMENT SOUS LA NAVBAR) */}
          <MobbinHeroIndex onNavigate={handleNavigate} />

          {/* ZONE FILTRABLE : BARRE DE FILTRES + BANNIÈRE PRO + GRILLE DE CARTES SECTION 2 */}
          <div id="filterable-content-area" className="mb-filterable-area">
            <MobbinFilterBar
              domain={exploreDomain}
              setDomain={setExploreDomain}
              activeTab={exploreCategory}
              onTabChange={setExploreCategory}
              onOpenFilter={() => setIsSearchOpen(true)}
              onOpenPro={() => setIsProOpen(true)}
              flashNews={{
                title: 'Revalorisation du SMIG à 75 000 FCFA & révision de la grille conventionnelle',
                actionTab: 'news'
              }}
              showFlash={true}
            />

            {/* 5. GRILLE DE CONTENUS : VITRINES INTERACTIVES AU STANDARD SECTION 3 */}
            <MobbinShowcaseGrid
              cards={showcaseCards}
              onOpenCard={(action) => {
                if (action?.tab === 'news') {
                  setExploreCategory('news');
                } else if (action?.reader !== undefined) {
                  navigate('/hub');
                } else if (action?.sim !== undefined) {
                  navigate('/hub');
                } else {
                  setIsSearchOpen(true);
                }
              }}
            />
          </div>

          {/* 6. TÉMOIGNAGES & CAS D'USAGE TYPES EN CÔTE D'IVOIRE (SECTION 3) */}
          <MobbinCustomerStories
            onOpenStory={(story) => {
              if (story.slug === 'mcp') {
                setIsSearchOpen(true);
              } else {
                setIsProOpen(true);
              }
            }}
          />
        </div>

        {/* 7. BANNIÈRE D'APPEL À L'ACTION FINALE */}
        <section className="mb-cta-section">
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
        <footer className="mb-footer">
          <div className="mb-footer-container">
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
