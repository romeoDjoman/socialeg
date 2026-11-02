'use client';

import React, { useEffect } from 'react';
import { X, Command } from 'lucide-react';

interface ShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ShortcutsModal({ isOpen, onClose }: ShortcutsModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const shortcuts = [
    { key: '⌘ K / /', label: 'Ouvrir la recherche universelle Spotlight' },
    { key: '?', label: 'Afficher cette aide des raccourcis' },
    { key: 'ESC', label: 'Fermer les modales et fenêtres flottantes' },
    { key: '1 - 4', label: 'Changer d’onglet principal (Actualité, Textes, Décryptages, Modèles)' },
    { key: 'P', label: 'Ouvrir l’offre Mobbin Pro' },
    { key: 'S', label: 'Accéder aux collections enregistrées' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm animate-in fade-in">
      <div
        className="relative w-full max-w-md rounded-24 border border-border-secondary bg-background-primary p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-border-primary pb-4">
          <div className="flex items-center gap-2 text-title-3 font-bold text-text-primary">
            <Command size={18} />
            <span>Raccourcis clavier</span>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-1.5 text-text-secondary hover:bg-background-secondary hover:text-text-primary"
            aria-label="Fermer"
          >
            <X size={18} />
          </button>
        </div>

        <div className="mt-4 flex flex-col gap-3">
          {shortcuts.map((s) => (
            <div
              key={s.key}
              className="flex items-center justify-between rounded-12 p-2 hover:bg-background-secondary"
            >
              <span className="text-body text-text-secondary">{s.label}</span>
              <kbd className="rounded border border-border-secondary bg-background-secondary px-2 py-1 font-mono text-xs font-semibold text-text-primary">
                {s.key}
              </kbd>
            </div>
          ))}
        </div>

        <div className="mt-6 border-t border-border-primary pt-3 text-center text-caption text-text-tertiary">
          Socialeg Workspace &bull; Raccourcis productivité
        </div>
      </div>
    </div>
  );
}

