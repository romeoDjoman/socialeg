import React, { useEffect, useRef } from 'react';
import {
  Search,
  Bookmark,
  Bell,
  Command,
  Keyboard,
  PlusCircle,
  Settings,
  Sun,
  Moon,
  Laptop,
  ArrowUpRight,
  X
} from 'lucide-react';

// Logo Socialeg (monogramme géométrique dans l'esprit du logo Mobbin)
export function SocialegMark({ size = 22 }) {
  return (
    <svg width={size * 1.6} height={size} viewBox="0 0 56 35" fill="currentColor" aria-hidden="true">
      <path d="M0 35V16.5L15.5 0H34v9.5L43 0h13v35H39V22L27 35h-9V22L6 35z" />
    </svg>
  );
}

export default function MobbinNavbar({
  activeTab,
  onNavigate,
  onOpenSearch,
  onOpenPro,
  onOpenShortcuts,
  isMenuOpen,
  setIsMenuOpen,
  themeMode,
  setThemeMode,
  userName,
  userEmail,
  isAuthenticated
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

  const links = [
    { id: 'hub', label: 'Explorer' },
    { id: 'resources', label: 'Textes' },
    { id: 'analyses', label: 'Décryptages' },
    { id: 'guides', label: 'Fiches' }
  ];

  const initial = (userName || 'S').trim().charAt(0).toUpperCase();

  return (
    <header className="mb-navbar">
      <div className="mb-navbar-left">
        <button className="mb-logo-btn" onClick={() => onNavigate({ tab: 'hub' })} aria-label="Accueil Socialeg">
          <SocialegMark />
        </button>
        <nav className="mb-nav-links" aria-label="Navigation principale">
          {links.map((l) => (
            <button
              key={l.id}
              className={`mb-nav-link ${activeTab === l.id ? 'is-active' : ''}`}
              onClick={() => onNavigate({ tab: l.id })}
            >
              {l.label}
            </button>
          ))}
        </nav>
      </div>

      <div className="mb-navbar-center">
        <button className="mb-search-trigger" onClick={onOpenSearch}>
          <Search size={18} />
          <span className="mb-search-trigger-text">Rechercher dans Socialeg…</span>
        </button>
      </div>

      <div className="mb-navbar-right" ref={menuRef}>
        <button
          className={`mb-icon-btn ${activeTab === 'saved' ? 'is-active' : ''}`}
          title="Enregistrés"
          onClick={() => onNavigate({ tab: 'saved' })}
        >
          <Bookmark size={19} />
        </button>
        <button className="mb-icon-btn" title="Raccourcis clavier (?)" onClick={onOpenShortcuts}>
          <Command size={18} />
        </button>
        <button
          className={`mb-icon-btn ${activeTab === 'news' ? 'is-active' : ''}`}
          title="Actualités & alertes"
          onClick={() => onNavigate({ tab: 'news' })}
        >
          <Bell size={19} />
          <span className="mb-icon-dot" />
        </button>
        <button className="mb-get-pro-btn" onClick={onOpenPro}>Passer Pro</button>
        <button
          className="mb-avatar-btn"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-haspopup="menu"
          aria-expanded={isMenuOpen}
        >
          {initial}
        </button>

        {isMenuOpen && (
          <div className="mb-user-dropdown" role="menu">
            <div className="mb-user-dropdown-header">
              <div className="mb-user-dropdown-name">{userName}</div>
              <div className="mb-user-dropdown-email">{userEmail}</div>
              <button
                className="mb-view-profile-btn"
                onClick={() => { setIsMenuOpen(false); onNavigate({ tab: 'dossiers' }); }}
              >
                {isAuthenticated ? 'Voir le profil' : 'Se connecter'}
              </button>
            </div>

            <button className="mb-dropdown-item" onClick={() => { setIsMenuOpen(false); onOpenShortcuts(); }}>
              <span className="mb-dropdown-item-left"><Keyboard size={16} /> Raccourcis clavier</span>
            </button>
            <button className="mb-dropdown-item" onClick={() => { setIsMenuOpen(false); onNavigate({ tab: 'guides' }); }}>
              <span className="mb-dropdown-item-left"><PlusCircle size={16} /> Demander un contenu</span>
            </button>
            <button className="mb-dropdown-item" onClick={() => { setIsMenuOpen(false); onNavigate({ tab: 'dossiers' }); }}>
              <span className="mb-dropdown-item-left"><Settings size={16} /> Paramètres</span>
            </button>

            <div className="mb-dropdown-divider" />

            <div className="mb-dropdown-item" style={{ cursor: 'default' }}>
              <span className="mb-dropdown-item-left">Thème</span>
              <div className="mb-theme-switcher-pill">
                {[
                  { id: 'light', icon: Sun, title: 'Clair' },
                  { id: 'dark', icon: Moon, title: 'Sombre' },
                  { id: 'system', icon: Laptop, title: 'Système' }
                ].map(({ id, icon: Icon, title }) => (
                  <button
                    key={id}
                    className={`mb-theme-icon-btn ${themeMode === id ? 'is-active' : ''}`}
                    title={title}
                    onClick={() => setThemeMode(id)}
                  >
                    <Icon size={13} />
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-dropdown-divider" />

            <button className="mb-dropdown-item" onClick={() => { setIsMenuOpen(false); onOpenPro(); }}>Tarifs</button>
            <button className="mb-dropdown-item" onClick={() => { setIsMenuOpen(false); onNavigate({ tab: 'news' }); }}>Nouveautés</button>
            <button className="mb-dropdown-item" onClick={() => { setIsMenuOpen(false); onNavigate({ tab: 'analyses' }); }}>Blog juridique</button>
            <a className="mb-dropdown-item" href="https://travail.gouv.ci" target="_blank" rel="noreferrer" style={{ textDecoration: 'none' }}>
              Support <ArrowUpRight size={15} />
            </a>
            <button className="mb-dropdown-item" onClick={() => setIsMenuOpen(false)}>
              {isAuthenticated ? 'Déconnexion' : 'Fermer'}
            </button>

            <div className="mb-dropdown-divider" />
            <div className="mb-dropdown-footer">
              <span>Confidentialité · Conditions · Mentions</span>
              <X size={13} />
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

