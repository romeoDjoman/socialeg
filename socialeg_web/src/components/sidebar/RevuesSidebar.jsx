import React from 'react';
import { Search } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function RevuesSidebar() {
  const {
    revuesArticles,
    activeRevueId,
    setActiveRevueId,
    sidebarWidth
  } = useApp();

  return (
    <div className="explorer-sidebar" style={{ width: `${sidebarWidth}px`, minWidth: `${sidebarWidth}px` }}>
      <div className="explorer-header">
        <span className="explorer-title">REVUES & DOCTRINE</span>
      </div>

      <div className="sidebar-search-wrapper" style={{ padding: '8px 12px' }}>
        <Search size={14} className="sidebar-search-icon" />
        <input
          type="text"
          className="sidebar-search-input"
          placeholder="Rechercher une analyse..."
        />
      </div>

      <div className="sidebar-content" style={{ padding: '0 8px', flex: 1, overflowY: 'auto' }}>
        {revuesArticles.map((rev) => {
          const isActive = activeRevueId === rev.id;
          return (
            <div
              key={rev.id}
              onClick={() => setActiveRevueId(rev.id)}
              className={`sidebar-item ${isActive ? 'active' : ''}`}
              style={{
                flexDirection: 'column',
                alignItems: 'flex-start',
                padding: '8px 10px',
                marginBottom: '6px',
                borderRadius: '6px',
                border: '1px solid var(--border-color-subtle)',
                cursor: 'pointer'
              }}
            >
              <div style={{ width: '100%', marginBottom: '2px' }}>
                <span style={{ fontWeight: 600, fontSize: '13px', color: isActive ? 'var(--text-primary)' : 'var(--accent-color)' }}>
                  {rev.title}
                </span>
              </div>

              <span style={{ fontSize: '11.5px', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
                {rev.summary || `Analyse juridique complète par ${rev.author}.`}
              </span>

              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '4px', fontSize: '11px', color: 'var(--text-muted)' }}>
                <span style={{ fontWeight: 600, textTransform: 'uppercase' }}>{rev.domain}</span>
                <span>•</span>
                <span>{rev.readTime}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
