'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MobbinLogo } from './MobbinLogo';
import { Search, Menu, X, Youtube } from 'lucide-react';

interface NavBarProps {
  onOpenSearch?: () => void;
}

export function NavBar({ onOpenSearch }: NavBarProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border-primary bg-background-primary/95 backdrop-blur-md transition-colors">
      <nav aria-label="Primary navigation" className="mx-auto flex h-[64px] max-w-[1728px] items-center justify-between px-5 md:px-8">
        
        {/* Left segment */}
        <div className="flex items-center gap-8">
          <Link href="/" className="block h-[20px] transition-opacity hover:opacity-80">
            <MobbinLogo />
          </Link>

          <div className="hidden items-center gap-6 md:flex">
            <Link
              href="/explore/mobile"
              className={`text-body-bold transition-colors hover:text-text-secondary ${
                pathname?.startsWith('/explore') ? 'text-text-primary' : 'text-text-secondary'
              }`}
            >
              Explore
            </Link>
            <Link
              href="/mcp"
              className={`text-body-bold transition-colors hover:text-text-secondary ${
                pathname === '/mcp' ? 'text-text-primary' : 'text-text-secondary'
              }`}
            >
              MCP
            </Link>
            <Link
              href="/customers"
              className={`text-body-bold transition-colors hover:text-text-secondary ${
                pathname === '/customers' ? 'text-text-primary' : 'text-text-secondary'
              }`}
            >
              Customers
            </Link>
            <Link
              href="/pricing"
              className={`text-body-bold transition-colors hover:text-text-secondary ${
                pathname === '/pricing' ? 'text-text-primary' : 'text-text-secondary'
              }`}
            >
              Pricing
            </Link>
          </div>
        </div>

        {/* Right segment (Desktop) */}
        <div className="hidden items-center gap-4 md:flex">
          {/* Quick Search Trigger */}
          <button
            onClick={onOpenSearch}
            className="flex h-9 items-center gap-2 rounded-full border border-border-secondary bg-background-secondary px-3 text-caption text-text-secondary transition-colors hover:border-border-secondary-hover hover:text-text-primary"
            aria-label="Search"
          >
            <Search className="h-3.5 w-3.5" />
            <span>Search screens, apps...</span>
            <kbd className="ml-2 rounded border border-border-secondary bg-background-primary px-1.5 py-0.5 text-[10px] font-medium text-text-tertiary">
              ⌘K
            </kbd>
          </button>

          {/* Social Links */}
          <a
            href="https://www.youtube.com/@mobbindesign"
            target="_blank"
            rel="noreferrer"
            aria-label="Visit Mobbin on YouTube"
            className="flex h-9 w-9 items-center justify-center rounded-full text-text-secondary transition-colors hover:bg-background-secondary hover:text-text-primary"
          >
            <Youtube className="h-4 w-4" />
          </a>

          <a
            href="https://x.com/mobbin"
            target="_blank"
            rel="noreferrer"
            aria-label="Follow Mobbin on X"
            className="flex h-9 w-9 items-center justify-center rounded-full text-text-secondary transition-colors hover:bg-background-secondary hover:text-text-primary"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
          </a>

          <Link
            href="/login"
            className="px-3 text-body-bold text-text-primary transition-colors hover:text-text-secondary"
          >
            Log in
          </Link>

          <Link
            href="/signup"
            className="flex h-11 items-center justify-center rounded-full bg-background-inverse px-4 text-body-bold text-text-inverse transition-colors hover:bg-background-inverse-hover"
          >
            Join for free
          </Link>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={onOpenSearch}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-background-secondary text-text-primary"
            aria-label="Search"
          >
            <Search className="h-4 w-4" />
          </button>

          <Link
            href="/signup"
            className="flex h-9 items-center justify-center rounded-full bg-background-inverse px-3 text-caption-bold text-text-inverse"
          >
            Join free
          </Link>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-9 w-9 items-center justify-center rounded-12 text-text-primary hover:bg-background-secondary"
            aria-label="Open menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-x-0 top-[64px] z-50 border-b border-border-secondary bg-background-primary p-6 shadow-dropdown md:hidden animate-in fade-in slide-in-from-top-2">
          <div className="flex flex-col gap-4">
            <Link
              href="/explore/mobile"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 text-title-3 font-semibold text-text-primary"
            >
              Explore
            </Link>
            <Link
              href="/mcp"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 text-title-3 font-semibold text-text-primary"
            >
              MCP
            </Link>
            <Link
              href="/customers"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 text-title-3 font-semibold text-text-primary"
            >
              Customers
            </Link>
            <Link
              href="/pricing"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 text-title-3 font-semibold text-text-primary"
            >
              Pricing
            </Link>
            
            <hr className="my-2 border-border-primary" />

            <Link
              href="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 text-body-bold text-text-primary"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              onClick={() => setMobileMenuOpen(false)}
              className="flex h-11 w-full items-center justify-center rounded-full bg-background-inverse text-body-bold text-text-inverse"
            >
              Join for free
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

