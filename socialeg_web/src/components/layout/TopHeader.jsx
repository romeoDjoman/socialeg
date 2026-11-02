import React from 'react';
import {
  Search,
  Bell,
  HelpCircle,
  Menu,
  ChevronRight,
  Wifi,
  Sparkles
} from 'lucide-react';
import { useUIStore } from '../../store/useUIStore';
import { KbdCombo } from '../ui/Kbd';
import { Badge } from '../ui/Badge';
import { Tooltip } from '../ui/Tooltip';

/**
 * TopHeader (52px) — Barre d'en-tête de l'espace de travail
 * Référence : Raycast Web / Linear Top Navigation
 */
export function TopHeader() {
  const activeModule = useUIStore((state) => state.activeModule);
  const toggleSearchModal = useUIStore((state) => state.toggleSearchModal);
  const toggleShortcutsModal = useUIStore((state) => state.toggleShortcutsModal);
  const toggleMobileNav = useUIStore((state) => state.toggleMobileNav);

  const moduleNames = {
    dashboard: 'Vue d\'ensemble',
    legal: 'Textes Officiels',
    tools: 'Simulateurs RH',
    news: 'Actualités & Veille',
    revues: 'Doctrine & Revues',
    lexicon: 'Lexique Juridique',
    box: 'Ma Box',
    settings: 'Paramètres'
  };

  return (
    <header className="sl-top-header" role="banner">
      {/* Gauche : Bouton mobile burger + Fil d'Ariane */}
      <div className="sl-top-header__left">
        <button
          type="button"
          className="sl-top-header__mobile-menu-btn"
          onClick={toggleMobileNav}
          aria-label="Ouvrir le menu de navigation"
        >
          <Menu size={18} />
        </button>

        <nav className="sl-breadcrumb" aria-label="Fil d'Ariane">
          <span className="sl-breadcrumb__root">Socialeg Workspace</span>
          <ChevronRight size={14} className="sl-breadcrumb__separator" />
          <span className="sl-breadcrumb__current">{moduleNames[activeModule] || 'Espace'}</span>
        </nav>
      </div>

      {/* Centre : Bouton de déclenchement Recherche Universelle ⌘K */}
      <div className="sl-top-header__center">
        <button
          type="button"
          className="sl-spotlight-trigger-btn"
          onClick={toggleSearchModal}
          aria-label="Recherche universelle dans les lois et simulateurs (⌘K)"
        >
          <Search size={15} className="sl-spotlight-trigger-btn__icon" />
          <span className="sl-spotlight-trigger-btn__placeholder">
            Rechercher un article, un décret, une simulation...
          </span>
          <KbdCombo keys={['⌘', 'K']} className="sl-spotlight-trigger-btn__kbd" />
        </button>
      </div>

      {/* Droite : Statut, Badge Démo, Notifications et Aide */}
      <div className="sl-top-header__right">
        <Badge variant="demo" size="sm" title="Données fictives de test d'interface">
          [DÉMO]
        </Badge>

        <div className="sl-top-header__status-pill" title="Connexion établie avec le client local">
          <span className="sl-top-header__status-dot" />
          <span className="sl-top-header__status-text">En ligne</span>
        </div>

        <div className="sl-top-header__divider" />

        <Tooltip content="Notifications (2 non lues)" position="bottom">
          <button
            type="button"
            className="sl-top-header__icon-btn"
            aria-label="Notifications"
          >
            <Bell size={17} />
            <span className="sl-top-header__badge-dot" />
          </button>
        </Tooltip>

        <Tooltip content="Raccourcis clavier (?)" position="bottom">
          <button
            type="button"
            className="sl-top-header__icon-btn"
            onClick={toggleShortcutsModal}
            aria-label="Aide raccourcis"
          >
            <HelpCircle size={17} />
          </button>
        </Tooltip>
      </div>
    </header>
  );
}

export default TopHeader;
