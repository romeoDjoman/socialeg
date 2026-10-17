import React, { useEffect, useState } from 'react';
import { Bookmark, Download, Sparkles, FileText, X, BookOpen, Share2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Breadcrumb from '../ui/Breadcrumb';
import { useDocumentStore } from '../../store/useDocumentStore';
import { useBoxStore } from '../../store/useBoxStore';

// Lexique Mock pour la démo
const MOCK_LEXICON = {
  "lock-out": "Fermeture temporaire d'une entreprise décidée par l'employeur en réponse à un conflit collectif.",
  "chômage technique": "Interruption collective de travail résultant de causes accidentelles ou de force majeure (ex: manque de matières premières).",
  "mise à pied": "Suspension temporaire du contrat de travail décidée par l'employeur à titre disciplinaire ou conservatoire."
};

const LexiconTooltip = ({ term, definition, children }) => {
  const [show, setShow] = useState(false);
  return (
    <span 
      className="relative inline-block cursor-help transition-colors"
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
      style={{ borderBottom: '1px dashed var(--accent-color)', color: 'var(--text-primary)', fontWeight: 500 }}
    >
      {children}
      {show && (
        <span 
          className="absolute z-50 bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 p-3 bg-gray-900 text-white text-[12px] rounded-lg shadow-xl text-left leading-relaxed animate-in fade-in slide-in-from-bottom-1 duration-200"
          style={{ pointerEvents: 'none' }}
        >
          <strong className="block mb-1 text-blue-300 capitalize">{term}</strong>
          {definition}
          <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-900"></span>
        </span>
      )}
    </span>
  );
};

const renderTextWithLexicon = (text) => {
  if (!text) return null;
  const terms = Object.keys(MOCK_LEXICON);
  // Recherche insensible à la casse
  const regex = new RegExp(`\\b(${terms.join('|')})\\b`, 'gi');
  const parts = text.split(regex);

  return parts.map((part, i) => {
    const lowerPart = part.toLowerCase();
    if (MOCK_LEXICON[lowerPart]) {
      return (
        <LexiconTooltip key={i} term={part} definition={MOCK_LEXICON[lowerPart]}>
          {part}
        </LexiconTooltip>
      );
    }
    return part;
  });
};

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
      <div className="view-scroll-container" style={{ padding: '40px 56px', overflowY: 'auto', height: '100%', backgroundColor: 'var(--bg-app)' }}>
        <div style={{ maxWidth: '980px', margin: '0 auto' }}>
          {/* Header Revolut Dashboard */}
          <div style={{ marginBottom: '36px' }}>
            <div style={{ 
              display: 'inline-flex', 
              alignItems: 'center', 
              gap: '8px', 
              padding: '5px 14px', 
              borderRadius: '9999px', 
              backgroundColor: 'var(--badge-bg)', 
              border: '1px solid var(--border-color)',
              fontSize: '12px',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              color: 'var(--accent-color)',
              marginBottom: '16px'
            }}>
              <BookOpen size={13} />
              Bibliothèque Légale & Textes Officiels
            </div>
            <h1 style={{ fontFamily: 'var(--rev-font-display, "Plus Jakarta Sans")', fontSize: '36px', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.03em', marginBottom: '8px' }}>
              Textes Officiels & Codes Consolidés
            </h1>
            <p style={{ fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.5, margin: 0 }}>
              Sélectionnez un document juridique ci-dessous ou explorez les domaines dans le panneau latéral.
            </p>
          </div>

          {/* Quick Metrics Bar (Revolut Style) */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '32px' }}>
            <div style={{ 
              backgroundColor: 'var(--bg-card)', 
              border: '1px solid var(--border-color)', 
              borderRadius: '20px', 
              padding: '24px',
              boxShadow: 'var(--shadow-sm)'
            }}>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Code du Travail
              </div>
              <div style={{ fontSize: '28px', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>
                438 Articles
              </div>
              <div style={{ fontSize: '12px', color: '#10b981', marginTop: '6px', fontWeight: 600 }}>
                Loi n° 2015-532 consolidée
              </div>
            </div>

            <div style={{ 
              backgroundColor: 'var(--bg-card)', 
              border: '1px solid var(--border-color)', 
              borderRadius: '20px', 
              padding: '24px',
              boxShadow: 'var(--shadow-sm)'
            }}>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Prévoyance Sociale CNPS
              </div>
              <div style={{ fontSize: '28px', fontWeight: 800, color: 'var(--accent-color)', letterSpacing: '-0.02em' }}>
                215 Articles
              </div>
              <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '6px' }}>
                Régimes Retraite & Risques Pro
              </div>
            </div>

            <div style={{ 
              backgroundColor: 'var(--bg-card)', 
              border: '1px solid var(--border-color)', 
              borderRadius: '20px', 
              padding: '24px',
              boxShadow: 'var(--shadow-sm)'
            }}>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Conventions Collectives
              </div>
              <div style={{ fontSize: '28px', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>
                14 Secteurs
              </div>
              <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '6px' }}>
                Commerce, Industrie, BTP, Banques
              </div>
            </div>
          </div>

          {/* Quick Access Documents Grid (Bento Style) */}
          <div style={{ marginBottom: '20px' }}>
            <h2 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '16px' }}>
              Documents les plus consultés
            </h2>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px', paddingBottom: '40px' }}>
              <div 
                onClick={() => openOrReplaceArticleInTab('code-travail-ci')}
                style={{
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '24px',
                  padding: '28px',
                  cursor: 'pointer',
                  transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                  boxShadow: 'var(--shadow-sm)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--bg-card-hover)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.borderColor = 'rgba(59, 130, 246, 0.4)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-md)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--bg-card)';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.borderColor = 'var(--border-color)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                  <span style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    padding: '4px 12px',
                    borderRadius: '9999px',
                    backgroundColor: 'rgba(59, 130, 246, 0.15)',
                    color: '#60a5fa',
                    textTransform: 'uppercase'
                  }}>
                    CODE OFFICIEL
                  </span>
                  <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Droit du travail</span>
                </div>
                <h3 style={{ fontSize: '20px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px' }}>
                  Code du Travail Ivoirien
                </h3>
                <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.5, margin: '0 0 16px 0' }}>
                  Loi n° 2015-532 portant Code du travail en Côte d'Ivoire. Contrats, congés, préavis, licenciement et délégués.
                </p>
                <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--accent-color)', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  Ouvrir le document dans le lecteur →
                </div>
              </div>

              <div 
                onClick={() => openOrReplaceArticleInTab('cnps-retraite')}
                style={{
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '24px',
                  padding: '28px',
                  cursor: 'pointer',
                  transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                  boxShadow: 'var(--shadow-sm)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--bg-card-hover)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.borderColor = 'rgba(16, 185, 129, 0.4)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-md)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--bg-card)';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.borderColor = 'var(--border-color)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                  <span style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    padding: '4px 12px',
                    borderRadius: '9999px',
                    backgroundColor: 'rgba(16, 185, 129, 0.15)',
                    color: '#34d399',
                    textTransform: 'uppercase'
                  }}>
                    PRÉVOYANCE SOCIALE
                  </span>
                  <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Droit de prévoyance</span>
                </div>
                <h3 style={{ fontSize: '20px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px' }}>
                  Code de Prévoyance Sociale (CNPS)
                </h3>
                <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.5, margin: '0 0 16px 0' }}>
                  Loi n° 99-477 régissant la Caisse Nationale de Prévoyance Sociale : pensions d'ancienneté, invalidité, accidents et cotisations.
                </p>
                <div style={{ fontSize: '13px', fontWeight: 700, color: '#10b981', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  Ouvrir le document dans le lecteur →
                </div>
              </div>

              <div 
                onClick={() => openOrReplaceArticleInTab('conv-syntec')}
                style={{
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '24px',
                  padding: '28px',
                  cursor: 'pointer',
                  transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                  boxShadow: 'var(--shadow-sm)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--bg-card-hover)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.borderColor = 'rgba(59, 130, 246, 0.4)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-md)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--bg-card)';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.borderColor = 'var(--border-color)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                  <span style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    padding: '4px 12px',
                    borderRadius: '9999px',
                    backgroundColor: 'rgba(245, 158, 11, 0.15)',
                    color: '#fbbf24',
                    textTransform: 'uppercase'
                  }}>
                    CONVENTION
                  </span>
                  <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Interprofessionnelle</span>
                </div>
                <h3 style={{ fontSize: '20px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px' }}>
                  Convention Collective (CCIB)
                </h3>
                <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.5, margin: '0 0 16px 0' }}>
                  Accord national interprofessionnel régissant les classifications, barèmes de préavis et primes spécifiques.
                </p>
                <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--accent-color)', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  Ouvrir le document dans le lecteur →
                </div>
              </div>

              <div 
                onClick={() => openOrReplaceArticleInTab('decret-duree-travail')}
                style={{
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '24px',
                  padding: '28px',
                  cursor: 'pointer',
                  transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                  boxShadow: 'var(--shadow-sm)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--bg-card-hover)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.borderColor = 'rgba(59, 130, 246, 0.4)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-md)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--bg-card)';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.borderColor = 'var(--border-color)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                  <span style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    padding: '4px 12px',
                    borderRadius: '9999px',
                    backgroundColor: 'rgba(139, 92, 246, 0.15)',
                    color: '#a78bfa',
                    textTransform: 'uppercase'
                  }}>
                    DÉCRET D'APPLICATION
                  </span>
                  <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Temps de travail</span>
                </div>
                <h3 style={{ fontSize: '20px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px' }}>
                  Décret Durée du Travail & Heures Sup
                </h3>
                <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.5, margin: '0 0 16px 0' }}>
                  Modalités de décompte des 40 heures hebdomadaires, repos compensateur et majoration de salaire.
                </p>
                <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--accent-color)', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  Ouvrir le document dans le lecteur →
                </div>
              </div>
            </div>
          </div>
        </div>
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
          {isLoading ? (
            <div className="animate-pulse">
              <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-4"></div>
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2 mb-8"></div>
              <div className="space-y-4">
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full"></div>
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full"></div>
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-5/6"></div>
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full"></div>
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-4/5"></div>
              </div>
            </div>
          ) : (
            <>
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
                        {renderTextWithLexicon(sec.content)}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ whiteSpace: 'pre-wrap', lineHeight: 1.8, fontSize: '14px', color: 'var(--text-primary)', fontFamily: 'Inter, -apple-system, sans-serif' }}>
                  {renderTextWithLexicon(displayDoc?.content)}
                </div>
              )}
            </>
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
