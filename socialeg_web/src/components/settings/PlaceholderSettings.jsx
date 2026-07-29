import React from 'react';
import { Sliders, Sparkles, Keyboard, CreditCard, ExternalLink, Globe, Monitor, Anchor, GitBranch, GitFork, Archive } from 'lucide-react';

const iconsMap = {
  configuration: <Sliders size={32} color="#339CFF" />,
  mascot: <Sparkles size={32} color="#339CFF" />,
  shortcuts: <Keyboard size={32} color="#339CFF" />,
  billing: <CreditCard size={32} color="#339CFF" />,
  account: <ExternalLink size={32} color="#339CFF" />,
  plugins_settings: <Globe size={32} color="#339CFF" />,
  browser: <Globe size={32} color="#339CFF" />,
  computer: <Monitor size={32} color="#339CFF" />,
  hooks: <Anchor size={32} color="#339CFF" />,
  connections: <Globe size={32} color="#339CFF" />,
  git: <GitBranch size={32} color="#339CFF" />,
  environments: <Monitor size={32} color="#339CFF" />,
  worktrees: <GitFork size={32} color="#339CFF" />,
  archived: <Archive size={32} color="#339CFF" />
};

const titlesMap = {
  configuration: 'Configuration',
  mascot: 'Mascottes',
  shortcuts: 'Raccourcis clavier',
  billing: 'Utilisation et facturation',
  account: 'Compte',
  plugins_settings: 'Paramètres des Plugins',
  browser: 'Navigateur',
  computer: "Utilisation de l'ordinateur",
  hooks: 'Hooks',
  connections: 'Connexions',
  git: 'Git',
  environments: 'Environnements',
  worktrees: 'Arbres de travail',
  archived: 'Tâches archivées'
};

const PlaceholderSettings = ({ tabKey }) => {
  const title = titlesMap[tabKey] || tabKey;
  const icon = iconsMap[tabKey] || <Sliders size={32} color="#339CFF" />;

  return (
    <div className="view-scroll-container">
      <div className="page-header">
        <h1 className="page-title">{title}</h1>
      </div>

      <div className="settings-card" style={{ padding: '40px 20px', textAlign: 'center' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '12px' }}>{icon}</div>
        <h3 style={{ fontSize: '15px', fontWeight: 600, marginBottom: '6px' }}>{title}</h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '13px', maxWidth: '400px', margin: '0 auto' }}>
          Consultez et ajustez les paramètres avancés pour la catégorie {title}.
        </p>
      </div>
    </div>
  );
};

export default PlaceholderSettings;
