import React, { useState } from 'react';
import { Terminal, BookOpen, Calculator, ChevronDown, CheckCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { TerminalResizeHandle } from '../ui/ResizeHandle';

export default function BottomTerminalPanel() {
  const {
    isTerminalOpen,
    setIsTerminalOpen,
    terminalTab,
    setTerminalTab,
    terminalHistory,
    runTerminalCommand,
    terminalHeight,
    calcSalary,
    calcYears
  } = useApp();

  const [cmdInput, setCmdInput] = useState('');

  if (!isTerminalOpen) return null;

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      runTerminalCommand(cmdInput);
      setCmdInput('');
    }
  };

  return (
    <div className="bottom-terminal-panel" style={{ height: `${terminalHeight}px` }}>
      <TerminalResizeHandle />

      <div className="terminal-panel-header">
        <div className="terminal-tabs-row">
          <button
            className={`terminal-tab-btn ${terminalTab === 'jurisprudence' ? 'active' : ''}`}
            onClick={() => setTerminalTab('jurisprudence')}
          >
            <BookOpen size={13} />
            <span>JURISPRUDENCE (3 Arrêts)</span>
          </button>
          <button
            className={`terminal-tab-btn ${terminalTab === 'calculation' ? 'active' : ''}`}
            onClick={() => setTerminalTab('calculation')}
          >
            <Calculator size={13} />
            <span>FORMULES DE CALCUL</span>
          </button>
          <button
            className={`terminal-tab-btn ${terminalTab === 'terminal' ? 'active' : ''}`}
            onClick={() => setTerminalTab('terminal')}
          >
            <Terminal size={13} />
            <span>CONSOLE CLI</span>
          </button>
        </div>

        <div className="terminal-controls-row">
          <button className="icon-button" onClick={() => setIsTerminalOpen(false)} title="Réduire"><ChevronDown size={14} /></button>
        </div>
      </div>

      <div className="terminal-body-content">
        {terminalTab === 'jurisprudence' && (
          <div className="terminal-console-area" style={{ fontFamily: 'Inter, sans-serif', fontSize: '12.5px' }}>
            <div style={{ marginBottom: '8px' }}>
              <span style={{ color: 'var(--accent-color)', fontWeight: 600 }}>• Cass. Soc. 14 oct. 2025, n° 23-14.890 :</span> Le calcul de l'indemnité légale s'effectue sur le brut soumis à cotisations sociales.
            </div>
            <div style={{ marginBottom: '8px' }}>
              <span style={{ color: 'var(--accent-color)', fontWeight: 600 }}>• Cass. Soc. 12 mai 2024, n° 22-18.402 :</span> Modalités de prise en compte des primes annuelles proratisées.
            </div>
            <div>
              <span style={{ color: 'var(--accent-color)', fontWeight: 600 }}>• Cass. Soc. 3 juin 2023, n° 21-19.001 :</span> Application de la règle la plus favorable au salarié entre accord d'entreprise et loi.
            </div>
          </div>
        )}

        {terminalTab === 'calculation' && (
          <div className="terminal-console-area" style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '12px' }}>
            <div style={{ color: '#27C93F' }}>[FORMULE EN VIGUEUR] Art. R1234-2 Code du Travail :</div>
            <div>• Ancienneté &le; 10 ans : Salaire &times; 1/4 &times; Années</div>
            <div>• Ancienneté &gt; 10 ans : (Salaire &times; 1/4 &times; 10) + (Salaire &times; 1/3 &times; (Années - 10))</div>
            <div style={{ color: 'var(--accent-color)', marginTop: '4px' }}>Base actuelle : {calcSalary} € / Ancienneté : {calcYears} ans</div>
          </div>
        )}

        {terminalTab === 'terminal' && (
          <div className="terminal-console-area">
            {terminalHistory.map((item, index) => (
              <div key={index} className={`terminal-log-line ${item.type}`}>
                {item.text}
              </div>
            ))}
            <div className="terminal-input-prompt-line">
              <span className="prompt-symbol">socialeg-cli$</span>
              <input
                type="text"
                className="terminal-input-field"
                value={cmdInput}
                onChange={(e) => setCmdInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Tapez une commande (ex: calcul, status, clear)..."
                autoFocus
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
