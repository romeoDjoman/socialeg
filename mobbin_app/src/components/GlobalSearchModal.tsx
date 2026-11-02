'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Search, X, Layers, Smartphone, Globe, ArrowRight } from 'lucide-react';
import { SCREEN_DATA, ScreenItem } from '@/data/mobbinMockData';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function GlobalSearchModal({ isOpen, onClose }: GlobalSearchModalProps) {
  const [query, setQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'apps' | 'screens' | 'elements'>('all');
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        isOpen ? onClose() : null;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredScreens = SCREEN_DATA.filter((s) => {
    const matchesQuery =
      s.appName.toLowerCase().includes(query.toLowerCase()) ||
      s.screenTitle.toLowerCase().includes(query.toLowerCase()) ||
      s.category.toLowerCase().includes(query.toLowerCase()) ||
      s.elements.some((el) => el.toLowerCase().includes(query.toLowerCase())) ||
      s.flows.some((f) => f.toLowerCase().includes(query.toLowerCase()));

    if (!matchesQuery) return false;
    if (filterType === 'apps') return s.appName.toLowerCase().includes(query.toLowerCase());
    if (filterType === 'screens') return s.screenTitle.toLowerCase().includes(query.toLowerCase());
    return true;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 p-4 pt-16 backdrop-blur-sm sm:pt-24 animate-in fade-in duration-150">
      <div
        className="relative w-full max-w-2xl overflow-hidden rounded-24 border border-border-secondary bg-background-primary shadow-modal animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header / Input Row */}
        <div className="flex items-center gap-3 border-b border-border-primary px-5 py-4">
          <Search className="h-5 w-5 text-text-tertiary" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search apps, screens, UI elements, flows..."
            className="flex-1 bg-transparent text-body font-medium text-text-primary placeholder:text-text-muted outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="rounded-full p-1 text-text-tertiary hover:bg-background-secondary hover:text-text-primary"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="rounded-full bg-background-secondary px-2.5 py-1 text-caption-bold text-text-secondary hover:text-text-primary"
          >
            ESC
          </button>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 border-b border-border-primary bg-background-secondary/40 px-5 py-2">
          {(['all', 'apps', 'screens', 'elements'] as const).map((type) => (
            <button
              key={type}
              onClick={() => setFilterType(type)}
              className={`rounded-full px-3 py-1 text-caption capitalize transition-colors ${
                filterType === type
                  ? 'bg-background-inverse text-text-inverse font-semibold'
                  : 'bg-background-primary text-text-secondary hover:text-text-primary border border-border-primary'
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        {/* Results List */}
        <div className="max-h-[420px] overflow-y-auto p-3">
          {filteredScreens.length === 0 ? (
            <div className="py-12 text-center text-body text-text-tertiary">
              No matching screens found for &ldquo;{query}&rdquo;
            </div>
          ) : (
            <div className="flex flex-col gap-1">
              {filteredScreens.map((s) => (
                <Link
                  key={s.id}
                  href={`/explore/screens/${s.id}`}
                  onClick={onClose}
                  className="flex items-center justify-between rounded-16 p-2.5 transition-colors hover:bg-background-secondary group"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={s.imageUrl}
                      alt={s.screenTitle}
                      className="h-12 w-8 rounded-8 object-cover object-top border border-border-primary"
                    />
                    <div>
                      <div className="text-body-bold text-text-primary group-hover:text-blue-600 transition-colors">
                        {s.screenTitle}
                      </div>
                      <div className="text-caption text-text-tertiary">
                        {s.appName} &bull; {s.category}
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-text-tertiary opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="flex items-center justify-between border-t border-border-primary bg-background-secondary/60 px-5 py-3 text-caption text-text-tertiary">
          <div className="flex items-center gap-4">
            <span>Navigation: <kbd className="font-mono text-xs">↑ ↓</kbd></span>
            <span>Select: <kbd className="font-mono text-xs">↵</kbd></span>
          </div>
          <span>Mobbin Search v2.0</span>
        </div>
      </div>
    </div>
  );
}

