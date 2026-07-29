import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  ArrowLeft,
  Search,
  Settings,
  User,
  Sun,
  Mic,
  Sliders,
  Sparkles,
  Keyboard,
  CreditCard,
  ExternalLink,
  Maximize2,
  Blocks,
  Globe,
  Monitor,
  Anchor,
  GitBranch,
  GitFork,
  Archive
} from 'lucide-react';

const SettingsSidebar = () => {
  const { setCurrentView, settingsTab, setSettingsTab, searchQuery, setSearchQuery, sidebarWidth } = useApp();

  const handleSelectTab = (tabId) => {
    setSettingsTab(tabId);
  };

  return (
    <aside className="sidebar" style={{ width: `${sidebarWidth}px`, minWidth: `${sidebarWidth}px` }}>
      <div className="sidebar-header" style={{ paddingTop: '12px' }}>
        <button
          className="sidebar-item"
          style={{ paddingLeft: 0, marginBottom: '8px', background: 'none' }}
          onClick={() => setCurrentView('main')}
        >
          <ArrowLeft size={16} />
          <span style={{ fontSize: '13.5px', fontWeight: 500 }}>Retour à l'appli</span>
        </button>

        <div className="sidebar-search-wrapper">
          <Search size={14} className="sidebar-search-icon" />
          <input
            type="text"
            className="sidebar-search-input"
            placeholder="Rechercher dans les paramèt..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="sidebar-content">
        {/* Personnel */}
        <div className="sidebar-section-title">Personnel</div>
        
        <div
          className={`sidebar-item ${settingsTab === 'general' ? 'active' : ''}`}
          onClick={() => handleSelectTab('general')}
        >
          <Settings size={16} className="sidebar-item-icon" />
          <span>Général</span>
        </div>

        <div
          className={`sidebar-item ${settingsTab === 'profile' ? 'active' : ''}`}
          onClick={() => handleSelectTab('profile')}
        >
          <User size={16} className="sidebar-item-icon" />
          <span>Profil</span>
        </div>

        <div
          className={`sidebar-item ${settingsTab === 'theme' ? 'active' : ''}`}
          onClick={() => handleSelectTab('theme')}
        >
          <Sun size={16} className="sidebar-item-icon" />
          <span>Thème</span>
        </div>

        <div
          className={`sidebar-item ${settingsTab === 'voice' ? 'active' : ''}`}
          onClick={() => handleSelectTab('voice')}
        >
          <Mic size={16} className="sidebar-item-icon" />
          <span>Mode vocal</span>
        </div>

        <div
          className={`sidebar-item ${settingsTab === 'configuration' ? 'active' : ''}`}
          onClick={() => handleSelectTab('configuration')}
        >
          <Sliders size={16} className="sidebar-item-icon" />
          <span>Configuration</span>
        </div>

        <div
          className={`sidebar-item ${settingsTab === 'customization' ? 'active' : ''}`}
          onClick={() => handleSelectTab('customization')}
        >
          <Sliders size={16} className="sidebar-item-icon" />
          <span>Personnalisation</span>
        </div>

        <div
          className={`sidebar-item ${settingsTab === 'mascot' ? 'active' : ''}`}
          onClick={() => handleSelectTab('mascot')}
        >
          <Sparkles size={16} className="sidebar-item-icon" />
          <span>Mascottes</span>
        </div>

        <div
          className={`sidebar-item ${settingsTab === 'shortcuts' ? 'active' : ''}`}
          onClick={() => handleSelectTab('shortcuts')}
        >
          <Keyboard size={16} className="sidebar-item-icon" />
          <span>Raccourcis clavier</span>
        </div>

        <div
          className={`sidebar-item ${settingsTab === 'billing' ? 'active' : ''}`}
          onClick={() => handleSelectTab('billing')}
        >
          <CreditCard size={16} className="sidebar-item-icon" />
          <span>Utilisation et facturation</span>
        </div>

        <div
          className={`sidebar-item ${settingsTab === 'account' ? 'active' : ''}`}
          onClick={() => handleSelectTab('account')}
        >
          <User size={16} className="sidebar-item-icon" />
          <span style={{ flex: 1 }}>Compte</span>
          <ExternalLink size={13} style={{ color: 'var(--text-muted)' }} />
        </div>

        {/* Intégrations */}
        <div className="sidebar-section-title">Intégrations</div>

        <div
          className={`sidebar-item ${settingsTab === 'appshots' ? 'active' : ''}`}
          onClick={() => handleSelectTab('appshots')}
        >
          <Maximize2 size={16} className="sidebar-item-icon" />
          <span>Appshots</span>
        </div>

        <div
          className={`sidebar-item ${settingsTab === 'plugins_settings' ? 'active' : ''}`}
          onClick={() => handleSelectTab('plugins_settings')}
        >
          <Blocks size={16} className="sidebar-item-icon" />
          <span>Plugins</span>
        </div>

        <div
          className={`sidebar-item ${settingsTab === 'browser' ? 'active' : ''}`}
          onClick={() => handleSelectTab('browser')}
        >
          <Globe size={16} className="sidebar-item-icon" />
          <span>Navigateur</span>
        </div>

        <div
          className={`sidebar-item ${settingsTab === 'computer' ? 'active' : ''}`}
          onClick={() => handleSelectTab('computer')}
        >
          <Monitor size={16} className="sidebar-item-icon" />
          <span>Utilisation de l'ordinateur</span>
        </div>

        {/* Code */}
        <div className="sidebar-section-title">Code</div>

        <div
          className={`sidebar-item ${settingsTab === 'hooks' ? 'active' : ''}`}
          onClick={() => handleSelectTab('hooks')}
        >
          <Anchor size={16} className="sidebar-item-icon" />
          <span>Hooks</span>
        </div>

        <div
          className={`sidebar-item ${settingsTab === 'connections' ? 'active' : ''}`}
          onClick={() => handleSelectTab('connections')}
        >
          <Globe size={16} className="sidebar-item-icon" />
          <span>Connexions</span>
        </div>

        <div
          className={`sidebar-item ${settingsTab === 'git' ? 'active' : ''}`}
          onClick={() => handleSelectTab('git')}
        >
          <GitBranch size={16} className="sidebar-item-icon" />
          <span>Git</span>
        </div>

        <div
          className={`sidebar-item ${settingsTab === 'environments' ? 'active' : ''}`}
          onClick={() => handleSelectTab('environments')}
        >
          <Monitor size={16} className="sidebar-item-icon" />
          <span>Environnements</span>
        </div>

        <div
          className={`sidebar-item ${settingsTab === 'worktrees' ? 'active' : ''}`}
          onClick={() => handleSelectTab('worktrees')}
        >
          <GitFork size={16} className="sidebar-item-icon" />
          <span>Arbres de travail</span>
        </div>

        {/* Archives */}
        <div className="sidebar-section-title">Archives</div>

        <div
          className={`sidebar-item ${settingsTab === 'archived' ? 'active' : ''}`}
          onClick={() => handleSelectTab('archived')}
        >
          <Archive size={16} className="sidebar-item-icon" />
          <span>Tâches archivées</span>
        </div>
      </div>
    </aside>
  );
};

export default SettingsSidebar;
