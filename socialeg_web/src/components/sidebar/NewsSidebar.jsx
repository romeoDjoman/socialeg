import React from 'react';
import { Search } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useNewsStore } from '../../store/useNewsStore';

export default function NewsSidebar() {
  const { sidebarWidth } = useApp();
  const { news, isLoading, activeNews, setActiveNews, categoryFilter, setCategoryFilter } = useNewsStore();

  const categories = ['TOUS', 'LÉGISLATION', 'ÉCONOMIE & SOCIAL', 'ADMINISTRATION', 'FLASH INFO'];

  const filteredArticles = categoryFilter === 'TOUS'
    ? news
    : news.filter(a => a.category === categoryFilter);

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
            onClick={() => setCategoryFilter(cat)}
            style={{
              padding: '3px 7px',
              fontSize: '10.5px',
              fontWeight: categoryFilter === cat ? 700 : 500,
              borderRadius: '12px',
              backgroundColor: categoryFilter === cat ? 'var(--accent-color)' : 'var(--bg-card-subtle)',
              color: categoryFilter === cat ? 'white' : 'var(--text-secondary)',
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
        {isLoading ? (
          Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="animate-pulse sidebar-item" style={{ flexDirection: 'column', alignItems: 'flex-start', padding: '8px 10px', marginBottom: '6px', borderRadius: '6px', border: '1px solid var(--border-color-subtle)' }}>
              <div className="h-4 w-3/4 bg-gray-200 dark:bg-gray-700 rounded mb-2"></div>
              <div className="h-3 w-full bg-gray-200 dark:bg-gray-700 rounded mb-1"></div>
              <div className="h-3 w-1/2 bg-gray-200 dark:bg-gray-700 rounded mt-2"></div>
            </div>
          ))
        ) : (
          filteredArticles.map((art) => {
            const isActive = activeNews?.id === art.id;
            return (
              <div
                key={art.id}
                onClick={() => setActiveNews(art)}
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
                  {art.excerpt || (art.content ? art.content.substring(0, 80) + '...' : '')}
                </span>

                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '4px', fontSize: '11px', color: 'var(--text-muted)' }}>
                  <span style={{ fontWeight: 600, textTransform: 'uppercase' }}>{art.category}</span>
                  {(art.date || art.published_at) && <span>•</span>}
                  <span>{art.date || art.published_at}</span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
