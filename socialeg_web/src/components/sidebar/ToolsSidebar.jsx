import React from 'react';
import { Calculator, Clock, Calendar, FileCheck, Sliders, ChevronRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function ToolsSidebar() {
  const { activeCalculator, setActiveCalculator, sidebarWidth } = useApp();

  const toolsList = [
    { id: 'severance', name: 'Indemnité de licenciement', icon: <Calculator size={16} /> },
    { id: 'notice', name: 'Durée du préavis', icon: <Clock size={16} /> },
    { id: 'leaves', name: 'Calculateur de congés payés', icon: <Calendar size={16} /> },
    { id: 'contract_gen', name: 'Générateur de contrat CDI/CDD', icon: <FileCheck size={16} /> }
  ];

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
            onClick={() => setActiveCalculator(t.id)}
          >
            {t.icon}
            <span style={{ flex: 1, fontSize: '13px' }}>{t.name}</span>
            <ChevronRight size={13} style={{ color: 'var(--text-muted)' }} />
          </div>
        ))}
      </div>
    </div>
  );
}
