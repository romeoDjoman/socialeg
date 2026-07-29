import React from 'react';
import { useApp } from '../../context/AppContext';
import { RotateCw, Settings, ChevronDown, Sparkles } from 'lucide-react';

const SkillsView = () => {
  const { mainTab, setMainTab, setCurrentView } = useApp();

  return (
    <div className="main-content-area">
      <div className="main-header-nav">
        <div className="nav-tabs">
          <button
            className={`nav-tab ${mainTab === 'plugins' ? 'active' : ''}`}
            onClick={() => setMainTab('plugins')}
          >
            Plug-in
          </button>
          <button
            className={`nav-tab ${mainTab === 'skills' ? 'active' : ''}`}
            onClick={() => setMainTab('skills')}
          >
            Compétences
          </button>
        </div>

        <div className="header-right-actions">
          <button className="icon-button">
            <RotateCw size={15} />
          </button>
          <button className="icon-button" onClick={() => setCurrentView('settings')}>
            <Settings size={15} />
          </button>
          <button className="btn-create">
            <span>Créer</span>
            <ChevronDown size={14} />
          </button>
        </div>
      </div>

      <div className="view-scroll-container">
        <div className="page-header">
          <h1 className="page-title">Compétences</h1>
          <p className="page-subtitle">Gérez et créez des compétences sur mesure pour Codex</p>
        </div>

        <div className="settings-card" style={{ padding: '32px', textAlign: 'center' }}>
          <Sparkles size={36} color="#339CFF" style={{ marginBottom: '12px' }} />
          <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '6px' }}>Vos compétences personnalisées</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '13.5px', maxWidth: '460px', margin: '0 auto 16px auto' }}>
            Les compétences permettent à l'IA d'exécuter des workflows complexes, de lire des schémas d'outils et d'automatiser vos tâches de développement.
          </p>
          <button className="btn-create" style={{ margin: '0 auto' }}>
            <span>Créer une compétence</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default SkillsView;
