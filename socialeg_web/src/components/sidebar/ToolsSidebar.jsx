import React, { useState } from 'react';
import { Calculator, Clock, Calendar, FileCheck, Sliders, ChevronRight, Lock } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuthStore } from '../../store/useAuthStore';
import PremiumModal from '../ui/PremiumModal';

export default function ToolsSidebar() {
  const { activeCalculator, setActiveCalculator, sidebarWidth } = useApp();
  const { isPremium } = useAuthStore();
  const [showPremiumModal, setShowPremiumModal] = useState(false);

  const toolsList = [
    { id: 'severance', name: 'Indemnité de licenciement', icon: <Calculator size={16} />, is_pro: false },
    { id: 'notice', name: 'Durée du préavis', icon: <Clock size={16} />, is_pro: true },
    { id: 'leaves', name: 'Calculateur de congés payés', icon: <Calendar size={16} />, is_pro: true },
    { id: 'contract_gen', name: 'Générateur de contrat CDI/CDD', icon: <FileCheck size={16} />, is_pro: true }
  ];

  const handleToolClick = (tool) => {
    if (tool.is_pro && !isPremium) {
      setShowPremiumModal(true);
    } else {
      setActiveCalculator(tool.id);
    }
  };

  return (
    <div className="explorer-sidebar" style={{ width: `${sidebarWidth}px`, minWidth: `${sidebarWidth}px` }}>
      <div className="explorer-header">
        <span className="explorer-title">OUTILS & CALCULATEURS</span>
      </div>

      <div className="sidebar-content" style={{ padding: '8px' }}>
        <div className="sidebar-section-title">Simulateurs RH</div>
        {toolsList.map(t => (
          <div
            key={t.id}
            className={`sidebar-item ${activeCalculator === t.id ? 'active' : ''}`}
            onClick={() => handleToolClick(t)}
          >
            {t.icon}
            <span style={{ flex: 1, fontSize: '13px' }}>{t.name}</span>
            {t.is_pro && !isPremium && (
              <Lock size={13} style={{ color: 'var(--accent-color)', marginRight: '6px' }} />
            )}
            <ChevronRight size={13} style={{ color: 'var(--text-muted)' }} />
          </div>
        ))}
      </div>

      {showPremiumModal && (
        <PremiumModal onClose={() => setShowPremiumModal(false)} />
      )}
    </div>
  );
}
