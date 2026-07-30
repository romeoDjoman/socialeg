import React from 'react';
import {
  Newspaper,
  Scale,
  Library,
  Wrench,
  Sparkles,
  BookMarked,
  Bookmark,
  Grid,
  Settings,
  PanelLeftOpen,
  PanelLeftClose,
  Sun,
  Moon
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function ActivityBar() {
  const {
    activeActivity,
    setActiveActivity,
    setCurrentView,
    isActivityBarExpanded,
    toggleActivityBar,
    setTheme,
    effectiveTheme
  } = useApp();

  const handleNav = (id) => {
    if (id === 'settings') {
      setCurrentView('settings');
    } else {
      setCurrentView('main');
      setActiveActivity(id);
    }
  };

  // Onglets Principaux (Alignés sur l'expérience Mobile Socialeg)
  const mainTabs = [
    { id: 'news', label: 'Actualités', icon: Newspaper, title: 'Actualités Juridiques & Sociales Côte d\'Ivoire' },
    { id: 'explorer', label: 'Textes officiels', icon: Scale, title: 'Textes Officiels, Code du Travail & Conventions' },
    { id: 'revues', label: 'Revues', icon: Library, title: 'Revues, Doctrine & Analyses d\'experts' },
    { id: 'tools', label: 'Outils Pratiques', icon: Wrench, title: 'Outils Pratiques & Simulateurs RH' }
  ];

  // Outils Secondaires & Assistant IA
  const secondaryTabs = [
    { id: 'task', label: 'Assistant IA', icon: Sparkles, title: 'Assistant IA Socialeg (Analyse & Rédaction)' },
    { id: 'lexicon', label: 'Lexique', icon: BookMarked, title: 'Lexique & Dictionnaire Juridique' },
    { id: 'box', label: 'Ma Box', icon: Bookmark, title: 'Ma Box (Favoris & Téléchargements)' },
    { id: 'plugins', label: 'Plugins', icon: Grid, title: 'Boutique de Plugins' }
  ];

  return (
    <div className={`activity-bar ${isActivityBarExpanded ? 'expanded' : ''}`}>
      <div className="activity-top-group">
        <button
          className="activity-icon-btn activity-toggle-btn"
          onClick={toggleActivityBar}
          title={isActivityBarExpanded ? "Réduire la barre latérale" : "Agrandir la barre latérale"}
        >
          {isActivityBarExpanded ? <PanelLeftClose size={20} /> : <PanelLeftOpen size={20} />}
          {isActivityBarExpanded && <span className="activity-label activity-toggle-label">Réduire</span>}
          <span className="activity-tooltip">{isActivityBarExpanded ? "Réduire" : "Déployer la barre"}</span>
        </button>

        <div className="activity-divider" />

        {/* Section 1: Onglets Principaux Mobile */}
        {mainTabs.map((item) => {
          const Icon = item.icon;
          const isActive = activeActivity === item.id;
          return (
            <button
              key={item.id}
              className={`activity-icon-btn ${isActive ? 'active' : ''}`}
              onClick={() => handleNav(item.id)}
              title={item.title}
            >
              <Icon size={20} className="activity-btn-icon" />
              {isActivityBarExpanded && <span className="activity-label">{item.label}</span>}
              <span className="activity-tooltip">{item.label}</span>
            </button>
          );
        })}

        <div className="activity-divider" style={{ margin: '6px 0' }} />

        {/* Section 2: Outils & Assistant IA */}
        {secondaryTabs.map((item) => {
          const Icon = item.icon;
          const isActive = activeActivity === item.id;
          return (
            <button
              key={item.id}
              className={`activity-icon-btn ${isActive ? 'active' : ''}`}
              onClick={() => handleNav(item.id)}
              title={item.title}
            >
              <Icon size={20} className="activity-btn-icon" />
              {isActivityBarExpanded && <span className="activity-label">{item.label}</span>}
              <span className="activity-tooltip">{item.label}</span>
            </button>
          );
        })}
      </div>

      <div className="activity-bottom-group">
        <button
          className="activity-icon-btn"
          onClick={() => setTheme(effectiveTheme === 'dark' ? 'light' : 'dark')}
          title={effectiveTheme === 'dark' ? "Passer en Mode Clair" : "Passer en Mode Sombre"}
        >
          {effectiveTheme === 'dark' ? <Sun size={20} className="activity-btn-icon" color="#F59E0B" /> : <Moon size={20} className="activity-btn-icon" color="#2563EB" />}
          {isActivityBarExpanded && <span className="activity-label">{effectiveTheme === 'dark' ? 'Mode Clair' : 'Mode Sombre'}</span>}
          <span className="activity-tooltip">{effectiveTheme === 'dark' ? 'Mode Clair' : 'Mode Sombre'}</span>
        </button>

        <button
          className="activity-icon-btn"
          onClick={() => handleNav('settings')}
          title="Paramètres & Abonnement"
        >
          <Settings size={20} className="activity-btn-icon" />
          {isActivityBarExpanded && <span className="activity-label">Paramètres</span>}
          <span className="activity-tooltip">Paramètres</span>
        </button>
      </div>
    </div>
  );
}
