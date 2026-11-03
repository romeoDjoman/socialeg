import React from 'react';
import { useUIStore } from '../../store/useUIStore';
import { Modal } from '../ui/Modal';
import { KbdCombo } from '../ui/Kbd';

/**
 * Modale des raccourcis clavier
 * Référence : Figma Web / GitHub Keyboard Cheatsheet
 */
export function ShortcutsModal() {
  const shortcutsModalOpen = useUIStore((state) => state.shortcutsModalOpen);
  const setShortcutsModalOpen = useUIStore((state) => state.setShortcutsModalOpen);

  const shortcutGroups = [
    {
      title: 'Navigation & Affichage',
      shortcuts: [
        { label: 'Replier / Déplier la barre latérale', keys: ['⌘', 'B'] },
        { label: 'Recherche universelle (Spotlight)', keys: ['⌘', 'K'] },
        { label: 'Afficher cette aide raccourcis', keys: ['?'] },
        { label: 'Fermer une modale / popover', keys: ['Escape'] },
      ]
    },
    {
      title: 'Accès Rapides aux Modules',
      shortcuts: [
        { label: 'Tableau de bord (Vue d\'ensemble)', keys: ['G', 'D'] },
        { label: 'Textes Juridiques & Codes', keys: ['G', 'L'] },
        { label: 'Simulateurs de calcul RH', keys: ['G', 'T'] },
        { label: 'Actualités & Veille sociale', keys: ['G', 'N'] },
        { label: 'Ma Box (Articles sauvegardés)', keys: ['G', 'B'] },
      ]
    },
    {
      title: 'Lecture & Outils',
      shortcuts: [
        { label: 'Copier le lien direct vers l\'article', keys: ['⌥', 'C'] },
        { label: 'Épingler dans Ma Box', keys: ['⌥', 'S'] },
        { label: 'Télécharger la fiche de synthèse', keys: ['⌘', 'P'] },
      ]
    }
  ];

  return (
    <Modal
      isOpen={shortcutsModalOpen}
      onClose={() => setShortcutsModalOpen(false)}
      title="Raccourcis Clavier du Workspace"
      description="Naviguez et interagissez rapidement avec le droit ivoirien sans quitter le clavier."
      maxWidth="620px"
    >
      <div className="sl-shortcuts-grid">
        {shortcutGroups.map((group, gIdx) => (
          <div key={gIdx} className="sl-shortcuts-section">
            <h3 className="sl-shortcuts-section-title">{group.title}</h3>
            <div className="sl-shortcuts-list">
              {group.shortcuts.map((sc, sIdx) => (
                <div key={sIdx} className="sl-shortcuts-row">
                  <span className="sl-shortcuts-label">{sc.label}</span>
                  <KbdCombo keys={sc.keys} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Modal>
  );
}

export default ShortcutsModal;

