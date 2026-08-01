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
    <div className="view-scroll-container" style={{ padding: '32px 48px', overflowY: 'auto', height: '100%' }}>
      <div className="max-w-5xl mx-auto">
        <h1 className="text-2xl font-bold text-[var(--text-primary)] mb-2">Simulateurs & Outils Pratiques</h1>
        <p className="text-[13px] text-[var(--text-secondary)] mb-8 pb-4 border-b border-[var(--border-color-subtle)]">
          Gagnez du temps dans vos démarches RH avec nos outils d'automatisation.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {isLoading ? (
            // Skeleton Loader
            [1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse flex flex-col p-6 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl">
                <div className="w-12 h-12 bg-gray-200 dark:bg-gray-700 rounded-xl mb-4"></div>
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-3"></div>
                <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-full mb-2"></div>
                <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-5/6 mb-6"></div>
                <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/3"></div>
              </div>
            ))
          ) : (
            tools.map((tool) => (
              <div 
                key={tool.id} 
                onClick={() => handleToolClick(tool)}
                className="group relative flex flex-col p-6 bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] border border-[var(--border-color)] hover:border-[var(--accent-color)] rounded-xl shadow-sm transition-all cursor-pointer"
              >
                {/* Lock Badge */}
                {tool.is_pro && !isPremium && (
                  <div className="absolute top-4 right-4 bg-[var(--bg-app)] border border-[var(--border-color)] p-1.5 rounded-full text-[var(--text-muted)] group-hover:text-[var(--accent-color)] transition-colors">
                    <Lock size={14} />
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
