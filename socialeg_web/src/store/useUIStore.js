import { create } from 'zustand';

/**
 * Store UI global pour piloter l'état du Shell applicatif Socialeg
 */
export const useUIStore = create((set) => ({
  // État de la barre latérale (240px repliable)
  sidebarCollapsed: false,
  toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
  setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),

  // Module / onglet actif dans le Workspace
  activeModule: 'dashboard',
  setActiveModule: (module) => set({ activeModule: module }),

  // Modale des raccourcis clavier (?)
  shortcutsModalOpen: false,
  setShortcutsModalOpen: (open) => set({ shortcutsModalOpen: open }),
  toggleShortcutsModal: () => set((state) => ({ shortcutsModalOpen: !state.shortcutsModalOpen })),

  // Modale de recherche universelle (⌘K)
  searchModalOpen: false,
  setSearchModalOpen: (open) => set({ searchModalOpen: open }),
  toggleSearchModal: () => set((state) => ({ searchModalOpen: !state.searchModalOpen })),

  // Navigation mobile tiroir
  mobileNavOpen: false,
  setMobileNavOpen: (open) => set({ mobileNavOpen: open }),
  toggleMobileNav: () => set((state) => ({ mobileNavOpen: !state.mobileNavOpen })),
}));

export default useUIStore;

