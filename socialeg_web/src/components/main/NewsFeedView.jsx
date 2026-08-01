import React, { useState, useEffect } from 'react';
import { Calendar, ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import Breadcrumb from '../ui/Breadcrumb';
import { useNewsStore } from '../../store/useNewsStore';

export default function NewsFeedView() {
  const [activeNews, setActiveNews] = useState(null);
  const { news, isLoading, fetchNews } = useNewsStore();

  useEffect(() => {
    if (news.length === 0) {
      fetchNews();
    }
  }, [fetchNews, news.length]);

  if (activeNews) {
    // Mode Lecture (Détail)
    return (
      <div className="view-scroll-container" style={{ padding: '24px 48px', overflowY: 'auto', height: '100%' }}>
        <Breadcrumb style={{ marginBottom: '24px', padding: '0 0 12px 0', borderBottom: '1px solid var(--border-color-subtle)' }} />
        
        <button 
          onClick={() => setActiveNews(null)}
          className="flex items-center gap-2 text-[13px] text-[var(--text-muted)] hover:text-[var(--text-primary)] mb-6 transition-colors"
        >
          <ArrowLeft size={16} /> Retour au fil d'actualités
        </button>

        <div className="max-w-3xl">
          <div className="flex items-center gap-3 mb-4">
            <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full border uppercase tracking-wide ${activeNews.color}`}>
              {activeNews.category}
            </span>
            <span className="text-[12px] text-[var(--text-muted)] flex items-center gap-1.5">
              <Calendar size={13} /> {activeNews.date}
            </span>
          </div>

          <h1 className="text-3xl font-extrabold text-[var(--text-primary)] mb-6 leading-tight">
            {activeNews.title}
          </h1>

          <div className="p-6 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl shadow-sm">
            <p className="text-[14px] leading-relaxed text-[var(--text-primary)] whitespace-pre-wrap">
              {activeNews.content}
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Mode Timeline (Liste)
  return (
    <div className="view-scroll-container" style={{ padding: '32px 48px', overflowY: 'auto', height: '100%' }}>
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl font-bold text-[var(--text-primary)] mb-2">L'essentiel de l'Actualité</h1>
        <p className="text-[13px] text-[var(--text-secondary)] mb-8 pb-4 border-b border-[var(--border-color-subtle)]">
          Veille juridique, sociale et fiscale en Côte d'Ivoire.
        </p>

        <div className="relative border-l border-[var(--border-color-subtle)] ml-3 space-y-8 pb-12">
          {isLoading ? (
            // Skeleton Loader
            [1, 2, 3].map((i) => (
              <div key={i} className="relative pl-6">
                <div className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full bg-[var(--border-color)]"></div>
                <div className="animate-pulse flex flex-col gap-3 p-5 border border-[var(--border-color-subtle)] rounded-xl bg-[var(--bg-card)]">
                  <div className="flex gap-3 mb-2">
                    <div className="h-4 w-20 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
                    <div className="h-4 w-24 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
                  </div>
                  <div className="h-5 w-3/4 bg-gray-200 dark:bg-gray-700 rounded"></div>
                  <div className="h-4 w-full bg-gray-200 dark:bg-gray-700 rounded mt-2"></div>
                  <div className="h-4 w-5/6 bg-gray-200 dark:bg-gray-700 rounded"></div>
                </div>
              </div>
            ))
          ) : (
            news.map((item) => (
              <div key={item.id} className="relative pl-6 group cursor-pointer" onClick={() => setActiveNews(item)}>
                {/* Timeline dot */}
                <div className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full bg-[var(--bg-app)] border-2 border-[var(--accent-color)] group-hover:bg-[var(--accent-color)] transition-colors"></div>
                
                <div className="flex items-center gap-3 mb-2">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border uppercase tracking-wider ${item.color || 'text-blue-600 bg-blue-50 border-blue-100'}`}>
                    {item.category}
                  </span>
                  <span className="text-[12px] text-[var(--text-muted)]">{item.date}</span>
                </div>
                
                <div className="bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] transition-colors border border-[var(--border-color)] rounded-xl p-5 shadow-sm group-hover:border-[var(--accent-color)]">
                  <h3 className="text-[15px] font-bold text-[var(--text-primary)] mb-2 leading-snug group-hover:text-[var(--accent-color)] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-[13px] text-[var(--text-secondary)] leading-relaxed mb-4">
                    {item.excerpt}
                  </p>
                  <div className="flex items-center text-[12px] font-semibold text-[var(--accent-color)] gap-1">
                    Lire l'article complet <ArrowRight size={14} />
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
