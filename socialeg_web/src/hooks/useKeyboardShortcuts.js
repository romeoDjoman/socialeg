import { useEffect } from 'react';
import { useUIStore } from '../store/useUIStore';

/**
 * Hook global d'écoute des raccourcis clavier pour Socialeg Web
 * Prend en charge macOS (Meta/Command) et Windows/Linux (Control).
 * Empêche le déclenchement intempestif de '?' lors de la saisie dans un champ de texte.
 */
export function useKeyboardShortcuts() {
  const toggleSidebar = useUIStore((state) => state.toggleSidebar);
  const toggleShortcutsModal = useUIStore((state) => state.toggleShortcutsModal);
  const setShortcutsModalOpen = useUIStore((state) => state.setShortcutsModalOpen);
  const toggleSearchModal = useUIStore((state) => state.toggleSearchModal);
  const setSearchModalOpen = useUIStore((state) => state.setSearchModalOpen);
  const setMobileNavOpen = useUIStore((state) => state.setMobileNavOpen);
  const shortcutsModalOpen = useUIStore((state) => state.shortcutsModalOpen);
  const searchModalOpen = useUIStore((state) => state.searchModalOpen);

  useEffect(() => {
    const handleKeyDown = (event) => {
      const target = event.target;
      const isInput =
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.tagName === 'SELECT' ||
        target.isContentEditable;

      const isMac = typeof window !== 'undefined' && /Mac|iPod|iPhone|iPad/.test(navigator.platform);
      const isModifier = isMac ? event.metaKey : event.ctrlKey;

      // 1. Touche Échap (Escape) : Fermeture de toute modale ouverte (fonctionne même depuis un input)
      if (event.key === 'Escape') {
        if (shortcutsModalOpen || searchModalOpen) {
          event.preventDefault();
          setShortcutsModalOpen(false);
          setSearchModalOpen(false);
          setMobileNavOpen(false);
          return;
        }
      }

      // 2. Raccourci ⌘K ou Ctrl+K : Recherche universelle (toujours actif)
      if (isModifier && (event.key === 'k' || event.key === 'K')) {
        event.preventDefault();
        toggleSearchModal();
        return;
      }

      // 3. Raccourci ⌘B ou Ctrl+B : Bascule de la barre latérale (Sidebar)
      if (isModifier && (event.key === 'b' || event.key === 'B')) {
        event.preventDefault();
        toggleSidebar();
        return;
      }

      // Si l'utilisateur est en train de saisir du texte, on bloque les touches lettres simples
      if (isInput) return;

      // 4. Touche '?' (Shift + /) : Ouvre la modale des raccourcis clavier
      if (event.key === '?' || (event.shiftKey && event.key === '/')) {
        event.preventDefault();
        toggleShortcutsModal();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    toggleSidebar,
    toggleShortcutsModal,
    setShortcutsModalOpen,
    toggleSearchModal,
    setSearchModalOpen,
    setMobileNavOpen,
    shortcutsModalOpen,
    searchModalOpen,
  ]);
}

export default useKeyboardShortcuts;

