import React from 'react';
import { X, Command } from 'lucide-react';

export default function ShortcutsModal({ onClose }) {
  const shortcutGroups = [
    {
      title: 'Navigation & Vues',
      shortcuts: [
        { label: 'Accueil / Hub', keys: ['G', 'H'] },
        { label: 'Textes officiels', keys: ['G', 'T'] },
        { label: 'Actualités juridiques', keys: ['G', 'N'] },
        { label: 'Simulateurs RH', keys: ['G', 'S'] },
        { label: 'Enregistrés', keys: ['G', 'B'] }
      ]
    },
    {
      title: 'Recherche & Commandes',
      shortcuts: [
        { label: 'Recherche universelle', keys: ['⌘', 'K'] },
        { label: 'Raccourcis clavier', keys: ['?'] },
        { label: 'Fermer modal / retour', keys: ['ESC'] }
      ]
    },
    {
      title: 'Simulateur STC',
      shortcuts: [
        { label: 'Étape suivante', keys: ['Alt', '→'] },
        { label: 'Étape précédente', keys: ['Alt', '←'] }
      ]
    },
    {
      title: 'Affichage & Thème',
      shortcuts: [
        { label: 'Basculer Thème Sombre', keys: ['⌘', 'D'] }
      ]
    }
  ];

  return (
    <div className="sc-shortcuts-overlay" onClick={onClose}>
      <div className="sc-shortcuts-modal" onClick={(e) => e.stopPropagation()}>
        <div className="sc-shortcuts-header">
          <h3 className="sc-shortcuts-title">
            <Command size={18} />
            Raccourcis Clavier
          </h3>
          <button className="sc-shortcuts-close" onClick={onClose} aria-label="Fermer">
            <X size={18} />
          </button>
        </div>

        <div className="sc-shortcuts-body">
          {shortcutGroups.map((group, gIdx) => (
            <div key={gIdx} className="sc-shortcuts-group">
              <div className="sc-shortcuts-group-title">{group.title}</div>
              <div className="sc-shortcuts-grid">
                {group.shortcuts.map((sc, scIdx) => (
                  <div key={scIdx} className="sc-shortcut-item">
                    <span className="sc-shortcut-label">{sc.label}</span>
                    <div className="sc-kbd-combo">
                      {sc.keys.map((key, kIdx) => (
                        <kbd key={kIdx} className="sc-kbd">{key}</kbd>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

