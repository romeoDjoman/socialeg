import React from 'react';
import { Search, Scale, BookOpen, ShieldCheck, FileText, ChevronRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function LegalExplorerSidebar() {
  const { openArticles, activeArticleId, setActiveArticleId, sidebarWidth } = useApp();

  const legalCollections = [
    {
      id: 'art-l1234-9',
      title: 'Code du Travail Ivoirien',
      subtitle: 'Loi n° 2015-532 du 20 juillet 2015',
      category: 'CODE OFFICIEL',
      badgeColor: 'var(--accent-color)',
      count: '432 Articles',
      code: 'Code du Travail'
    },
    {
      id: 'art-l1237-13',
      title: 'Rupture Conventionnelle',
      subtitle: 'Règles & Homologation Ministérielle',
      category: 'DISPOSITIF LÉGAL',
      badgeColor: '#10B981',
      count: '15 Articles',
      code: 'Code du Travail'
    },
    {
      id: 'conv-syntec',
      title: 'Convention Collective (CCIB)',
      subtitle: 'Accord Interprofessionnel National',
      category: 'CONVENTION',
      badgeColor: '#F59E0B',
      count: '78 Articles',
      code: 'Conventions Collectives'
    },
    {
      id: 'decrets-smig',
      title: 'Décrets & Arrêtés d\'Application',
      subtitle: 'SMIG, Régimes CNPS & Horaires',
      category: 'RÈGLEMENTS',
      badgeColor: '#8B5CF6',
      count: '125 Textes',
      code: 'Décrets'
    }
  ];

  return (
    <div className="explorer-sidebar" style={{ width: `${sidebarWidth}px`, minWidth: `${sidebarWidth}px` }}>
      <div className="explorer-header">
        <span className="explorer-title">TEXTES OFFICIELS</span>
      </div>

      {/* Barre de recherche */}
      <div className="sidebar-search-wrapper" style={{ padding: '8px 12px' }}>
        <Search size={14} className="sidebar-search-icon" />
        <input
          type="text"
          className="sidebar-search-input"
          placeholder="Rechercher un code, loi ou décret..."
        />
      </div>

      {/* Cartes des textes officiels */}
      <div className="explorer-tree" style={{ padding: '0 8px' }}>
        {legalCollections.map((doc) => {
          const isActive = activeArticleId === doc.id;
          return (
            <div
              key={doc.id}
              onClick={() => setActiveArticleId(doc.id)}
              className={`settings-card ${isActive ? 'active' : ''}`}
              style={{
                padding: '12px',
                marginBottom: '8px',
                cursor: 'pointer',
                borderColor: isActive ? 'var(--accent-color)' : 'var(--border-color)',
                backgroundColor: isActive ? 'var(--bg-card-hover)' : 'var(--bg-card)',
                transition: 'all 0.15s ease'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                <span style={{
                  fontSize: '10px',
                  fontWeight: 700,
                  padding: '2px 6px',
                  borderRadius: '4px',
                  backgroundColor: 'var(--bg-card-subtle)',
                  color: doc.badgeColor,
                  textTransform: 'uppercase',
                  letterSpacing: '0.3px',
                  border: '1px solid var(--border-color)'
                }}>
                  {doc.category}
                </span>
                <span style={{ fontSize: '10.5px', color: 'var(--text-muted)' }}>{doc.count}</span>
              </div>

              <h4 style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1.3, marginBottom: '4px' }}>
                {doc.title}
              </h4>
              
              <p style={{ fontSize: '11.5px', color: 'var(--text-secondary)', lineHeight: 1.3 }}>
                {doc.subtitle}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
