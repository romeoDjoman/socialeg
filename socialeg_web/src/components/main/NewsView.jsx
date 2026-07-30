import React from 'react';
import { Newspaper, Calendar, ExternalLink, Sparkles, Bookmark, Share2, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Breadcrumb from '../ui/Breadcrumb';

export default function NewsView() {
  const { newsArticles, activeNewsId, setActiveActivity } = useApp();

  const activeNews = newsArticles.find(n => n.id === activeNewsId) || newsArticles[0];

  return (
    <div className="view-scroll-container" style={{ padding: '24px 48px', overflowY: 'auto', height: '100%' }}>
      {/* Fil d'Ariane Dynamique (Actualités > Catégorie > Titre) */}
      <Breadcrumb style={{ marginBottom: '16px', padding: '0 0 12px 0', borderBottom: '1px solid var(--border-color-subtle)' }} />
      {/* Header de l'actualité sélectionnée */}
      <div className="page-header" style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
          <span style={{
            fontSize: '11px',
            fontWeight: 700,
            padding: '3px 10px',
            borderRadius: '12px',
            backgroundColor: 'var(--accent-light)',
            color: 'var(--accent-color)',
            textTransform: 'uppercase',
            letterSpacing: '0.4px'
          }}>
            {activeNews?.category}
          </span>
          <span style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Calendar size={13} /> {activeNews?.date}
          </span>
        </div>

        <h1 className="page-title" style={{ fontSize: '24px', fontWeight: 800, lineHeight: 1.3, color: 'var(--text-primary)', marginBottom: '12px' }}>
          {activeNews?.title}
        </h1>

        {/* Actions header */}
        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            className="profile-top-btn"
            style={{ backgroundColor: 'var(--accent-color)', color: 'white', border: 'none' }}
            onClick={() => setActiveActivity('task')}
          >
            <Sparkles size={14} />
            <span>Analyser l'impact RH avec IA</span>
          </button>

          <button className="profile-top-btn">
            <Bookmark size={14} />
            <span>Sauvegarder</span>
          </button>
        </div>
      </div>

      {/* Carte principale de contenu de l'actualité */}
      <div className="settings-card" style={{ padding: '24px', backgroundColor: 'var(--bg-card)', marginBottom: '24px' }}>
        <div style={{
          fontSize: '14px',
          lineHeight: 1.8,
          color: 'var(--text-primary)',
          whiteSpace: 'pre-line'
        }}>
          {activeNews?.content}
        </div>

        {activeNews?.officialSource && (
          <div style={{ marginTop: '24px', paddingTop: '16px', borderTop: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Source officielle : Journal Officiel de la République de Côte d'Ivoire</span>
            <a
              href={activeNews.officialSource}
              target="_blank"
              rel="noreferrer"
              className="link-text"
              style={{ fontSize: '12.5px', display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 600 }}
            >
              <span>Consulter le texte officiel</span>
              <ExternalLink size={13} />
            </a>
          </div>
        )}
      </div>

      {/* Grille des autres actualités récentes */}
      <h3 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '16px', color: 'var(--text-primary)' }}>
        Autres actualités récentes
      </h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
        {newsArticles.filter(n => n.id !== activeNews?.id).map(art => (
          <div
            key={art.id}
            className="settings-card"
            style={{ padding: '16px', cursor: 'pointer', transition: 'border-color 0.15s ease' }}
          >
            <span style={{ fontSize: '10.5px', fontWeight: 700, color: 'var(--accent-color)', textTransform: 'uppercase' }}>
              {art.category}
            </span>
            <h4 style={{ fontSize: '13px', fontWeight: 600, marginTop: '6px', marginBottom: '8px', color: 'var(--text-primary)', lineHeight: 1.3 }}>
              {art.title}
            </h4>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
              {art.excerpt}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
