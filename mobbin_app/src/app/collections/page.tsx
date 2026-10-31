'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { SCREEN_DATA } from '@/data/mobbinMockData';
import { ScreenCard } from '@/components/ScreenCard';
import { Bookmark, Plus, Folder, Lock } from 'lucide-react';
import { useAppModal } from '@/components/AppProviders';

export default function CollectionsPage() {
  const { openProModal } = useAppModal();
  const [activeTab, setActiveTab] = useState<'my' | 'shared'>('my');

  return (
    <div className="py-12 md:py-16">
      <div className="mx-auto max-w-[1728px] px-5 md:px-8">
        
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-border-primary pb-8 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
              Saved Collections
            </h1>
            <p className="mt-1 text-feature text-text-secondary">
              Organize your UI research, inspiration boards, and pattern libraries
            </p>
          </div>

          <button
            onClick={openProModal}
            className="flex h-11 items-center gap-2 rounded-full bg-background-inverse px-5 text-body-bold text-text-inverse hover:bg-background-inverse-hover"
          >
            <Plus className="h-4 w-4" />
            <span>New collection</span>
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="mt-8 flex gap-4">
          <button
            onClick={() => setActiveTab('my')}
            className={`pb-2 text-body-bold transition-colors border-b-2 ${
              activeTab === 'my'
                ? 'border-text-primary text-text-primary'
                : 'border-transparent text-text-tertiary hover:text-text-primary'
            }`}
          >
            My collections (1)
          </button>
          <button
            onClick={() => setActiveTab('shared')}
            className={`pb-2 text-body-bold transition-colors border-b-2 ${
              activeTab === 'shared'
                ? 'border-text-primary text-text-primary'
                : 'border-transparent text-text-tertiary hover:text-text-primary'
            }`}
          >
            Shared with me (0)
          </button>
        </div>

        {/* Collections Grid */}
        <div className="mt-8">
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-2 text-title-3 font-semibold text-text-primary">
              <Folder className="h-5 w-5 text-blue-600" />
              <span>Fintech Onboarding Research</span>
            </div>
            <span className="text-caption text-text-tertiary">
              4 screens saved
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {SCREEN_DATA.slice(0, 4).map((screen) => (
              <ScreenCard
                key={screen.id}
                screen={screen}
                onRequirePro={openProModal}
              />
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
