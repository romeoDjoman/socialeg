import React from 'react';
import { Bookmark, FileText, Download } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function BoxSidebar() {
  const { openArticles, savedBookmarks, setActiveArticleId, sidebarWidth } = useApp();

  const savedList = openArticles.filter(a => savedBookmarks.includes(a.id));

  return (
    <div className="explorer-sidebar" style={{ width: `${sidebarWidth}px`, minWidth: `${sidebarWidth}px` }}>
      <div className="explorer-header">
        <span className="explorer-title">MA BOX & FAVORIS</span>
      </div>

      <div className="sidebar-content" style={{ padding: '8px' }}>
        <div className="sidebar-section-title">Articles Sauvegardés ({savedList.length})</div>

        {savedList.map(art => (
          <div
            key={art.id}
            className="sidebar-item"
            onClick={() => setActiveArticleId(art.id)}
          >
            <Bookmark size={15} color="#339CFF" style={{ flexShrink: 0 }} />
            <span style={{ fontSize: '12.5px', flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{art.name}</span>
          </div>
        ))}

        <div className="sidebar-section-title" style={{ marginTop: '20px' }}>Exportations PDF</div>
        <div className="sidebar-item">
          <Download size={15} style={{ flexShrink: 0 }} />
          <span style={{ fontSize: '12.5px' }}>Dossier Licenciement_2026.pdf</span>
        </div>
      </div>
    </div>
  );
}
