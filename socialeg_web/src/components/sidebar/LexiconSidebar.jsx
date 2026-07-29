import React, { useState } from 'react';
import { Search, BookMarked } from 'lucide-react';
import { useApp, lexiconTerms } from '../../context/AppContext';

export default function LexiconSidebar() {
  const { sidebarWidth } = useApp();
  const [query, setQuery] = useState('');

  const filtered = lexiconTerms.filter(t => t.term.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="explorer-sidebar" style={{ width: `${sidebarWidth}px`, minWidth: `${sidebarWidth}px` }}>
      <div className="explorer-header">
        <span className="explorer-title">LEXIQUE JURIDIQUE A-Z</span>
      </div>

      <div className="sidebar-search-wrapper" style={{ padding: '8px 12px' }}>
        <Search size={14} className="sidebar-search-icon" />
        <input
          type="text"
          className="sidebar-search-input"
          placeholder="Rechercher une définition..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="sidebar-content" style={{ padding: '8px' }}>
        {filtered.map((t, idx) => (
          <div key={idx} className="sidebar-item" style={{ flexDirection: 'column', alignItems: 'flex-start', padding: '8px' }}>
            <span style={{ fontWeight: 600, fontSize: '13px', color: 'var(--accent-color)' }}>{t.term}</span>
            <span style={{ fontSize: '11.5px', color: 'var(--text-secondary)', marginTop: '2px', lineHeight: '1.4' }}>{t.def}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
