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
  ExternalLink,
  ChevronRight,
  Zap,
  Lock,
  Download
} from 'lucide-react';
import MobbinNavbar from '../mobbin/MobbinNavbar';
import { MobbinHeroIndex, MobbinFilterBar, MobbinShowcaseGrid } from '../mobbin/MobbinExplore';
import { MobbinSpotlight, MobbinProModal } from '../mobbin/MobbinOverlays';
import ShortcutsModal from '../mobbin/ShortcutsModal';
import { showcaseCards } from '../mobbin/mobbinData';

export default function LandingPage() {
  const navigate = useNavigate();

  // Thème (Clair / Sombre / Système)
  const [themeMode, setThemeMode] = useState(() => {
    return localStorage.getItem('mb-theme-mode') || 'system';
  });

  useEffect(() => {
    const root = document.documentElement;
    const isDark = themeMode === 'dark' || (themeMode === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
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
  const [pausedIds, setPausedIds] = useState([]);

  // Raccourcis clavier globaux (⌘K, ?, etc.)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
      if (e.key === '?' && !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) {
        e.preventDefault();
        setIsShortcutsOpen((prev) => !prev);
      }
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
    if (action.tab) {
      navigate(`/app?tab=${action.tab}`);
    } else if (action.sim) {
      navigate('/app?tab=sim-licenciement');
    } else if (typeof action.reader === 'number') {
      navigate(`/app?tab=resources&doc=${action.reader}`);
    } else {
      navigate('/app');
    }
  };

  const togglePause = (id) => {
    setPausedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className={`mb-app-shell ${themeMode === 'dark' ? 'mb-dark' : ''}`}>
      {/* 1. NAVBAR SUPÉRIEURE MOBBIN */}
      <MobbinNavbar
        activeTab="hub"
        onNavigate={handleNavigate}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenPro={() => setIsProOpen(true)}
        onOpenShortcuts={() => setIsShortcutsOpen(true)}
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
        themeMode={themeMode}
        setThemeMode={setThemeMode}
        userName="Invité"
        userEmail="demo@socialeg.com"
        isAuthenticated={false}
      />

      {/* 2. HERO MEGA-INDEX 4 COLONNES AVEC APERÇU FLOTTANT */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <MobbinHeroIndex onNavigate={handleNavigate} />

        {/* 3. BARRE DE FILTRES ET BANDEAU FLASH INFO */}
        <MobbinFilterBar
          domain={exploreDomain}
          setDomain={setExploreDomain}
          category={exploreCategory}
          setCategory={setExploreCategory}
          sort={exploreSort}
          setSort={setExploreSort}
          onOpenPro={() => setIsProOpen(true)}
          onFlashClick={() => navigate('/app?tab=news')}
        />

        {/* 4. GRILLE VITRINE AVEC SMARTPHONES INTERACTIFS */}
        <div style={{ maxWidth: '1440px', width: '100%', margin: '0 auto', padding: '0 24px 40px', boxSizing: 'border-box' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
            <div>
              <h2 style={{ fontSize: '18px', fontWeight: 800, margin: '0 0 4px', color: 'var(--mb-text-primary)' }}>
                Simulateurs & Interfaces Mobiles Actives
              </h2>
              <p style={{ fontSize: '13px', color: 'var(--mb-text-secondary)', margin: 0 }}>
                Testez en direct les flux juridiques ivoiriens : clavier STC, fil d'actualité et lecteur d'articles.
              </p>
            </div>

            <button 
              className="mb-detail-primary-btn"
              onClick={() => navigate('/app')}
              style={{ fontSize: '13px', padding: '8px 16px' }}
            >
              Ouvrir le Workspace
              <ArrowRight size={14} />
            </button>
          </div>

          <MobbinShowcaseGrid
            cards={showcaseCards}
            onOpenCard={handleNavigate}
            pausedIds={pausedIds}
            togglePause={togglePause}
          />
        </div>

        {/* 5. SECTION CURATÉE : REPRÉSENTATION DU DROIT SOCIAL IVOIRIEN */}
        <section style={{ 
          maxWidth: '1440px', 
          width: '100%', 
          margin: '0 auto', 
          padding: '20px 24px 60px', 
          boxSizing: 'border-box',
          borderTop: '1px solid var(--mb-border)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
            <div>
              <span style={{ 
                fontSize: '11px', 
                fontWeight: 800, 
                textTransform: 'uppercase', 
                letterSpacing: '0.06em', 
                color: 'var(--mb-accent-blue)',
                display: 'block',
                marginBottom: '4px'
              }}>
                Source Officielle Certifiée
              </span>
              <h2 style={{ fontSize: '20px', fontWeight: 800, margin: '0 0 6px', color: 'var(--mb-text-primary)' }}>
                Législation & Textes de Référence en Côte d'Ivoire
              </h2>
              <p style={{ fontSize: '13.5px', color: 'var(--mb-text-secondary)', margin: 0 }}>
                Code du Travail 2015, Décrets d'application, Prévoyance Sociale CNPS et Conventions Collectives.
              </p>
            </div>

            <button 
              className="mb-detail-secondary-btn"
              onClick={() => navigate('/app?tab=resources')}
              style={{ fontSize: '13px', padding: '8px 16px' }}
            >
              Tous les textes officiels
              <ChevronRight size={14} />
            </button>
          </div>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
            gap: '20px' 
          }}>
            {/* CARTE 1 : CODE DU TRAVAIL */}
            <div 
              className="mb-card"
              onClick={() => navigate('/app?tab=resources&doc=0')}
              style={{
                background: 'var(--mb-bg-elevated)',
                border: '1px solid var(--mb-border)',
                borderRadius: '16px',
                padding: '24px',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                boxShadow: 'var(--mb-shadow-xs)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                <span style={{ 
                  display: 'inline-flex', 
                  alignItems: 'center', 
                  gap: '6px', 
                  padding: '4px 10px', 
                  borderRadius: '9999px',
                  background: 'var(--mb-badge-gold-bg)',
                  color: 'var(--mb-badge-gold)',
                  fontSize: '11px',
                  fontWeight: 700
                }}>
                  <Scale size={13} />
                  LOI FONDAMENTALE
                </span>
                <span style={{ fontSize: '12px', color: 'var(--mb-text-tertiary)', fontWeight: 600 }}>428 Articles</span>
              </div>
              <h3 style={{ fontSize: '16px', fontWeight: 800, margin: '0 0 8px', color: 'var(--mb-text-primary)' }}>
                Code du Travail Ivoirien (Loi n° 2015-532)
              </h3>
              <p style={{ fontSize: '13px', color: 'var(--mb-text-secondary)', lineHeight: 1.5, margin: '0 0 16px' }}>
                Texte intégral consolidé régissant les relations individuelles et collectives du travail, les contrats, le licenciement et le salaire.
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12.5px', fontWeight: 600, color: 'var(--mb-accent-blue)' }}>
                Lire les articles
                <ArrowRight size={13} />
              </div>
            </div>

            {/* CARTE 2 : DÉCRETS INDEMNITÉS */}
            <div 
              className="mb-card"
              onClick={() => navigate('/app?tab=resources&doc=3')}
              style={{
                background: 'var(--mb-bg-elevated)',
                border: '1px solid var(--mb-border)',
                borderRadius: '16px',
                padding: '24px',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                boxShadow: 'var(--mb-shadow-xs)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                <span style={{ 
                  display: 'inline-flex', 
                  alignItems: 'center', 
                  gap: '6px', 
                  padding: '4px 10px', 
                  borderRadius: '9999px',
                  background: 'var(--mb-badge-green-bg)',
                  color: 'var(--mb-badge-green)',
                  fontSize: '11px',
                  fontWeight: 700
                }}>
                  <Calculator size={13} />
                  BAREME OFFICIEL
                </span>
                <span style={{ fontSize: '12px', color: 'var(--mb-text-tertiary)', fontWeight: 600 }}>Décret n° 96-200</span>
              </div>
              <h3 style={{ fontSize: '16px', fontWeight: 800, margin: '0 0 8px', color: 'var(--mb-text-primary)' }}>
                Décret Indemnités de Licenciement & Départs
              </h3>
              <p style={{ fontSize: '13px', color: 'var(--mb-text-secondary)', lineHeight: 1.5, margin: '0 0 16px' }}>
                Formules exactes de calcul de l'indemnité légale de licenciement selon les tranches d'ancienneté (30%, 35%, 40%).
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12.5px', fontWeight: 600, color: 'var(--mb-accent-blue)' }}>
                Consulter les barèmes
                <ArrowRight size={13} />
              </div>
            </div>

            {/* CARTE 3 : CONVENTION COLLECTIVE */}
            <div 
              className="mb-card"
              onClick={() => navigate('/app?tab=resources&doc=1')}
              style={{
                background: 'var(--mb-bg-elevated)',
                border: '1px solid var(--mb-border)',
                borderRadius: '16px',
                padding: '24px',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                boxShadow: 'var(--mb-shadow-xs)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                <span style={{ 
                  display: 'inline-flex', 
                  alignItems: 'center', 
                  gap: '6px', 
                  padding: '4px 10px', 
                  borderRadius: '9999px',
                  background: 'var(--mb-badge-purple-bg)',
                  color: 'var(--mb-badge-purple)',
                  fontSize: '11px',
                  fontWeight: 700
                }}>
                  <ShieldCheck size={13} />
                  CONVENTION
                </span>
                <span style={{ fontSize: '12px', color: 'var(--mb-text-tertiary)', fontWeight: 600 }}>86 Articles</span>
              </div>
              <h3 style={{ fontSize: '16px', fontWeight: 800, margin: '0 0 8px', color: 'var(--mb-text-primary)' }}>
                Convention Collective Interprofessionnelle
              </h3>
              <p style={{ fontSize: '13px', color: 'var(--mb-text-secondary)', lineHeight: 1.5, margin: '0 0 16px' }}>
                Accords-cadres sectoriels ivoiriens, grilles salariales catégorielles et avantages statutaires des salariés du privé.
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12.5px', fontWeight: 600, color: 'var(--mb-accent-blue)' }}>
                Explorer la convention
                <ArrowRight size={13} />
              </div>
            </div>
          </div>
        </section>

        {/* 6. BANNIÈRE D'APPEL À L'ACTION INFÉRIEURE */}
        <section style={{
          background: 'var(--mb-bg-secondary)',
          borderTop: '1px solid var(--mb-border)',
          borderBottom: '1px solid var(--mb-border)',
          padding: '60px 24px',
          textAlign: 'center'
        }}>
          <div style={{ maxWidth: '680px', margin: '0 auto' }}>
            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '4px 12px',
              borderRadius: '9999px',
              background: 'var(--mb-bg-elevated)',
              border: '1px solid var(--mb-border)',
              fontSize: '12px',
              fontWeight: 700,
              color: 'var(--mb-text-primary)',
              marginBottom: '16px'
            }}>
              <Sparkles size={14} style={{ color: 'var(--mb-accent-blue)' }} />
              Expérience LegalTech Conçue pour les Décideurs
            </span>
            <h2 style={{ fontSize: '28px', fontWeight: 800, margin: '0 0 12px', color: 'var(--mb-text-primary)', letterSpacing: '-0.02em' }}>
              Simplifiez votre gestion juridique et sociale
            </h2>
            <p style={{ fontSize: '15px', color: 'var(--mb-text-secondary)', lineHeight: 1.6, margin: '0 0 28px' }}>
              Avocats, DRH, juristes et salariés d'entreprises : accédez à une base certifiée, calculez vos indemnités en 2 minutes et suivez les réformes en continu.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <button 
                className="mb-detail-primary-btn" 
                onClick={() => navigate('/app')}
                style={{ padding: '12px 28px', fontSize: '14px' }}
              >
                Accéder au Workspace
                <ArrowRight size={16} />
              </button>
              <button 
                className="mb-detail-secondary-btn" 
                onClick={() => navigate('/login')}
                style={{ padding: '12px 24px', fontSize: '14px' }}
              >
                Se connecter
              </button>
            </div>
          </div>
        </section>

        {/* 7. PIED DE PAGE MOBBIN MINIMALISTE */}
        <footer style={{
          padding: '32px 24px',
          maxWidth: '1440px',
          width: '100%',
          margin: '0 auto',
          boxSizing: 'border-box',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '16px',
          fontSize: '13px',
          color: 'var(--mb-text-secondary)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontWeight: 800, color: 'var(--mb-text-primary)' }}>Socialeg</span>
            <span>© 2026 Socialeg LegalTech Côte d'Ivoire. Tous droits réservés.</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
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
            <a 
              href="/app" 
              onClick={(e) => { e.preventDefault(); navigate('/app'); }}
              style={{ color: 'var(--mb-text-secondary)', textDecoration: 'none' }}
            >
              Workspace IDE
            </a>
          </div>
        </footer>
      </main>

      {/* OVERLAYS : SPOTLIGHT, MODALE PRO ET RACCOURCIS */}
      {isSearchOpen && (
        <MobbinSpotlight
          onClose={() => setIsSearchOpen(false)}
          onNavigate={handleNavigate}
          onKeyword={(kw) => {
            setIsSearchOpen(false);
            navigate(`/app?search=${encodeURIComponent(kw)}`);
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
