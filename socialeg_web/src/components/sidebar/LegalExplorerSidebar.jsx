import React from 'react';
import { ChevronDown, FolderOpen, FileText, Search, Plus } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function LegalExplorerSidebar() {
  const { openArticles, activeArticleId, setActiveArticleId, sidebarWidth } = useApp();

  return (
    <div className="explorer-sidebar" style={{ width: `${sidebarWidth}px`, minWidth: `${sidebarWidth}px` }}>
      <div className="explorer-header">
        <span className="explorer-title">EXPLORATEUR JURIDIQUE</span>
        <div className="explorer-actions">
          <button className="icon-button" title="Ajouter une note"><Plus size={14} /></button>
        </div>
      </div>

      <div className="sidebar-search-wrapper" style={{ padding: '8px 12px' }}>
        <Search size={14} className="sidebar-search-icon" />
        <input
          type="text"
          className="sidebar-search-input"
          placeholder="Rechercher un article de loi..."
        />
      </div>

      <div className="explorer-tree">
        {/* Code du travail */}
        <div className="tree-folder-group">
          <div className="tree-node folder">
            <ChevronDown size={14} />
            <FolderOpen size={15} className="folder-icon" />
            <span>Code du Travail</span>
          </div>

          <div className="tree-children">
            {openArticles.filter(a => a.code === 'Code du Travail').map(art => (
              <div
                key={art.id}
                className={`tree-node file ${activeArticleId === art.id ? 'active' : ''}`}
                onClick={() => setActiveArticleId(art.id)}
              >
                <FileText size={14} className="file-icon" />
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{art.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Conventions Collectives */}
        <div className="tree-folder-group">
          <div className="tree-node folder">
            <ChevronDown size={14} />
            <FolderOpen size={15} className="folder-icon" />
            <span>Conventions Collectives</span>
          </div>

          <div className="tree-children">
            {openArticles.filter(a => a.code === 'Conventions Collectives').map(art => (
              <div
                key={art.id}
                className={`tree-node file ${activeArticleId === art.id ? 'active' : ''}`}
                onClick={() => setActiveArticleId(art.id)}
              >
                <FileText size={14} className="file-icon" />
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{art.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Fiches Pratiques */}
        <div className="tree-folder-group">
          <div className="tree-node folder">
            <ChevronDown size={14} />
            <FolderOpen size={15} className="folder-icon" style={{ color: '#339CFF' }} />
            <span>Fiches Pratiques RH</span>
          </div>
        </div>
      </div>
    </div>
  );
}
