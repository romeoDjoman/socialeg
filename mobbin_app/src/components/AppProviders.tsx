'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { MobbinNavbar } from './MobbinNavbar';
import { FooterReveal } from './FooterReveal';
import { MobbinSpotlight } from './MobbinSpotlight';
import { MobbinProModal } from './MobbinProModal';
import { ShortcutsModal } from './ShortcutsModal';
import { FilterDropdownPopover } from './FilterDropdownPopover';

interface AppContextType {
  openSearch: () => void;
  closeSearch: () => void;
  openProModal: () => void;
  closeProModal: () => void;
  openShortcuts: () => void;
  closeShortcuts: () => void;
  openFilterPopover: () => void;
  closeFilterPopover: () => void;
  themeMode: 'light' | 'dark' | 'system';
  setThemeMode: (mode: 'light' | 'dark' | 'system') => void;
}

const AppContext = createContext<AppContextType>({
  openSearch: () => {},
  closeSearch: () => {},
  openProModal: () => {},
  closeProModal: () => {},
  openShortcuts: () => {},
  closeShortcuts: () => {},
  openFilterPopover: () => {},
  closeFilterPopover: () => {},
  themeMode: 'light',
  setThemeMode: () => {},
});

export const useAppModal = () => useContext(AppContext);

export function AppProviders({ children }: { children: React.ReactNode }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [proModalOpen, setProModalOpen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [filterPopoverOpen, setFilterPopoverOpen] = useState(false);
  const [themeMode, setThemeMode] = useState<'light' | 'dark' | 'system'>('light');

  // Sync theme with html data-theme / class
  useEffect(() => {
    const root = document.documentElement;
    if (themeMode === 'dark') {
      root.classList.add('dark');
      root.setAttribute('data-theme', 'dark');
    } else {
      root.classList.remove('dark');
      root.setAttribute('data-theme', 'light');
    }
  }, [themeMode]);

  // Global key bindings
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName)) {
        return;
      }
      if (e.key === '/' || ((e.metaKey || e.ctrlKey) && e.key === 'k')) {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === '?') {
        e.preventDefault();
        setShortcutsOpen((prev) => !prev);
      } else if (e.key.toLowerCase() === 'p' && !e.metaKey && !e.ctrlKey) {
        setProModalOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <AppContext.Provider
      value={{
        openSearch: () => setSearchOpen(true),
        closeSearch: () => setSearchOpen(false),
        openProModal: () => setProModalOpen(true),
        closeProModal: () => setProModalOpen(false),
        openShortcuts: () => setShortcutsOpen(true),
        closeShortcuts: () => setShortcutsOpen(false),
        openFilterPopover: () => setFilterPopoverOpen(true),
        closeFilterPopover: () => setFilterPopoverOpen(false),
        themeMode,
        setThemeMode,
      }}
    >
      <div className={`mb-app-shell ${themeMode === 'dark' ? 'mb-dark' : ''}`}>
        <MobbinNavbar
          onOpenSearch={() => setSearchOpen(true)}
          onOpenPro={() => setProModalOpen(true)}
          onOpenShortcuts={() => setShortcutsOpen(true)}
          themeMode={themeMode}
          setThemeMode={setThemeMode}
        />

        <main className="flex-1 w-full">{children}</main>

        <FooterReveal />

        <MobbinSpotlight isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
        <MobbinProModal isOpen={proModalOpen} onClose={() => setProModalOpen(false)} />
        <ShortcutsModal isOpen={shortcutsOpen} onClose={() => setShortcutsOpen(false)} />
        <FilterDropdownPopover
          isOpen={filterPopoverOpen}
          onClose={() => setFilterPopoverOpen(false)}
          selectedFilters={{}}
          onApplyFilters={() => {}}
        />
      </div>
    </AppContext.Provider>
  );
}
