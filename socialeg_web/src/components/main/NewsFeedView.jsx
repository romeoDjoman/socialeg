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
      <div className="view-scroll-container bg-white" style={{ padding: '24px 48px', overflowY: 'auto', height: '100%' }}>
        <Breadcrumb style={{ marginBottom: '24px', padding: '0 0 12px 0', borderBottom: '1px solid var(--border-color-subtle)' }} />
        
        <div className="max-w-3xl mx-auto">
          {/* Métadonnées */}
          <div className="flex items-center gap-4 mb-4">
            <span className="text-xs font-bold px-2.5 py-1 rounded-full border text-blue-600 bg-blue-50 border-blue-200 uppercase tracking-wide">
              {activeNews.category || 'Actualité'}
            </span>
            <div className="flex items-center gap-1.5 text-sm text-gray-500">
              <User size={15} />
              <span>Rédaction Socialeg</span>
            </div>
            <div className="flex items-center gap-1.5 text-sm text-gray-500">
              <Clock size={15} />
              <span>3 min de lecture</span>
            </div>
            {activeNews.date && (
              <div className="flex items-center gap-1.5 text-sm text-gray-500">
                <Calendar size={15} />
                <span>{activeNews.date || activeNews.published_at}</span>
              </div>
            )}
          </div>

          <h1 className="text-3xl font-extrabold text-gray-900 mt-4 leading-tight">
            {activeNews.title}
          </h1>

          {/* Barre d'actions */}
          <div className="flex items-center gap-3 mt-6 pb-6 border-b border-gray-200">
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
              <Download size={16} /> Synthèse PDF
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-[#2563EB] hover:bg-blue-700 rounded-lg text-sm font-medium text-white transition-colors">
              <Sparkles size={16} /> Poser une question à l'IA
            </button>
          </div>

          {/* Conteneur de texte avec Tailwind Typography */}
          <div className="prose prose-slate max-w-none prose-headings:font-bold prose-a:text-blue-600 mt-8">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {activeNews.content || activeNews.excerpt || ''}
            </ReactMarkdown>
          </div>
        </div>
      </div>
    );
  }

  // Mode Timeline (Liste)
  return (
    <div className="view-scroll-container bg-white" style={{ padding: '32px 48px', overflowY: 'auto', height: '100%' }}>
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">L'essentiel de l'Actualité</h1>
        <p className="text-gray-500 mb-8 border-b border-gray-200 pb-4">
          Veille juridique, sociale et fiscale en Côte d'Ivoire.
        </p>

        <div className="flex flex-col gap-0 pb-12">
          {isLoading ? (
            // Skeletons
            Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="border-b border-gray-200 py-6 px-6">
                <div className="flex justify-between items-center mb-2">
                  <div className="h-5 w-24 bg-gray-200 rounded animate-pulse"></div>
                  <div className="h-4 w-20 bg-gray-200 rounded animate-pulse"></div>
                </div>
                <div className="h-6 w-3/4 bg-gray-200 rounded animate-pulse mt-2 mb-2"></div>
                <div className="h-4 w-full bg-gray-200 rounded animate-pulse mb-1"></div>
                <div className="h-4 w-5/6 bg-gray-200 rounded animate-pulse mb-3"></div>
                <div className="h-4 w-32 bg-gray-200 rounded animate-pulse"></div>
              </div>
            ))
          ) : (
            news.map((item) => (
              <div 
                key={item.id} 
                className="border-b border-gray-200 py-6 px-6 hover:bg-gray-50 transition-colors cursor-pointer group"
                onClick={() => setActiveNews(item)}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full border uppercase tracking-wider ${getBadgeColors(item.category)}`}>
                    {item.category}
                  </span>
                  <span className="text-xs text-gray-400">{item.date || item.published_at}</span>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mt-2 mb-2 group-hover:text-blue-600 transition-colors">
                  {item.title}
                </h3>
                
                <p className="text-sm text-gray-600 line-clamp-2">
                  {item.excerpt || (item.content ? item.content.substring(0, 150) + '...' : '')}
                </p>
                
                <div className="text-sm text-blue-600 font-medium mt-3 inline-block group-hover:underline">
                  Lire l'article complet <ArrowRight size={14} className="inline ml-1" />
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
