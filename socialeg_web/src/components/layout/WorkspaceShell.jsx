import React from 'react';
import { useUIStore } from '../../store/useUIStore';
import { useKeyboardShortcuts } from '../../hooks/useKeyboardShortcuts';
import { ActivityBar } from './ActivityBar';
import { LeftSidebar } from './LeftSidebar';
import { TopHeader } from './TopHeader';
import { ShortcutsModal } from './ShortcutsModal';
import { SearchModal } from './SearchModal';
import { DashboardView } from '../pages/DashboardView';
import {
  LegalPlaceholderView,
  ToolsPlaceholderView,
  NewsPlaceholderView,
  RevuesPlaceholderView,
  LexiconPlaceholderView,
  BoxPlaceholderView,
  SettingsPlaceholderView,
} from '../pages/ModulePlaceholders';

/**
 * WorkspaceShell — Conteneur maître du Workspace Socialeg Web (Phase 1)
 * Assemble l'ActivityBar (56px), la LeftSidebar (240px), le TopHeader (52px),
 * et la zone de travail centrale, avec support complet des raccourcis clavier.
 */
export function WorkspaceShell() {
  // Activation de l'écoute des raccourcis clavier globaux
  useKeyboardShortcuts();

  const activeModule = useUIStore((state) => state.activeModule);
  const sidebarCollapsed = useUIStore((state) => state.sidebarCollapsed);
  const mobileNavOpen = useUIStore((state) => state.mobileNavOpen);
  const setMobileNavOpen = useUIStore((state) => state.setMobileNavOpen);

  // Rendu de la vue correspondant au module actif
  const renderActiveModuleView = () => {
    switch (activeModule) {
      case 'dashboard':
        return <DashboardView />;
      case 'legal':
        return <LegalPlaceholderView />;
      case 'tools':
        return <ToolsPlaceholderView />;
      case 'news':
        return <NewsPlaceholderView />;
      case 'revues':
        return <RevuesPlaceholderView />;
      case 'lexicon':
        return <LexiconPlaceholderView />;
      case 'box':
        return <BoxPlaceholderView />;
      case 'settings':
        return <SettingsPlaceholderView />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <div className={`sl-workspace-shell ${sidebarCollapsed ? 'sl-workspace-shell--collapsed' : ''}`}>
      {/* 1. ActivityBar (56px vertical rail) */}
      <ActivityBar />

      {/* 2. LeftSidebar (240px collapsible) */}
      <LeftSidebar />

      {/* 3. Zone Centrale de Travail */}
      <div className="sl-workspace-main">
        {/* TopHeader (52px) */}
        <TopHeader />

        {/* Espace de Contenu Déroulant */}
        <main className="sl-workspace-content" tabIndex={-1}>
          {renderActiveModuleView()}
        </main>
      </div>

      {/* 4. Modales Globales Accessibles */}
      <ShortcutsModal />
      <SearchModal />

      {/* 5. Tiroir Mobile Overlay si ouvert */}
      {mobileNavOpen && (
        <div
          className="sl-mobile-overlay"
          onClick={() => setMobileNavOpen(false)}
          role="presentation"
        >
          <div
            className="sl-mobile-drawer"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-label="Menu mobile"
          >
            <LeftSidebar />
          </div>
        </div>
      )}
    </div>
  );
}

export default WorkspaceShell;
