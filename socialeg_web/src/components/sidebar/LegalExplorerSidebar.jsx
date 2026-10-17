import React, { useRef, useState, useEffect } from 'react';
import { Search, Briefcase, Shield, ArrowLeft, ChevronRight, Scale, BookOpen, FileText } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useDocumentStore } from '../../store/useDocumentStore';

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

  const { documents, fetchDocuments, isFetchingList } = useDocumentStore();
  const clickTimeoutRef = useRef(null);

  useEffect(() => {
    if (documents.length === 0) {
      fetchDocuments();
    }
  }, [fetchDocuments, documents.length]);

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

  const categoriesList = ['TOUT', 'CODE', 'LOI', 'DÉCRET', 'CONVENTION', 'ARRÊTÉ'];

  // Documents de Niveau 2 filtrés dynamiquement pour le domaine sélectionné
  const currentDocs = selectedDomain
    ? documents.filter(d => d.domain?.id === selectedDomain || d.domain_id === selectedDomain || d.domainId === selectedDomain)
    : [];

  const filteredDocs = selectedCategory === 'TOUT'
    ? currentDocs
    : currentDocs.filter(d => (d.type && d.type.toUpperCase() === selectedCategory) || (d.category && d.category.toUpperCase() === selectedCategory));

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
                className="sidebar-item"
                style={{
                  flexDirection: 'column',
                  alignItems: 'stretch',
                  padding: '16px',
                  marginBottom: '10px',
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '16px',
                  cursor: 'pointer',
                  boxShadow: 'var(--shadow-sm)',
                  transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--bg-card-hover)';
                  e.currentTarget.style.transform = 'translateY(-1px)';
                  e.currentTarget.style.borderColor = 'rgba(59, 130, 246, 0.35)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-md)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--bg-card)';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.borderColor = 'var(--border-color)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '10px',
                      backgroundColor: `${dom.color}15`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      {dom.icon === 'briefcase' ? (
                        <Briefcase size={18} color={dom.color} />
                      ) : (
                        <Shield size={18} color={dom.color} />
                      )}
                    </div>
                    <span style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)', fontFamily: 'var(--rev-font-display, "Plus Jakarta Sans")' }}>
                      {dom.name}
                    </span>
                  </div>
                  <ChevronRight size={16} color="var(--text-muted)" />
                </div>

                <p style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.45, margin: '4px 0 10px 0' }}>
                  {dom.description}
                </p>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ 
                    fontSize: '10.5px', 
                    fontWeight: 700, 
                    padding: '2px 8px', 
                    borderRadius: '9999px', 
                    backgroundColor: 'var(--badge-bg)', 
                    color: 'var(--text-muted)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em'
                  }}>
                    {dom.documentsCount} TEXTES
                  </span>
                  <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--accent-color)' }}>
                    Explorer →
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
            {isFetchingList ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="animate-pulse flex flex-col gap-2 p-3 border border-[var(--border-color-subtle)] rounded-md">
                    <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
                    <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-full"></div>
                    <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/4 mt-2"></div>
                  </div>
                ))}
              </div>
            ) : (
              filteredDocs.map((doc) => {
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
                      border: '1px solid var(--border-color-subtle)',
                      cursor: 'pointer'
                    }}
                  >
                    <div style={{ width: '100%', marginBottom: '2px' }}>
                      <span style={{ fontWeight: 600, fontSize: '13px', color: isActive ? 'var(--text-primary)' : 'var(--accent-color)' }}>
                        {doc.title}
                      </span>
                    </div>

                    <span style={{ fontSize: '11.5px', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
                      {doc.subtitle}
                    </span>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '4px', fontSize: '11px', color: 'var(--text-muted)' }}>
                      <span style={{ fontWeight: 600, textTransform: 'uppercase' }}>{doc.category || doc.type}</span>
                      <span>•</span>
                      <span>{doc.count || '0'} articles</span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
