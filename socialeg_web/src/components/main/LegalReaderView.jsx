import React from 'react';
import { ChevronRight, Bookmark, Download, Sparkles, FileText, X, BookOpen } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function LegalReaderView() {
  const { openArticles, activeArticleId, setActiveArticleId, closeArticle, savedBookmarks, toggleBookmark, setActiveActivity } = useApp();

  if (openArticles.length === 0) {
    return (
      <div className="code-editor-container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', padding: '40px', textAlign: 'center' }}>
        <BookOpen size={48} color="var(--accent-color)" style={{ opacity: 0.5, marginBottom: '16px' }} />
        <h2 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px' }}>
          Aucun texte officiel ouvert
        </h2>
        <p style={{ fontSize: '13px', color: 'var(--text-secondary)', maxWidth: '420px', lineHeight: 1.5 }}>
          Sélectionnez un domaine juridique dans le panneau gauche puis cliquez (ou double-cliquez) sur un texte pour l'ouvrir dans un onglet (jusqu'à 50 onglets).
        </p>
      </div>
    );
  }

  const activeArticle = openArticles.find(a => a.id === activeArticleId) || openArticles[0];
  const lines = activeArticle ? activeArticle.content.split('\n') : [];
  const isBookmarked = activeArticle ? savedBookmarks.includes(activeArticle.id) : false;

  return (
    <div className="code-editor-container">
      {/* Barre d'onglets pour les textes officiels ouverts */}
      <div className="editor-tabs-bar">
        <div className="editor-tabs-scroll">
          {openArticles.map(art => (
            <div
              key={art.id}
              className={`editor-tab-item ${activeArticleId === art.id ? 'active' : ''}`}
              onClick={() => setActiveArticleId(art.id)}
            >
              <FileText size={14} className="tab-file-icon" color="#339CFF" />
              <span className="tab-file-name" style={{ maxWidth: '180px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {art.name}
              </span>
              <button
                className="tab-close-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  closeArticle(art.id);
                }}
                title="Fermer cet onglet"
              >
                <X size={12} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Fil d'Ariane & Actions */}
      <div className="breadcrumbs-bar">
        <span className="crumb-root">{activeArticle?.code}</span>
        <ChevronRight size={12} className="crumb-sep" />
        <span className="crumb-path">{activeArticle?.path}</span>

        <div className="editor-header-actions" style={{ gap: '8px' }}>
          <button
            className="profile-top-btn"
            onClick={() => activeArticle && toggleBookmark(activeArticle.id)}
            title="Sauvegarder dans Ma Box"
          >
            <Bookmark size={13} fill={isBookmarked ? '#339CFF' : 'none'} color={isBookmarked ? '#339CFF' : 'currentColor'} />
            <span>{isBookmarked ? 'Sauvegardé' : 'Mettre en favori'}</span>
          </button>

          <button className="profile-top-btn" title="Télécharger PDF">
            <Download size={13} />
            <span>PDF</span>
          </button>

          <button
            className="profile-top-btn"
            style={{ backgroundColor: 'var(--accent-color)', color: 'white', border: 'none' }}
            onClick={() => setActiveActivity('task')}
          >
            <Sparkles size={13} />
            <span>Analyser avec IA</span>
          </button>
        </div>
      </div>

      {/* Zone de lecture du texte avec numération de lignes */}
      <div className="editor-main-body">
        <div className="line-numbers-column">
          {lines.map((_, idx) => (
            <div key={idx} className="line-number">{idx + 1}</div>
          ))}
        </div>

        <div className="editor-code-area" style={{ padding: '24px 32px', overflowY: 'auto', flex: 1 }}>
          <div style={{ maxWidth: '720px', margin: '0 auto' }}>
            <h2 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '16px', color: 'var(--text-primary)' }}>
              {activeArticle?.name}
            </h2>
            <div style={{ whiteSpace: 'pre-wrap', lineHeight: 1.75, fontSize: '13.5px', color: 'var(--text-primary)', fontFamily: 'Inter, sans-serif' }}>
              {activeArticle?.content}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
