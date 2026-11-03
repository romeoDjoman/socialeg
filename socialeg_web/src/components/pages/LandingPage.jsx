import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles, Scale, BookOpen, ShieldCheck, FileText, Calculator } from 'lucide-react';
import MobbinNavbar from '../mobbin/MobbinNavbar';
import { MobbinHeroIndex, MobbinFilterBar, MobbinShowcaseGrid } from '../mobbin/MobbinExplore';
import { MobbinSpotlight, MobbinProModal } from '../mobbin/MobbinOverlays';
import { MobbinCustomerStories } from '../mobbin/MobbinCustomerStories';
import ShortcutsModal from '../mobbin/ShortcutsModal';
import { showcaseCards } from '../mobbin/mobbinData';

export default function LandingPage() {
  const navigate = useNavigate();

  // Thème clair par défaut (comme sur la capture 2)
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
  const [exploreSort, setExploreSort] = useState('popular');

  // Raccourcis clavier globaux (⌘K, ?, etc.)
  useEffect(() => {
    const handleKeyDown = (e) => {
      const isInput = ['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName) || document.activeElement?.isContentEditable;
      
      // ⌘K ou Ctrl+K
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
        return;
      }

      // ? pour ouvrir l'aide raccourcis (inhibition en saisie)
      if (e.key === '?' && !isInput) {
        e.preventDefault();
        setIsShortcutsOpen((prev) => !prev);
        return;
      }

      // Échap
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
      window.scrollTo({ top: 400, behavior: 'smooth' });
    } else if (action.tab === 'resources') {
      setExploreCategory('resources');
      window.scrollTo({ top: 400, behavior: 'smooth' });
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
      {/* 1. TOP NAVBAR (RÉFÉRENCE MOBBIN EXACTE — CAPTURE 1) */}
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

      {/* 2. ZONE HERO CENTRALE : MÉGA-INDEX 4 COLONNES AVEC APERÇU HOVER (CAPTURE 1) */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <MobbinHeroIndex onNavigate={handleNavigate} />

        {/* 3. BARRE DE FILTRES HORIZONTALE & FLASH INFO BANNER (CAPTURE 1) */}
        <MobbinFilterBar
          domain={exploreDomain}
          setDomain={setExploreDomain}
          activeTab={exploreCategory}
          onTabChange={setExploreCategory}
          onOpenFilter={() => setIsSearchOpen(true)}
          flashNews={{
            title: "Revalorisation du SMIG à 75 000 FCFA & révision de la grille conventionnelle",
            actionTab: "news"
          }}
          showFlash={true}
        />

        {/* 4. GRILLE VITRINE AVEC RENDU FIDÈLE SMARTPHONES iOS (CAPTURE 1) */}
        <MobbinShowcaseGrid
          cards={showcaseCards}
          onOpenCard={(action) => {
            setIsSearchOpen(true);
          }}
        />

        {/* 5. TÉMOIGNAGES & PREUVE SOCIALE EN CÔTE D'IVOIRE (CAPTURE 2) */}
        <MobbinCustomerStories
          onOpenStory={(story) => {
            if (story.slug === 'mcp') {
              setIsSearchOpen(true);
            } else {
              setIsProOpen(true);
            }
          }}
        />

        {/* 6. BANNIÈRE FINALE CALL-TO-ACTION */}
        <section style={{
          background: 'var(--mb-bg-primary)',
          borderTop: '1px solid var(--mb-border)',
          padding: '80px 24px',
          textAlign: 'center'
        }}>
          <div style={{ maxWidth: '640px', margin: '0 auto' }}>
            <h2 style={{
              fontSize: '32px',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              color: 'var(--mb-text-primary)',
              margin: '0 0 12px 0'
            }}>
              Prenez une longueur d&rsquo;avance sur le droit social.
            </h2>
            <p style={{
              fontSize: '16px',
              color: 'var(--mb-text-secondary)',
              lineHeight: 1.6,
              margin: '0 0 32px 0'
            }}>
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
                  color: '#ffffff'
                }}
              >
                Créer un compte gratuit
              </button>
            </div>
          </div>
        </section>

        {/* 7. PIED DE PAGE MINIMALISTE */}
        <footer style={{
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
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontWeight: 800, color: 'var(--mb-text-primary)' }}>Socialeg</span>
            <span>&copy; 2026 Socialeg LegalTech Côte d'Ivoire. Tous droits réservés.</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            <button
              onClick={() => setIsShortcutsOpen(true)}
              style={{ background: 'none', border: 'none', color: 'var(--mb-text-secondary)', cursor: 'pointer', fontSize: '13px' }}
            >
              Raccourcis (?)
            </button>
            <button
              onClick={() => setIsProOpen(true)}
              style={{ background: 'none', border: 'none', color: 'var(--mb-text-secondary)', cursor: 'pointer', fontSize: '13px' }}
            >
              Tarifs PRO
            </button>
            <button
              onClick={() => setIsSearchOpen(true)}
              style={{ background: 'none', border: 'none', color: 'var(--mb-text-secondary)', cursor: 'pointer', fontSize: '13px' }}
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

      {isProOpen && (
        <MobbinProModal onClose={() => setIsProOpen(false)} />
      )}

      {isShortcutsOpen && (
        <ShortcutsModal onClose={() => setIsShortcutsOpen(false)} />
      )}
    </div>
  );
}
