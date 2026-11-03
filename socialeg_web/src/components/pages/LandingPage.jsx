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
  CheckCircle2,
  Bot
} from 'lucide-react';
import MobbinNavbar from '../mobbin/MobbinNavbar';
import { MobbinHeroIndex, MobbinFilterBar, MobbinShowcaseGrid } from '../mobbin/MobbinExplore';
import { MobbinSpotlight, MobbinProModal } from '../mobbin/MobbinOverlays';
import { MobbinCustomerStories } from '../mobbin/MobbinCustomerStories';
import ShortcutsModal from '../mobbin/ShortcutsModal';
import FooterReveal from '../mobbin/FooterReveal';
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
              setIsProOpen(true);
            }}
          />
        </div>

        {/* 7. BANNIÈRE MCP AI (FIDÈLE À MOBBIN_APP) */}
        <section className="mb-mcp-section">
          <div className="mb-mcp-container">
            <Bot size={44} className="mb-mcp-bot-icon" />
            <h2 className="mb-mcp-title">
              Donnez à vos agents IA accès au droit ivoirien avec Mobbin MCP.
            </h2>
            <p className="mb-mcp-desc">
              Avec le serveur MCP Socialeg &amp; Mobbin, Cursor, Claude et vos agents de codage peuvent sourcer et vérifier les articles de lois en temps réel sans hallucination.
            </p>
            <div className="mb-mcp-actions">
              <button
                className="mb-mcp-btn"
                onClick={() => setIsSearchOpen(true)}
              >
                Démarrer avec le serveur MCP
              </button>
            </div>
          </div>
        </section>

        {/* 8. BANNIÈRE D'APPEL À L'ACTION FINALE (CTA BOX) */}
        <section className="mb-cta-section">
          <div className="mb-cta-container">
            <h2 className="mb-cta-title">
              Prenez une longueur d&rsquo;avance sur le droit social.
            </h2>
            <p className="mb-cta-desc">
              Rejoignez des centaines de professionnels RH et juristes dès aujourd&rsquo;hui en Côte d&rsquo;Ivoire.
            </p>
            <div className="mb-cta-actions">
              <button
                className="mb-cta-btn"
                onClick={() => setIsProOpen(true)}
              >
                Créer un compte gratuit
              </button>
            </div>
          </div>
        </section>

        {/* 9. PIED DE PAGE EN 5 COLONNES (FOOTER REVEAL DE MOBBIN_APP) */}
        <FooterReveal
          onNavigate={handleNavigate}
          onOpenShortcuts={() => setIsShortcutsOpen(true)}
          onOpenPro={() => setIsProOpen(true)}
          onOpenSearch={() => setIsSearchOpen(true)}
        />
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
