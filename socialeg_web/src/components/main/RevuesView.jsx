import React from 'react';
import { Library, User, Clock, FileText, Download, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Breadcrumb from '../ui/Breadcrumb';

export default function RevuesView() {
  const { revuesArticles, activeRevueId, setActiveActivity } = useApp();

  const activeRevue = revuesArticles.find(r => r.id === activeRevueId) || revuesArticles[0];

  return (
    <div className="view-scroll-container" style={{ padding: '24px 48px', overflowY: 'auto', height: '100%' }}>
      {/* Fil d'Ariane Dynamique (Revues > Domaine > Titre) */}
      <Breadcrumb style={{ marginBottom: '16px', padding: '0 0 12px 0', borderBottom: '1px solid var(--border-color-subtle)' }} />
      {/* En-tête de la revue juridique */}
      <div className="page-header" style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
          <span style={{
            fontSize: '11px',
            fontWeight: 700,
            padding: '3px 10px',
            borderRadius: '12px',
            backgroundColor: 'var(--accent-light)',
            color: 'var(--accent-color)',
            textTransform: 'uppercase'
          }}>
            {activeRevue?.domain}
          </span>
          <span style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <User size={13} /> {activeRevue?.author}
          </span>
          <span style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Clock size={13} /> {activeRevue?.readTime}
          </span>
        </div>

        <h1 className="page-title" style={{ fontSize: '24px', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '12px', lineHeight: 1.3 }}>
          {activeRevue?.title}
        </h1>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button className="profile-top-btn" title="Télécharger la fiche de synthèse">
            <Download size={14} />
            <span>Synthèse PDF</span>
          </button>
          <button
            className="profile-top-btn"
            style={{ backgroundColor: 'var(--accent-color)', color: 'white', border: 'none' }}
            onClick={() => setActiveActivity('task')}
          >
            <Sparkles size={14} />
            <span>Poser une question à l'IA</span>
          </button>
        </div>
      </div>

      {/* Corps de l'analyse juridique */}
      <div className="settings-card" style={{ padding: '24px', backgroundColor: 'var(--bg-card)' }}>
        <h3 style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <FileText size={16} color="var(--accent-color)" /> Sommaire & Contexte
        </h3>
        <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '20px' }}>
          {activeRevue?.summary}
        </p>

        <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '16px' }}>
          <h3 style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '12px' }}>
            Développement & Recommandations Pratiques
          </h3>
          <div style={{ fontSize: '13.5px', color: 'var(--text-primary)', lineHeight: 1.8, whiteSpace: 'pre-line' }}>
            {activeRevue?.content}
          </div>
        </div>
      </div>
    </div>
  );
}
