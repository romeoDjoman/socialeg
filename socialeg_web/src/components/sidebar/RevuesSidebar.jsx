import React from 'react';
import { Search, Library, FileText, ChevronRight } from 'lucide-react';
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

      <div className="explorer-tree" style={{ padding: '0 8px' }}>
        {revuesArticles.map((rev) => {
          const isActive = activeRevueId === rev.id;
          return (
            <div
              key={rev.id}
              onClick={() => setActiveRevueId(rev.id)}
              className={`settings-card ${isActive ? 'active' : ''}`}
              style={{
                padding: '10px 12px',
                marginBottom: '8px',
                cursor: 'pointer',
                borderColor: isActive ? 'var(--accent-color)' : 'var(--border-color)',
                backgroundColor: isActive ? 'var(--bg-card-hover)' : 'var(--bg-card)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                <Library size={13} color="var(--accent-color)" />
                <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--accent-color)' }}>
                  {rev.domain}
                </span>
              </div>
              <h4 style={{ fontSize: '12.5px', fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1.3, marginBottom: '4px' }}>
                {rev.title}
              </h4>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10.5px', color: 'var(--text-muted)' }}>
                <span>Par {rev.author}</span>
                <span>{rev.readTime}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
