import React, { useState, useEffect } from 'react';
import { Calculator, Clock, Calendar, FileCheck, Lock, Play, Wrench } from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';
import { useToolsStore } from '../../store/useToolsStore';
import PremiumModal from '../ui/PremiumModal';

export default function ToolsDashboardView() {
  const { isPremium } = useAuthStore();
  const { tools, isLoading, fetchTools } = useToolsStore();
  const [showPremiumModal, setShowPremiumModal] = useState(false);

  useEffect(() => {
    if (tools.length === 0) {
      fetchTools();
    }
  }, [fetchTools, tools.length]);

  const handleToolClick = (tool) => {
    if (tool.is_pro && !isPremium) {
      setShowPremiumModal(true);
    } else {
      // Dans une vraie app, on ouvrirait l'outil ici
      console.log('Lancement de l\'outil:', tool.name);
    }
  };

  return (
    <div className="view-scroll-container" style={{ padding: '40px 56px', overflowY: 'auto', height: '100%', backgroundColor: 'var(--bg-app)' }}>
      <div className="max-w-5xl mx-auto">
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
            <Wrench size={13} />
            Simulateurs & Automatisation RH
          </div>
          <h1 style={{ fontFamily: 'var(--rev-font-display, "Plus Jakarta Sans")', fontSize: '36px', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.03em', marginBottom: '8px' }}>
            Outils Pratiques & Calculateurs
          </h1>
          <p style={{ fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.5, margin: 0 }}>
            Automatisez vos soldes de tout compte, préavis et cotisations sociales en conformité légale.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" style={{ paddingBottom: '60px' }}>
          {isLoading ? (
            // Skeleton Loader
            [1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse flex flex-col p-8 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-[24px]">
                <div className="w-12 h-12 bg-gray-200 dark:bg-gray-800 rounded-2xl mb-4"></div>
                <div className="h-5 bg-gray-200 dark:bg-gray-800 rounded-full w-3/4 mb-3"></div>
                <div className="h-3.5 bg-gray-200 dark:bg-gray-800 rounded-full w-full mb-2"></div>
                <div className="h-3.5 bg-gray-200 dark:bg-gray-800 rounded-full w-5/6 mb-6"></div>
                <div className="h-3.5 bg-gray-200 dark:bg-gray-800 rounded-full w-1/3"></div>
              </div>
            ))
          ) : (
            tools.map((tool) => (
              <div 
                key={tool.id} 
                onClick={() => handleToolClick(tool)}
                className="group relative flex flex-col p-8 bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] border border-[var(--border-color)] hover:border-[var(--accent-color)] rounded-[24px] shadow-sm hover:shadow-xl transition-all cursor-pointer"
                style={{
                  transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)'
                }}
              >
                {/* Lock Badge */}
                {tool.is_pro && !isPremium && (
                  <div className="absolute top-6 right-6 bg-[var(--bg-card-subtle)] border border-[var(--border-color)] p-2 rounded-full text-[var(--text-muted)] group-hover:text-[var(--accent-color)] transition-colors">
                    <Lock size={15} />
                  </div>
                )}

                <div className="w-12 h-12 bg-blue-50 text-[var(--accent-color)] rounded-xl flex items-center justify-center mb-4">
                  {/* Utiliser une icône générique si on ne map pas depuis l'API */}
                  <Wrench size={24} />
                </div>
                
                <h3 className="text-[15px] font-bold text-[var(--text-primary)] mb-2">{tool.name}</h3>
                <p className="text-[12.5px] text-[var(--text-secondary)] leading-relaxed mb-6 flex-1">
                  {tool.description}
                </p>

                <div className="flex items-center text-[12px] font-bold text-[var(--accent-color)] gap-1 opacity-80 group-hover:opacity-100 transition-opacity">
                  <Play size={12} fill="currentColor" /> {tool.is_pro && !isPremium ? 'Débloquer l\'outil' : 'Lancer l\'outil'}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {showPremiumModal && (
        <PremiumModal onClose={() => setShowPremiumModal(false)} />
      )}
    </div>
  );
}
