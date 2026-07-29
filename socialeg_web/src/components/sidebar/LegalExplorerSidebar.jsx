import React, { useRef } from 'react';
import { Search, Briefcase, Shield, ArrowLeft, ChevronRight, Scale, BookOpen, FileText } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function LegalExplorerSidebar() {
  const {
    legalDomains,
    selectedDomain,
    setSelectedDomain,
    selectedCategory,
    setSelectedCategory,
    openArticles,
    openOrReplaceArticleInTab,
    openNewArticleTab,
    activeArticleId,
    setActiveArticleId,
    sidebarWidth
  } = useApp();

  const clickTimeoutRef = useRef(null);

  const handleCardClick = (docId) => {
    if (clickTimeoutRef.current) {
      clearTimeout(clickTimeoutRef.current);
      clickTimeoutRef.current = null;
      // Double clic : Ouvre un NOUVEL onglet épinglé
      openNewArticleTab(docId);
    } else {
      clickTimeoutRef.current = setTimeout(() => {
        clickTimeoutRef.current = null;
        // Clic simple : Remplace le contenu de l'onglet ACTIF
        openOrReplaceArticleInTab(docId);
      }, 230);
    }
  };

  const domainObj = legalDomains.find(d => d.id === selectedDomain);

  // Sample texts per domain
  const domainDocuments = {
    travail: [
      {
        id: 'art-l1234-9',
        title: 'Code du Travail Ivoirien',
        subtitle: 'Loi n° 2015-532 du 20 juillet 2015',
        type: 'CODE',
        badgeColor: 'var(--accent-color)',
        count: '432 Articles'
      },
      {
        id: 'art-l1237-13',
        title: 'Rupture Conventionnelle',
        subtitle: 'Procédure & Homologation Ministérielle',
        type: 'LOI',
        badgeColor: '#10B981',
        count: '15 Articles'
      },
      {
        id: 'conv-syntec',
        title: 'Convention Collective (CCIB)',
        subtitle: 'Accord Interprofessionnel National',
        type: 'CONVENTION',
        badgeColor: '#F59E0B',
        count: '78 Articles'
      },
      {
        id: 'decret-duree-travail',
        title: 'Décret sur la Durée du Travail',
        subtitle: 'Heures supplémentaires & repos hebdomadaire',
        type: 'DÉCRET',
        badgeColor: '#8B5CF6',
        count: '34 Articles'
      }
    ],
    prevoyance: [
      {
        id: 'cnps-retraite',
        title: 'Code de Prévoyance Sociale',
        subtitle: 'Loi n° 99-477 modifiée',
        type: 'CODE',
        badgeColor: '#10B981',
        count: '215 Articles'
      },
      {
        id: 'decret-cotisations',
        title: 'Décret Cotisations CNPS & BRC',
        subtitle: 'Téléservice e-CNPS & Plafonds',
        type: 'DÉCRET',
        badgeColor: '#8B5CF6',
        count: '42 Textes'
      },
      {
        id: 'arrete-accidents',
        title: 'Arrêté Accidents du Travail',
        subtitle: 'Tarification des risques & indemnisation',
        type: 'ARRÊTÉ',
        badgeColor: '#EC4899',
        count: '18 Articles'
      }
    ]
  };

  const categoriesList = ['TOUT', 'CODE', 'LOI', 'DÉCRET', 'CONVENTION', 'ARRÊTÉ'];

  const currentDocs = selectedDomain ? (domainDocuments[selectedDomain] || []) : [];
  const filteredDocs = selectedCategory === 'TOUT'
    ? currentDocs
    : currentDocs.filter(d => d.type === selectedCategory);

  return (
    <div
      className="explorer-sidebar"
      style={{
        width: `${sidebarWidth}px`,
        minWidth: `${sidebarWidth}px`,
        overflow: 'hidden',
        position: 'relative'
      }}
    >
      {/* Container de glissement (Slide Container) */}
      <div
        className="explorer-slider"
        style={{
          display: 'flex',
          width: '200%',
          height: '100%',
          transform: selectedDomain ? 'translateX(-50%)' : 'translateX(0%)',
          transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
        }}
      >
        {/* NIVEAU 1 : Domaines (Droit du travail & Droit de prévoyance) */}
        <div style={{ width: '50%', height: '100%', display: 'flex', flexDirection: 'column', boxSizing: 'border-box' }}>
          <div className="explorer-header">
            <span className="explorer-title">DOMAINES JURIDIQUES</span>
          </div>

          <div className="sidebar-search-wrapper" style={{ padding: '8px 12px' }}>
            <Search size={14} className="sidebar-search-icon" />
            <input
              type="text"
              className="sidebar-search-input"
              placeholder="Rechercher un domaine..."
            />
          </div>

          <div style={{ padding: '8px 12px', flex: 1, overflowY: 'auto' }}>
            <p style={{ fontSize: '11.5px', color: 'var(--text-muted)', marginBottom: '12px', lineHeight: 1.4 }}>
              Sélectionnez un domaine pour accéder aux textes officiels, codes et décrets d'application.
            </p>

            {legalDomains.map((dom) => (
              <div
                key={dom.id}
                onClick={() => {
                  setSelectedDomain(dom.id);
                  setSelectedCategory('TOUT');
                }}
                className="settings-card"
                style={{
                  padding: '14px',
                  marginBottom: '10px',
                  cursor: 'pointer',
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-color)',
                  transition: 'all 0.15s ease'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '8px',
                      backgroundColor: `${dom.color}15`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      {dom.icon === 'briefcase' ? (
                        <Briefcase size={16} color={dom.color} />
                      ) : (
                        <Shield size={16} color={dom.color} />
                      )}
                    </div>
                    <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-primary)' }}>
                      {dom.name}
                    </span>
                  </div>
                  <ChevronRight size={16} color="var(--text-muted)" />
                </div>

                <p style={{ fontSize: '11.5px', color: 'var(--text-secondary)', lineHeight: 1.4, marginBottom: '8px' }}>
                  {dom.description}
                </p>

                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <span style={{ fontSize: '10.5px', fontWeight: 600, color: dom.color }}>
                    {dom.documentsCount} Documents →
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* NIVEAU 2 : Textes du Domaine Sélectionné (Glissement Droite -> Gauche) */}
        <div style={{ width: '50%', height: '100%', display: 'flex', flexDirection: 'column', boxSizing: 'border-box' }}>
          <div className="explorer-header" style={{ padding: '8px 12px' }}>
            <button
              onClick={() => setSelectedDomain(null)}
              className="profile-top-btn"
              style={{
                backgroundColor: 'transparent',
                border: 'none',
                padding: '2px 6px',
                color: 'var(--accent-color)',
                fontSize: '12px',
                fontWeight: 600
              }}
            >
              <ArrowLeft size={14} />
              <span>Domaines</span>
            </button>
            <span className="explorer-title" style={{ fontSize: '11px' }}>
              {domainObj?.name}
            </span>
          </div>

          {/* Recherche dans le domaine */}
          <div className="sidebar-search-wrapper" style={{ padding: '8px 12px' }}>
            <Search size={14} className="sidebar-search-icon" />
            <input
              type="text"
              className="sidebar-search-input"
              placeholder={`Rechercher dans ${domainObj?.name || 'ce domaine'}...`}
            />
          </div>

          {/* Filtres de catégories (CODE, LOI, DÉCRET, CONVENTION) */}
          <div style={{ padding: '4px 12px 10px 12px', display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
            {categoriesList.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                style={{
                  padding: '3px 7px',
                  fontSize: '10.5px',
                  fontWeight: selectedCategory === cat ? 700 : 500,
                  borderRadius: '12px',
                  backgroundColor: selectedCategory === cat ? 'var(--accent-color)' : 'var(--bg-card-subtle)',
                  color: selectedCategory === cat ? 'white' : 'var(--text-secondary)',
                  border: '1px solid var(--border-color)',
                  cursor: 'pointer'
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Liste des cartes de textes officiels (Style identique à l'onglet Lexique Juridique) */}
          <div className="sidebar-content" style={{ padding: '0 8px', flex: 1, overflowY: 'auto' }}>
            {filteredDocs.map((doc) => {
              const isActive = activeArticleId === doc.id;
              return (
                <div
                  key={doc.id}
                  onClick={() => handleCardClick(doc.id)}
                  className={`sidebar-item ${isActive ? 'active' : ''}`}
                  style={{
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    padding: '8px 10px',
                    marginBottom: '6px',
                    borderRadius: '6px',
                    cursor: 'pointer'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', marginBottom: '2px' }}>
                    <span style={{ fontWeight: 600, fontSize: '13px', color: isActive ? 'var(--text-primary)' : 'var(--accent-color)' }}>
                      {doc.title}
                    </span>
                    <span style={{
                      fontSize: '9.5px',
                      fontWeight: 700,
                      padding: '2px 5px',
                      borderRadius: '4px',
                      backgroundColor: 'var(--bg-card-subtle)',
                      color: doc.badgeColor,
                      textTransform: 'uppercase',
                      letterSpacing: '0.3px',
                      border: '1px solid var(--border-color)'
                    }}>
                      {doc.type}
                    </span>
                  </div>

                  <span style={{ fontSize: '11.5px', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
                    {doc.subtitle}
                  </span>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px', fontSize: '10.5px', color: 'var(--text-muted)' }}>
                    <span>{doc.count}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
