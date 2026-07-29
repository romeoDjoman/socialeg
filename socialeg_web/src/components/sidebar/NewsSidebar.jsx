import React from 'react';
import { Search, Filter, Newspaper, Tag, Calendar } from 'lucide-react';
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
      <div style={{ padding: '4px 12px 12px 12px', display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setNewsCategoryFilter(cat)}
            className={`profile-top-btn ${newsCategoryFilter === cat ? 'active' : ''}`}
            style={{
              padding: '3px 8px',
              fontSize: '11px',
              borderRadius: '12px',
              backgroundColor: newsCategoryFilter === cat ? 'var(--accent-color)' : 'var(--bg-card-subtle)',
              color: newsCategoryFilter === cat ? 'white' : 'var(--text-secondary)',
              border: '1px solid var(--border-color)'
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Liste des actualités */}
      <div className="explorer-tree" style={{ padding: '0 8px' }}>
        {filteredArticles.map((art) => {
          const isActive = activeNewsId === art.id;
          return (
            <div
              key={art.id}
              onClick={() => setActiveNewsId(art.id)}
              className={`settings-card ${isActive ? 'active' : ''}`}
              style={{
                padding: '10px 12px',
                marginBottom: '8px',
                cursor: 'pointer',
                borderColor: isActive ? 'var(--accent-color)' : 'var(--border-color)',
                backgroundColor: isActive ? 'var(--bg-card-hover)' : 'var(--bg-card)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                <span style={{
                  fontSize: '10.5px',
                  fontWeight: 700,
                  color: 'var(--accent-color)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.3px'
                }}>
                  {art.category}
                </span>
                <span style={{ fontSize: '10.5px', color: 'var(--text-muted)' }}>{art.date}</span>
              </div>
              <h4 style={{ fontSize: '12.5px', fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1.3, marginBottom: '4px' }}>
                {art.title}
              </h4>
              <p style={{ fontSize: '11.5px', color: 'var(--text-secondary)', lineHeight: 1.3, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                {art.excerpt}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
