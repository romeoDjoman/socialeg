import React from 'react';
import { Search } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function NewsSidebar() {
  const {
    newsArticles,
    activeNewsId,
    setActiveNewsId,
    newsCategoryFilter,
    setNewsCategoryFilter,
    sidebarWidth
  } = useApp();

  const categories = ['TOUS', 'LÉGISLATION', 'ÉCONOMIE & SOCIAL', 'ADMINISTRATION', 'FLASH INFO'];

  const filteredArticles = newsCategoryFilter === 'TOUS'
    ? newsArticles
    : newsArticles.filter(a => a.category === newsCategoryFilter);

  return (
    <div className="explorer-sidebar" style={{ width: `${sidebarWidth}px`, minWidth: `${sidebarWidth}px` }}>
      <div className="explorer-header">
        <span className="explorer-title">ACTUALITÉS JURIDIQUES</span>
      </div>

      {/* Barre de recherche */}
      <div className="sidebar-search-wrapper" style={{ padding: '8px 12px' }}>
        <Search size={14} className="sidebar-search-icon" />
        <input
          type="text"
          className="sidebar-search-input"
          placeholder="Rechercher une actualité..."
        />
      </div>

      {/* Filtres de catégories */}
      <div style={{ padding: '4px 12px 12px 12px', display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setNewsCategoryFilter(cat)}
            style={{
              padding: '3px 7px',
              fontSize: '10.5px',
              fontWeight: newsCategoryFilter === cat ? 700 : 500,
              borderRadius: '12px',
              backgroundColor: newsCategoryFilter === cat ? 'var(--accent-color)' : 'var(--bg-card-subtle)',
              color: newsCategoryFilter === cat ? 'white' : 'var(--text-secondary)',
              border: '1px solid var(--border-color)',
              cursor: 'pointer'
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Liste des cartes d'actualités unifiées */}
      <div className="sidebar-content" style={{ padding: '0 8px', flex: 1, overflowY: 'auto' }}>
        {filteredArticles.map((art) => {
          const isActive = activeNewsId === art.id;
          return (
            <div
              key={art.id}
              onClick={() => setActiveNewsId(art.id)}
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
                  {art.title}
                </span>
              </div>

              <span style={{ fontSize: '11.5px', color: 'var(--text-secondary)', lineHeight: '1.4', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                {art.excerpt}
              </span>

              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '4px', fontSize: '11px', color: 'var(--text-muted)' }}>
                <span style={{ fontWeight: 600, textTransform: 'uppercase' }}>{art.category}</span>
                <span>•</span>
                <span>{art.date}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
