'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { NavBar } from './NavBar';
import { FooterReveal } from './FooterReveal';
import { GlobalSearchModal } from './GlobalSearchModal';
import { ProModal } from './ProModal';

interface AppContextType {
  openSearch: () => void;
  closeSearch: () => void;
  openProModal: () => void;
  closeProModal: () => void;
}

const AppContext = createContext<AppContextType>({
  openSearch: () => {},
  closeSearch: () => {},
  openProModal: () => {},
  closeProModal: () => {},
});

export const useAppModal = () => useContext(AppContext);

export function AppProviders({ children }: { children: React.ReactNode }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [proModalOpen, setProModalOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if user is focused on an input or textarea
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName)) {
        return;
      }
      if (e.key === '/' || ((e.metaKey || e.ctrlKey) && e.key === 'k')) {
        e.preventDefault();
        setSearchOpen(true);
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
      }}
    >
      <div className="flex min-h-screen flex-col bg-background-primary text-text-primary">
        <NavBar onOpenSearch={() => setSearchOpen(true)} />
        <main className="flex-1">{children}</main>
        <FooterReveal />

        <GlobalSearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
        <ProModal isOpen={proModalOpen} onClose={() => setProModalOpen(false)} />
      </div>
    </AppContext.Provider>
  );
}
