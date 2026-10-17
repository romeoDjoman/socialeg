import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Scale, 
  Search, 
  Sparkles, 
  Sun, 
  Moon, 
  Download, 
  User, 
  ShieldCheck, 
  ChevronRight,
  ArrowUpRight
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuthStore } from '../../store/useAuthStore';

export default function TopNavBar() {
  const navigate = useNavigate();
  const { 
    effectiveTheme, 
    setTheme, 
    activeActivity, 
    setActiveActivity,
    setCurrentView,
    currentView
  } = useApp();
  const { user, isAuthenticated } = useAuthStore();

  const navItems = [
    { id: 'news', label: 'Actualités' },
    { id: 'explorer', label: 'Textes officiels' },
    { id: 'revues', label: 'Revues & Analyses' },
    { id: 'tools', label: 'Simulateurs RH' },
    { id: 'task', label: 'Assistant IA' }
  ];

  const handleNav = (id) => {
    setCurrentView('main');
    setActiveActivity(id);
  };

  return (
    <header className="rev-workspace-topbar">
      {/* GAUCHE : Logo Socialeg & Pills de navigation */}
      <div className="rev-topbar-left">
        <Link to="/" className="rev-topbar-brand" title="Retour à l'accueil Socialeg">
          <div className="rev-topbar-brand-icon">
            <Scale size={18} />
          </div>
          <span>Socialeg</span>
        </Link>

        <div className="rev-topbar-divider" />

        <nav className="rev-topbar-nav">
          {navItems.map((item) => {
            const isActive = currentView === 'main' && activeActivity === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`rev-topbar-nav-pill ${isActive ? 'active' : ''}`}
              >
                {item.id === 'task' && <Sparkles size={14} className="rev-sparkle-icon" />}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* DROITE : Recherche Globale, Badges de juridiction, Thème & Profil */}
      <div className="rev-topbar-right">
        {/* Sélecteur de juridiction officiel */}
        <div className="rev-jurisdiction-badge" title="Droit applicable en République de Côte d'Ivoire">
          <span className="rev-flag">🇨🇮</span>
          <span className="rev-jurisdiction-text">Droit Ivoirien</span>
          <span className="rev-status-dot" />
        </div>

        {/* Toggle Theme Jour/Nuit style Revolut */}
        <button
          onClick={() => setTheme(effectiveTheme === 'dark' ? 'light' : 'dark')}
          className="rev-topbar-icon-btn"
          title={`Basculer en mode ${effectiveTheme === 'dark' ? 'clair' : 'sombre'}`}
        >
          {effectiveTheme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
        </button>

        {/* Bouton Paramètres / Profil */}
        {isAuthenticated ? (
          <button 
            onClick={() => setCurrentView('settings')}
            className={`rev-topbar-profile-pill ${currentView === 'settings' ? 'active' : ''}`}
            title="Paramètres du compte"
          >
            <div className="rev-profile-avatar">
              <User size={14} />
            </div>
            <span className="rev-profile-name">{user?.name || user?.email?.split('@')[0] || 'Mon Compte'}</span>
          </button>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Link to="/login" className="rev-topbar-login-link">
              Connexion
            </Link>
            <button 
              onClick={() => navigate('/login')}
              className="rev-topbar-cta-btn"
            >
              <span>S'inscrire</span>
              <ArrowUpRight size={14} />
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
