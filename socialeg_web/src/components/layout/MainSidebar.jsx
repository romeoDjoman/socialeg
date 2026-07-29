import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  SquarePen,
  GitPullRequest,
  Clock,
  Blocks,
  Search,
  ChevronDown,
  HelpCircle
} from 'lucide-react';

const MainSidebar = () => {
  const { mainTab, setMainTab, sidebarWidth } = useApp();

  return (
    <aside className="sidebar" style={{ width: `${sidebarWidth}px`, minWidth: `${sidebarWidth}px` }}>
      <div className="sidebar-header" style={{ paddingTop: '12px' }}>
        <div className="sidebar-top-bar">
          <div className="sidebar-app-select">
            <span>Codex</span>
            <ChevronDown size={14} style={{ marginLeft: '4px' }} />
          </div>
          <button className="icon-button" title="Rechercher">
            <Search size={16} />
          </button>
        </div>
      </div>

      <div className="sidebar-content">
        <div
          className={`sidebar-item ${mainTab === 'task' ? 'active' : ''}`}
          onClick={() => setMainTab('task')}
        >
          <SquarePen size={17} className="sidebar-item-icon" />
          <span>Nouvelle tâche</span>
        </div>

        <div
          className={`sidebar-item ${mainTab === 'prs' ? 'active' : ''}`}
          onClick={() => setMainTab('prs')}
        >
          <GitPullRequest size={17} className="sidebar-item-icon" />
          <span>Pull requests</span>
        </div>

        <div
          className={`sidebar-item ${mainTab === 'scheduled' ? 'active' : ''}`}
          onClick={() => setMainTab('scheduled')}
        >
          <Clock size={17} className="sidebar-item-icon" />
          <span>Planifié</span>
        </div>

        <div
          className={`sidebar-item ${mainTab === 'plugins' ? 'active' : ''}`}
          onClick={() => setMainTab('plugins')}
        >
          <Blocks size={17} className="sidebar-item-icon" />
          <span>Plugins</span>
        </div>

        {/* Projets Section */}
        <div className="sidebar-section-title">Projets</div>
        <div className="sidebar-item disabled" style={{ opacity: 0.5, cursor: 'default' }}>
          <span style={{ fontSize: '13px' }}>Aucun projet</span>
        </div>

        {/* Récents Section */}
        <div className="sidebar-section-title">Récents</div>
        <div className="sidebar-item">
          <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>Suivi des relances</span>
          <HelpCircle size={14} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
        </div>

        <div className="sidebar-item">
          <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>Brief quotidien</span>
          <HelpCircle size={14} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
        </div>
      </div>
    </aside>
  );
};

export default MainSidebar;
