import React, { useEffect, useRef } from 'react';
import {
  Search,
  Bookmark,
  Bell,
  Command,
  HelpCircle,
  Settings,
  Sun,
  Moon,
  Laptop,
  Check,
  X,
  LogOut,
  LogIn,
  User as UserIcon
} from 'lucide-react';

// Logo Socialeg (monogramme géométrique fidèle à la typographie Mobbin)
export function SocialegMark({ size = 22 }) {
  return (
    <svg width={size * 1.6} height={size} viewBox="0 0 56 35" fill="currentColor" aria-hidden="true">
      <path d="M0 35V16.5L15.5 0H34v9.5L43 0h13v35H39V22L27 35h-9V22L6 35z" />
    </svg>
  );
}

export default function MobbinNavbar({
  activeTab = 'explore',
  onNavigate,
  onOpenSearch,
  onOpenPro,
  onOpenShortcuts,
  onLogout,
  isMenuOpen,
  setIsMenuOpen,
  themeMode = 'light',
  setThemeMode,
  userName = 'Invité',
  userEmail = 'contact@socialeg.ci',
  isAuthenticated = false
}) {
  const menuRef = useRef(null);

  // Fermeture du menu utilisateur au clic extérieur
  useEffect(() => {
    if (!isMenuOpen) return;
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setIsMenuOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [isMenuOpen, setIsMenuOpen]);

  const initial = (userName || 'S').trim().charAt(0).toUpperCase();

  const navLinks = [
    { id: 'explore', label: 'Explorer' },
    { id: 'mcp', label: 'MCP Server' },
    { id: 'testimonials', label: 'Témoignages' },
    { id: 'pricing', label: 'Tarifs' }
  ];

  return (
    <header className="mb-navbar">
      <div className="mb-navbar-container">
        {/* 1. Logo & Navigation horizontale gauche */}
        <div className="mb-navbar-left">
        <button
          className="mb-logo-btn"
          onClick={() => onNavigate({ tab: 'hub' })}
          aria-label="Accueil Socialeg"
        >
          <SocialegMark size={22} />
          <span className="mb-logo-title">Socialeg</span>
        </button>

        <nav className="mb-nav-links hidden md:flex" aria-label="Liens principaux">
          {navLinks.map((link) => (
            <button
              key={link.id}
              className={`mb-nav-link ${activeTab === link.id ? 'is-active' : ''}`}
              onClick={() => onNavigate({ tab: link.id })}
            >
              {link.label}
            </button>
          ))}
        </nav>
      </div>

      {/* 2. Barre de recherche centrale arrondie */}
      <div className="mb-navbar-center">
        {/* Version étendue desktop */}
        <button
          className="mb-search-trigger mb-search-trigger--desktop"
          onClick={onOpenSearch}
          aria-label="Recherche universelle dans Socialeg (⌘K)"
        >
          <Search size={16} />
          <span className="mb-search-trigger-text">
            Rechercher dans Socialeg... (textes, simulateurs, f...
          </span>
          <kbd className="mb-search-kbd">⌘K</kbd>
        </button>

        {/* Version icône loupe compacte mobile (< 640px) */}
        <button
          className="mb-icon-btn mb-search-trigger--mobile"
          onClick={onOpenSearch}
          aria-label="Rechercher dans Socialeg (⌘K)"
          title="Rechercher (⌘K)"
        >
          <Search size={18} />
        </button>
      </div>

      {/* 3. Actions droite : Favoris, Raccourcis, Notifications, Passer Pro, Avatar */}
      <div className="mb-navbar-right" ref={menuRef}>
        <button
          className={`mb-icon-btn mb-action-desktop-only ${activeTab === 'saved' ? 'is-active' : ''}`}
          title="Enregistrés & Favoris"
          aria-label="Favoris"
          onClick={() => onNavigate({ tab: 'saved' })}
        >
          <Bookmark size={18} />
        </button>

        <button
          className="mb-icon-btn mb-action-desktop-only"
          title="Raccourcis clavier (?)"
          aria-label="Raccourcis clavier"
          onClick={onOpenShortcuts}
        >
          <Command size={18} />
        </button>

        <button
          className={`mb-icon-btn ${activeTab === 'news' ? 'is-active' : ''}`}
          title="Notifications & alertes"
          aria-label="Notifications"
          onClick={() => onNavigate({ tab: 'news' })}
        >
          <Bell size={18} />
          <span className="mb-icon-dot" />
        </button>

        <button
          className="mb-get-pro-btn"
          onClick={onOpenPro}
          aria-label="Passer à l'abonnement Pro"
        >
          Passer Pro
        </button>

        <button
          className="mb-avatar-btn"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-haspopup="menu"
          aria-expanded={isMenuOpen}
          aria-label="Menu profil utilisateur"
          title="Compte Socialeg"
        >
          {initial}
        </button>

        {/* Dropdown utilisateur Mobbin */}
        {isMenuOpen && (
          <div className="mb-user-dropdown" role="menu">
            <div className="mb-user-dropdown-header">
              <div className="mb-user-dropdown-name">{userName}</div>
              <div className="mb-user-dropdown-email">{userEmail}</div>
            </div>

            <div className="mb-user-dropdown-divider" />

            <div className="mb-user-dropdown-section">
              <span className="mb-user-dropdown-section-title">Thème d'affichage</span>
              <div className="mb-theme-segmented">
                {[
                  { id: 'light', label: 'Clair', icon: Sun },
                  { id: 'dark', label: 'Sombre', icon: Moon },
                  { id: 'system', label: 'Système', icon: Laptop }
                ].map((t) => {
                  const Icon = t.icon;
                  return (
                    <button
                      key={t.id}
                      className={`mb-theme-btn ${themeMode === t.id ? 'is-active' : ''}`}
                      onClick={() => setThemeMode && setThemeMode(t.id)}
                    >
                      <Icon size={13} />
                      <span>{t.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mb-user-dropdown-divider" />

            <button
              className="mb-user-dropdown-item"
              onClick={() => {
                setIsMenuOpen(false);
                onOpenShortcuts();
              }}
            >
              <HelpCircle size={15} />
              <span>Raccourcis clavier</span>
              <kbd className="mb-dropdown-kbd">?</kbd>
            </button>

            <button
              className="mb-user-dropdown-item"
              onClick={() => {
                setIsMenuOpen(false);
                onOpenPro();
              }}
            >
              <Settings size={15} />
              <span>Gérer l'abonnement</span>
            </button>

            <div className="mb-user-dropdown-divider" />

            {isAuthenticated ? (
              <button
                className="mb-user-dropdown-item"
                style={{ color: '#ef4444' }}
                onClick={() => {
                  setIsMenuOpen(false);
                  onLogout && onLogout();
                }}
              >
                <LogOut size={15} />
                <span>Se déconnecter</span>
              </button>
            ) : (
              <button
                className="mb-user-dropdown-item"
                onClick={() => {
                  setIsMenuOpen(false);
                  onNavigate && onNavigate({ tab: 'login' });
                }}
              >
                <LogIn size={15} />
                <span>Se connecter</span>
              </button>
            )}
          </div>
        )}
      </div>
      </div>
    </header>
  );
}
