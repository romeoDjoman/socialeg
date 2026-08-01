import React, { useEffect } from 'react';
import { Bookmark, Download, Sparkles, FileText, X, BookOpen, Share2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Breadcrumb from '../ui/Breadcrumb';
import { useDocumentStore } from '../../store/useDocumentStore';
import { useBoxStore } from '../../store/useBoxStore';

export default function LegalReaderView() {
  const { openArticles, activeArticleId, setActiveArticleId, closeArticle, setActiveActivity, activeSectionId } = useApp();
  const { currentDocument, loadDocument, isLoading } = useDocumentStore();
  const { toggleFavorite, isFavorited } = useBoxStore();

  useEffect(() => {
    if (activeArticleId) {
      loadDocument(activeArticleId);
    }
  }, [activeArticleId, loadDocument]);

  if (openArticles.length === 0) {
    return (
      <div className="code-editor-container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', padding: '40px', textAlign: 'center' }}>
        <BookOpen size={48} color="var(--accent-color)" style={{ opacity: 0.5, marginBottom: '16px' }} />
        <h2 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px' }}>
          Aucun document juridique ouvert
        </h2>
        <p style={{ fontSize: '13px', color: 'var(--text-secondary)', maxWidth: '420px', lineHeight: 1.5 }}>
          Sélectionnez un domaine juridique dans le panneau gauche puis cliquez (ou double-cliquez) sur un document pour l'ouvrir dans un onglet (jusqu'à 50 onglets).
        </p>
      </div>
    );
  }

  const activeDoc = openArticles.find(a => a.id === activeArticleId) || openArticles[0];
  
  // Le document affiché est soit celui de l'API (s'il est chargé), soit la donnée mockée locale
  const displayDoc = currentDocument || activeDoc;
  const isBookmarked = displayDoc ? isFavorited('document', displayDoc.id) : false;

  return (
    <div className="code-editor-container" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* RÈGLE 2 : Barre d'onglets portant le Titre du Document Niveau 2 */}
      <div className="editor-tabs-bar">
        <div className="editor-tabs-scroll">
          {openArticles.map(doc => {
            const docTitle = doc.title || doc.name || doc.code;
            return (
              <div
                key={doc.id}
                className={`editor-tab-item ${activeArticleId === doc.id ? 'active' : ''}`}
                onClick={() => setActiveArticleId(doc.id)}
                title={docTitle}
              >
                <FileText size={14} className="tab-file-icon" color="var(--accent-color)" />
                <span className="tab-file-name" style={{ maxWidth: '220px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontWeight: 600 }}>
                  {docTitle}
                </span>
                <button
                  className="tab-close-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    closeArticle(doc.id);
                  }}
                  title="Fermer cet onglet"
                >
                  <X size={12} />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* RÈGLE 1 : Fil d'Ariane strictement limité au Niveau 2 (Textes officiels > Domaine > Titre Document) */}
      <Breadcrumb />

      {/* Zone de lecture principale du Document de Niveau 2 */}
      <div className="editor-main-body" style={{ flex: 1, overflowY: 'auto', padding: '32px 24px 80px 24px' }}>
        <div style={{ maxWidth: '720px', margin: '0 auto', width: '100%' }}>
          <h1 style={{ fontSize: '24px', fontWeight: 800, marginBottom: '8px', color: 'var(--text-primary)', lineHeight: 1.3 }}>
            {displayDoc?.title || displayDoc?.name}
          </h1>
          
          {displayDoc?.subtitle && (
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '24px', paddingBottom: '16px', borderBottom: '1px solid var(--border-color-subtle)' }}>
              {displayDoc.subtitle}
            </p>
          )}

          {/* Sections autonomes ancrées du Document */}
          {displayDoc?.sections && displayDoc.sections.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {displayDoc.sections.map((sec) => (
                <div
                  key={sec.id}
                  id={sec.id}
                  style={{
                    scrollMarginTop: '20px',
                    padding: '16px',
                    borderRadius: '8px',
                    backgroundColor: activeSectionId === sec.id ? 'var(--accent-light)' : 'transparent',
                    border: activeSectionId === sec.id ? '1px solid var(--accent-color)' : '1px solid transparent',
                    transition: 'background-color 0.2s ease, border-color 0.2s ease'
                  }}
                >
                  <h3 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <FileText size={16} color="var(--accent-color)" />
                    {sec.title}
                  </h3>
                  <div style={{ whiteSpace: 'pre-wrap', lineHeight: 1.8, fontSize: '14px', color: 'var(--text-primary)', fontFamily: 'Inter, -apple-system, sans-serif' }}>
                    {sec.content}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ whiteSpace: 'pre-wrap', lineHeight: 1.8, fontSize: '14px', color: 'var(--text-primary)', fontFamily: 'Inter, -apple-system, sans-serif' }}>
              {displayDoc?.content}
            </div>
          )}
        </div>
      </div>

      {/* Boîte à Outils Flottante Ancrée en Bas de la Fenêtre (Style Dock / Jeu) */}
      <div style={{
        position: 'absolute',
        bottom: '24px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 30,
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        padding: '6px 12px',
        backgroundColor: 'var(--bg-card)',
        border: '1px solid var(--border-color)',
        borderRadius: '30px',
        boxShadow: 'var(--shadow-md)',
        backdropFilter: 'blur(12px)'
      }}>
        <button
          className="profile-top-btn"
          onClick={() => displayDoc && toggleFavorite('document', displayDoc.id)}
          title="Sauvegarder dans Ma Box"
          style={{ borderRadius: '20px', padding: '6px 12px', fontSize: '12px', gap: '6px' }}
        >
          <Bookmark size={14} fill={isBookmarked ? 'var(--accent-color)' : 'none'} color={isBookmarked ? 'var(--accent-color)' : 'currentColor'} />
          <span>{isBookmarked ? 'Favori' : 'Mettre en favori'}</span>
        </button>

        <div style={{ width: '1px', height: '18px', backgroundColor: 'var(--border-color)' }} />

        <button
          className="profile-top-btn"
          title="Télécharger en PDF"
          style={{ borderRadius: '20px', padding: '6px 12px', fontSize: '12px', gap: '6px' }}
        >
          <Download size={14} />
          <span>Exporter PDF</span>
        </button>

        <div style={{ width: '1px', height: '18px', backgroundColor: 'var(--border-color)' }} />

        <button
          className="profile-top-btn"
          title="Partager cet article"
          style={{ borderRadius: '20px', padding: '6px 12px', fontSize: '12px', gap: '6px' }}
        >
          <Share2 size={14} />
          <span>Partager</span>
        </button>

        <div style={{ width: '1px', height: '18px', backgroundColor: 'var(--border-color)' }} />

        <button
          className="profile-top-btn"
          style={{
            backgroundColor: 'var(--accent-color)',
            color: 'white',
            border: 'none',
            borderRadius: '20px',
            padding: '6px 14px',
            fontSize: '12px',
            fontWeight: 600,
            boxShadow: '0 2px 8px rgba(37, 99, 235, 0.25)'
          }}
          onClick={() => setActiveActivity('task')}
          title="Analyser ce document avec l'Assistant IA"
        >
          <Sparkles size={14} />
          <span>Analyser avec IA</span>
        </button>
      </div>
    </div>
  );
}
