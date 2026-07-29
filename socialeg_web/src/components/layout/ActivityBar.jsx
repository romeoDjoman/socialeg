import React from 'react';
import {
  BookOpen,
  Sparkles,
  Calculator,
  BookMarked,
  Bookmark,
  Grid,
  Settings,
  PanelLeftOpen,
  PanelLeftClose
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function ActivityBar() {
  const {
    activeActivity,
    setActiveActivity,
    setCurrentView,
    isActivityBarExpanded,
    toggleActivityBar
  } = useApp();

  const handleNav = (id) => {
    if (id === 'settings') {
      setCurrentView('settings');
    } else {
      setCurrentView('main');
      setActiveActivity(id);
    }
  };

  const navItems = [
    { id: 'explorer', label: 'Explorateur', icon: BookOpen, title: 'Explorateur Juridique (Code du Travail, Conventions)' },
    { id: 'task', label: 'Assistant IA', icon: Sparkles, title: 'Assistant IA Socialeg (Analyse & Rédaction)' },
    { id: 'tools', label: 'Outils RH', icon: Calculator, title: 'Outils & Calculateurs RH' },
    { id: 'lexicon', label: 'Lexique', icon: BookMarked, title: 'Lexique & Dictionnaire Juridique' },
    { id: 'box', label: 'Ma Box', icon: Bookmark, title: 'Ma Box (Favoris & Téléchargements)' },
    { id: 'plugins', label: 'Plugins', icon: Grid, title: 'Boutique de Plugins' },
  ];

  return (
    <div className={`activity-bar ${isActivityBarExpanded ? 'expanded' : ''}`}>
      <div className="activity-top-group">
        <button
          className="activity-icon-btn activity-toggle-btn"
          onClick={toggleActivityBar}
          title={isActivityBarExpanded ? "Réduire la barre latérale" : "Agrandir la barre latérale (afficher les noms)"}
        >
          {isActivityBarExpanded ? <PanelLeftClose size={20} /> : <PanelLeftOpen size={20} />}
          {isActivityBarExpanded && <span className="activity-label activity-toggle-label">Réduire</span>}
        </button>

        <div className="activity-divider" />

        {navItems.map((item) => {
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
            </button>
          );
        })}
      </div>

      <div className="activity-bottom-group">
        <button
          className="activity-icon-btn"
          onClick={() => handleNav('settings')}
          title="Paramètres & Abonnement"
        >
          <Settings size={20} className="activity-btn-icon" />
          {isActivityBarExpanded && <span className="activity-label">Paramètres</span>}
        </button>
      </div>
    </div>
  );
}
