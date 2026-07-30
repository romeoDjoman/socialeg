import React from 'react';
import { Bookmark, Download, Sparkles, FileText, X, BookOpen, Share2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Breadcrumb from '../ui/Breadcrumb';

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
  const isBookmarked = activeArticle ? savedBookmarks.includes(activeArticle.id) : false;

  return (
    <div className="code-editor-container" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Barre d'onglets pour les textes officiels ouverts */}
      <div className="editor-tabs-bar">
        <div className="editor-tabs-scroll">
          {openArticles.map(art => (
            <div
              key={art.id}
              className={`editor-tab-item ${activeArticleId === art.id ? 'active' : ''}`}
              onClick={() => setActiveArticleId(art.id)}
            >
              <FileText size={14} className="tab-file-icon" color="var(--accent-color)" />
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

      {/* Fil d'Ariane Dynamique (Niveau 0 -> Niveau 1 -> Niveau 2 -> Niveau 3) */}
      <Breadcrumb />

      {/* Zone de lecture du texte (Sans numérotation de ligne) */}
      <div className="editor-main-body" style={{ flex: 1, overflowY: 'auto', padding: '32px 24px 80px 24px' }}>
        <div style={{ maxWidth: '720px', margin: '0 auto', width: '100%' }}>
          <h1 style={{ fontSize: '22px', fontWeight: 800, marginBottom: '20px', color: 'var(--text-primary)', lineHeight: 1.35 }}>
            {activeArticle?.name}
          </h1>
          <div style={{ whiteSpace: 'pre-wrap', lineHeight: 1.8, fontSize: '14px', color: 'var(--text-primary)', fontFamily: 'Inter, -apple-system, sans-serif' }}>
            {activeArticle?.content}
          </div>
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
          onClick={() => activeArticle && toggleBookmark(activeArticle.id)}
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
          title="Analyser cet article avec l'Assistant IA"
        >
          <Sparkles size={14} />
          <span>Analyser avec IA</span>
        </button>
      </div>
    </div>
  );
}
