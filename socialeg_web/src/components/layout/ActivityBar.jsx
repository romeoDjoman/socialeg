import React from 'react';
import {
  LayoutDashboard,
  Scale,
  Calculator,
  Newspaper,
  Library,
  BookOpen,
  Bookmark,
  Keyboard,
  Settings,
  User
} from 'lucide-react';
import { useUIStore } from '../../store/useUIStore';
import { Tooltip } from '../ui/Tooltip';

/**
 * ActivityBar (56px) — Rail de navigation vertical persistant
 * Référence : Linear Web Workspace Navigation Rail
 */
export function ActivityBar() {
  const activeModule = useUIStore((state) => state.activeModule);
  const setActiveModule = useUIStore((state) => state.setActiveModule);
  const toggleShortcutsModal = useUIStore((state) => state.toggleShortcutsModal);

  const mainModules = [
    { id: 'dashboard', label: 'Vue d\'ensemble', icon: LayoutDashboard },
    { id: 'legal', label: 'Textes Officiels', icon: Scale },
    { id: 'tools', label: 'Simulateurs RH', icon: Calculator },
    { id: 'news', label: 'Actualités & Veille', icon: Newspaper },
    { id: 'revues', label: 'Doctrine & Revues', icon: Library },
    { id: 'lexicon', label: 'Lexique Juridique', icon: BookOpen },
    { id: 'box', label: 'Ma Box (Favoris)', icon: Bookmark },
  ];

  return (
    <aside className="sl-activity-bar" aria-label="Navigation principale">
      {/* Haut : Logotype Socialeg */}
      <div className="sl-activity-bar__logo-container">
        <button
          type="button"
          onClick={() => setActiveModule('dashboard')}
          className="sl-activity-bar__logo-btn"
          aria-label="Socialeg Accueil"
          title="Socialeg Accueil"
        >
          <div className="sl-activity-bar__logo-icon">
            <Scale size={20} className="sl-logo-svg" />
          </div>
        </button>
      </div>

      <div className="sl-activity-bar__divider" />

      {/* Centre : Modules Métier */}
      <nav className="sl-activity-bar__nav">
        {mainModules.map((item) => {
          const Icon = item.icon;
          const isActive = activeModule === item.id;
          return (
            <Tooltip key={item.id} content={item.label} position="right">
              <button
                type="button"
                className={`sl-activity-btn ${isActive ? 'sl-activity-btn--active' : ''}`}
                onClick={() => setActiveModule(item.id)}
                aria-label={item.label}
                aria-current={isActive ? 'page' : undefined}
              >
                <Icon size={20} className="sl-activity-btn__icon" />
                {isActive && <span className="sl-activity-btn__indicator" aria-hidden="true" />}
              </button>
            </Tooltip>
          );
        })}
      </nav>

      <div className="sl-activity-bar__spacer" />

      {/* Bas : Raccourcis clavier & Profil */}
      <div className="sl-activity-bar__footer">
        <Tooltip content="Raccourcis clavier (?)" position="right">
          <button
            type="button"
            className="sl-activity-btn sl-activity-btn--subtle"
            onClick={toggleShortcutsModal}
            aria-label="Aide raccourcis clavier (?)"
          >
            <Keyboard size={18} />
          </button>
        </Tooltip>

        <Tooltip content="Paramètres" position="right">
          <button
            type="button"
            className={`sl-activity-btn sl-activity-btn--subtle ${activeModule === 'settings' ? 'sl-activity-btn--active' : ''}`}
            onClick={() => setActiveModule('settings')}
            aria-label="Paramètres"
          >
            <Settings size={18} />
          </button>
        </Tooltip>

        <div className="sl-activity-bar__avatar-wrapper">
          <div className="sl-activity-bar__avatar" title="Utilisateur Démo (Avocat / Juriste)">
            <User size={16} />
          </div>
        </div>
      </div>
    </aside>
  );
}

export default ActivityBar;
