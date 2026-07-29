import React, { useState } from 'react';

const ActivityHeatmap = () => {
  const [mode, setMode] = useState('Quotidien'); // Quotidien, Hebdomadaire, Cumulé

  const months = ['août', 'sept.', 'oct.', 'nov.', 'déc.', 'janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.'];

  // Generate 48 columns (weeks/periods) of 7 days
  const activeCoordinates = [
    { col: 38, row: 2, level: 1 }, // avr
    { col: 45, row: 4, level: 1 }, // juin
    { col: 46, row: 5, level: 2 }, // juin highlight
    { col: 47, row: 1, level: 1 }  // juil
  ];

  const getCellClass = (colIndex, rowIndex) => {
    const active = activeCoordinates.find(c => c.col === colIndex && c.row === rowIndex);
    if (!active) return 'heatmap-cell-empty';
    return active.level === 2 ? 'heatmap-cell-high' : 'heatmap-cell-mid';
  };

  return (
    <div className="activity-heatmap-wrapper">
      <div className="heatmap-header">
        <div className="heatmap-title">Activité des jetons</div>
        <div className="heatmap-mode-toggle">
          {['Quotidien', 'Hebdomadaire', 'Cumulé'].map((m) => (
            <button
              key={m}
              className={`heatmap-mode-btn ${mode === m ? 'active' : ''}`}
              onClick={() => setMode(m)}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <div className="heatmap-grid-container">
        <div className="heatmap-grid">
          {Array.from({ length: 48 }).map((_, colIdx) => (
            <div key={colIdx} className="heatmap-column">
              {Array.from({ length: 7 }).map((_, rowIdx) => (
                <div
                  key={rowIdx}
                  className={`heatmap-cell ${getCellClass(colIdx, rowIdx)}`}
                  title={`Activité Jour ${colIdx * 7 + rowIdx}`}
                />
              ))}
            </div>
          ))}
        </div>
        <div className="heatmap-months-row">
          {months.map((m, idx) => (
            <span key={idx} className="heatmap-month-label">{m}</span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ActivityHeatmap;
