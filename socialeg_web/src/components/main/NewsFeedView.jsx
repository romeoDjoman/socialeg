import React, { useEffect } from 'react';
import { Calendar, ArrowRight, User, Clock, Download, Sparkles } from 'lucide-react';
import Breadcrumb from '../ui/Breadcrumb';
import { useNewsStore } from '../../store/useNewsStore';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

export default function NewsFeedView() {
  const { news, isLoading, fetchNews, activeNews, setActiveNews } = useNewsStore();

  useEffect(() => {
    // Force refresh or fetch if empty when the component mounts
    if (news.length === 0 && !isLoading) {
      fetchNews();
    }
  }, [fetchNews, news.length, isLoading]);

  // Helper function to get badge colors based on category
  const getBadgeColors = (category) => {
    const cat = (category || '').toUpperCase();
    if (cat.includes('FLASH')) return 'text-red-700 bg-red-50 border-red-200';
    if (cat.includes('LÉGISLATION')) return 'text-green-700 bg-green-50 border-green-200';
    if (cat.includes('ÉCONOMIE')) return 'text-blue-700 bg-blue-50 border-blue-200';
    if (cat.includes('ADMINISTRATION')) return 'text-purple-700 bg-purple-50 border-purple-200';
    return 'text-gray-700 bg-gray-50 border-gray-200';
  };

  if (activeNews) {
    // Mode Lecture (Détail)
    return (
      <div className="view-scroll-container" style={{ padding: '24px 48px', overflowY: 'auto', height: '100%', backgroundColor: 'var(--bg-app)' }}>
        <Breadcrumb style={{ marginBottom: '24px', padding: '0 0 12px 0', borderBottom: '1px solid var(--border-color-subtle)' }} />
        
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          {/* Métadonnées */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
            <span style={{ 
              fontSize: '11px', 
              fontWeight: '700', 
              padding: '4px 10px', 
              borderRadius: '24px', 
              textTransform: 'uppercase', 
              letterSpacing: '0.5px',
              color: 'var(--accent-color)', 
              backgroundColor: 'var(--bg-sidebar-hover)', 
              border: '1px solid var(--border-color)' 
            }}>
              {activeNews.category || 'Actualité'}
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: 'var(--text-secondary)' }}>
              <User size={15} />
              <span>Rédaction Socialeg</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: 'var(--text-secondary)' }}>
              <Clock size={15} />
              <span>3 min de lecture</span>
            </div>
            {activeNews.date && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: 'var(--text-secondary)' }}>
                <Calendar size={15} />
                <span>{activeNews.date || activeNews.published_at}</span>
              </div>
            )}
          </div>

          <h1 style={{ fontSize: '28px', fontWeight: '800', color: 'var(--text-primary)', marginTop: '16px', lineHeight: '1.3' }}>
            {activeNews.title}
          </h1>

          {/* Barre d'actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '24px', paddingBottom: '24px', borderBottom: '1px solid var(--border-color)' }}>
            <button className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Download size={16} /> Synthèse PDF
            </button>
            <button className="btn-create" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px' }}>
              <Sparkles size={16} /> Poser une question à l'IA
            </button>
          </div>

          {/* Conteneur de texte Markdown */}
          <div style={{ marginTop: '32px', fontSize: '15px', color: 'var(--text-primary)', lineHeight: '1.7' }}>
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {activeNews.content || activeNews.excerpt || ''}
            </ReactMarkdown>
          </div>
        </div>
      </div>
    );
  }

    // Mode Timeline (Liste Revolut Bento Style)
  return (
    <div className="view-scroll-container" style={{ padding: '40px 56px', overflowY: 'auto', height: '100%', backgroundColor: 'var(--bg-app)' }}>
      <div style={{ maxWidth: '980px', margin: '0 auto' }}>
        {/* Revolut Header */}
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
            <Sparkles size={13} />
            Veille Sociale & Juridique
          </div>
          <h1 style={{ fontFamily: 'var(--rev-font-display, "Plus Jakarta Sans")', fontSize: '36px', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.03em', marginBottom: '8px' }}>
            L'essentiel de l'Actualité
          </h1>
          <p style={{ fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.5, margin: 0 }}>
            Les dernières réformes du travail, arrêtés ministériels et décrets en Côte d'Ivoire.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', paddingBottom: '60px' }}>
          {isLoading ? (
            // Skeletons
            Array.from({ length: 4 }).map((_, i) => (
              <div key={i} style={{ 
                padding: '28px', 
                backgroundColor: 'var(--bg-card)', 
                border: '1px solid var(--border-color)', 
                borderRadius: '20px' 
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                  <div className="animate-pulse" style={{ height: '20px', width: '100px', backgroundColor: 'var(--bg-card-subtle)', borderRadius: '9999px' }}></div>
                  <div className="animate-pulse" style={{ height: '14px', width: '80px', backgroundColor: 'var(--bg-card-subtle)', borderRadius: '9999px' }}></div>
                </div>
                <div className="animate-pulse" style={{ height: '26px', width: '80%', backgroundColor: 'var(--bg-card-subtle)', borderRadius: '8px', marginBottom: '12px' }}></div>
                <div className="animate-pulse" style={{ height: '16px', width: '95%', backgroundColor: 'var(--bg-card-subtle)', borderRadius: '6px', marginBottom: '6px' }}></div>
                <div className="animate-pulse" style={{ height: '16px', width: '70%', backgroundColor: 'var(--bg-card-subtle)', borderRadius: '6px' }}></div>
              </div>
            ))
          ) : (
            news.map((item) => (
              <div 
                key={item.id} 
                onClick={() => setActiveNews(item)}
                style={{
                  padding: '30px',
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '24px',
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
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                  <span style={{
                    fontSize: '11px',
                    fontWeight: '700',
                    padding: '4px 12px',
                    borderRadius: '9999px',
                    border: '1px solid var(--border-color)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    color: 'var(--accent-color)',
                    backgroundColor: 'var(--accent-light)'
                  }}>
                    {item.category || 'Actualité'}
                  </span>
                  <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{item.date || item.published_at}</span>
                </div>
                
                <h3 style={{ 
                  fontFamily: 'var(--rev-font-display, "Plus Jakarta Sans")',
                  fontSize: '22px', 
                  fontWeight: '700', 
                  color: 'var(--text-primary)', 
                  letterSpacing: '-0.02em',
                  margin: '12px 0 8px 0',
                  lineHeight: 1.25
                }}>
                  {item.title}
                </h3>
                
                <p style={{ 
                  fontSize: '14.5px', 
                  color: 'var(--text-secondary)', 
                  lineHeight: 1.6,
                  display: '-webkit-box', 
                  WebkitLineClamp: 2, 
                  WebkitBoxOrient: 'vertical', 
                  overflow: 'hidden',
                  margin: '0 0 16px 0'
                }}>
                  {item.excerpt || (item.content ? item.content.substring(0, 150) + '...' : '')}
                </p>
                
                <div style={{ 
                  fontSize: '13.5px', 
                  fontWeight: '700', 
                  color: 'var(--accent-color)', 
                  display: 'inline-flex', 
                  alignItems: 'center', 
                  gap: '6px' 
                }}>
                  Consulter l'article <ArrowRight size={15} />
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
