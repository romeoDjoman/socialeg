'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Search,
  Bookmark,
  Bell,
  Command,
  Sun,
  Moon,
  Laptop,
  Check,
  Sparkles,
  Settings,
  HelpCircle,
  LogOut,
  X
} from 'lucide-react';

export function SocialegMark({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size * 1.6}
      height={size}
      viewBox="0 0 56 35"
      fill="currentColor"
      aria-hidden="true"
      className="text-current"
    >
      <path d="M0 35V16.5L15.5 0H34v9.5L43 0h13v35H39V22L27 35h-9V22L6 35z" />
    </svg>
  );
}

interface MobbinNavbarProps {
  onOpenSearch: () => void;
  onOpenPro: () => void;
  onOpenShortcuts: () => void;
  themeMode?: 'light' | 'dark' | 'system';
  setThemeMode?: (mode: 'light' | 'dark' | 'system') => void;
}

export function MobbinNavbar({
  onOpenSearch,
  onOpenPro,
  onOpenShortcuts,
  themeMode = 'light',
  setThemeMode,
}: MobbinNavbarProps) {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    if (!isMenuOpen) return;
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [isMenuOpen]);

  return (
    <header className="mb-navbar border-b border-border-primary bg-background-primary/95 backdrop-blur-md">
      {/* Left brand logo */}
      <div className="mb-navbar-left">
        <Link href="/" className="mb-logo-btn" aria-label="Accueil Socialeg & Mobbin">
          <SocialegMark size={22} />
          <span className="mb-logo-title">Socialeg</span>
        </Link>

        <nav className="mb-nav-links hidden md:flex" aria-label="Liens principaux">
          <Link
            href="/explore/mobile"
            className={`mb-nav-link ${pathname?.startsWith('/explore') ? 'is-active' : ''}`}
          >
            Explorer
          </Link>
          <Link
            href="/mcp"
            className={`mb-nav-link ${pathname === '/mcp' ? 'is-active' : ''}`}
          >
            MCP Server
          </Link>
          <Link
            href="/customers"
            className={`mb-nav-link ${pathname === '/customers' ? 'is-active' : ''}`}
          >
            Témoignages
          </Link>
          <Link
            href="/pricing"
            className={`mb-nav-link ${pathname === '/pricing' ? 'is-active' : ''}`}
          >
            Tarifs
          </Link>
        </nav>
      </div>

      {/* Center search pill */}
      <div className="mb-navbar-center">
        <button
          className="mb-search-trigger"
          onClick={onOpenSearch}
          aria-label="Recherche globale"
        >
          <Search size={18} />
          <span className="mb-search-trigger-text">
            Rechercher dans Socialeg… (textes, simulateurs, flows)
          </span>
          <kbd className="hidden sm:inline-block rounded border border-border-secondary bg-background-primary px-1.5 py-0.5 text-[11px] font-semibold text-text-tertiary">
            ⌘K
          </kbd>
        </button>
      </div>

      {/* Right action icons & Avatar */}
      <div className="mb-navbar-right" ref={menuRef}>
        <Link
          href="/collections"
          className={`mb-icon-btn ${pathname === '/collections' ? 'is-active' : ''}`}
          title="Enregistrés & Collections"
        >
          <Bookmark size={19} />
        </Link>

        <button
          className="mb-icon-btn"
          title="Raccourcis clavier (?)"
          onClick={onOpenShortcuts}
        >
          <Command size={18} />
        </button>

        <Link
          href="/explore/mobile"
          className="mb-icon-btn"
          title="Actualités & Alertes juridiques"
        >
          <Bell size={19} />
          <span className="mb-icon-dot" />
        </Link>

        <button className="mb-get-pro-btn" onClick={onOpenPro}>
          Passer Pro
        </button>

        <button
          className="mb-avatar-btn"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-haspopup="menu"
          aria-expanded={isMenuOpen}
        >
          S
        </button>

        {/* User profile dropdown menu */}
        {isMenuOpen && (
          <div className="mb-user-dropdown" role="menu">
            <div className="mb-user-dropdown-header">
              <div className="flex items-center justify-between">
                <div className="mb-user-dropdown-name">Cabinet Socialeg CI</div>
                <span className="rounded-full bg-blue-500/20 px-2 py-0.5 text-[10px] font-bold text-blue-400">
                  FREE
                </span>
              </div>
              <div className="mb-user-dropdown-email">contact@socialeg.ci</div>
              <button
                className="mb-view-profile-btn"
                onClick={() => {
                  onOpenPro();
                  setIsMenuOpen(false);
                }}
              >
                Passer au forfait Pro
              </button>
            </div>

            <div className="mb-dropdown-divider" />

            {/* Theme switcher pill */}
            <div className="mb-dropdown-item">
              <div className="mb-dropdown-item-left">
                <span>Thème de l&rsquo;interface</span>
              </div>
              <div className="mb-theme-switcher-pill">
                <button
                  className={`mb-theme-icon-btn ${themeMode === 'light' ? 'is-active' : ''}`}
                  onClick={() => setThemeMode?.('light')}
                  title="Thème Clair"
                >
                  <Sun size={13} />
                </button>
                <button
                  className={`mb-theme-icon-btn ${themeMode === 'dark' ? 'is-active' : ''}`}
                  onClick={() => setThemeMode?.('dark')}
                  title="Thème Sombre"
                >
                  <Moon size={13} />
                </button>
                <button
                  className={`mb-theme-icon-btn ${themeMode === 'system' ? 'is-active' : ''}`}
                  onClick={() => setThemeMode?.('system')}
                  title="Système"
                >
                  <Laptop size={13} />
                </button>
              </div>
            </div>

            <button
              className="mb-dropdown-item"
              onClick={() => {
                onOpenShortcuts();
                setIsMenuOpen(false);
              }}
            >
              <div className="mb-dropdown-item-left">
                <Command size={15} />
                <span>Raccourcis clavier</span>
              </div>
              <span className="text-[11px] text-text-tertiary">?</span>
            </button>

            <Link
              href="/pricing"
              className="mb-dropdown-item"
              onClick={() => setIsMenuOpen(false)}
            >
              <div className="mb-dropdown-item-left">
                <Sparkles size={15} />
                <span>Gestion de l&rsquo;abonnement</span>
              </div>
            </Link>

            <div className="mb-dropdown-divider" />

            <Link
              href="/login"
              className="mb-dropdown-item text-red-400 hover:text-red-300"
              onClick={() => setIsMenuOpen(false)}
            >
              <div className="mb-dropdown-item-left">
                <LogOut size={15} />
                <span>Se déconnecter</span>
              </div>
            </Link>

            <div className="mb-dropdown-footer">
              <span>Socialeg Desktop v2.4</span>
              <span>Abidjan, CI</span>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

