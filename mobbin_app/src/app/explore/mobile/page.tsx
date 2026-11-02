'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { PlatformToggle } from '@/components/PlatformToggle';
import { ContentTypeNavigation } from '@/components/ContentTypeNavigation';
import { FilterBar } from '@/components/FilterBar';
import { ScreenCard } from '@/components/ScreenCard';
import { SCREEN_DATA, CATEGORIES } from '@/data/mobbinMockData';
import { useAppModal } from '@/components/AppProviders';

export default function ExploreMobilePage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const { openProModal } = useAppModal();

  const filteredScreens = activeCategory === 'all'
    ? SCREEN_DATA.filter((s) => s.platform === 'ios' || s.platform === 'android')
    : SCREEN_DATA.filter((s) => s.category.toLowerCase() === activeCategory.toLowerCase());

  return (
    <div className="flex flex-col">
      {/* Header & Platform Toggle */}
      <section className="bg-background-primary pt-12 pb-8 text-center md:pt-16">
        <div className="mx-auto max-w-[1728px] px-5 md:px-8">
          
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-6">
            <header className="grid gap-4">
              <h1 className="text-4xl font-bold tracking-tight text-text-primary sm:text-5xl md:text-6xl lg:text-[64px]">
                Explore mobile app designs
              </h1>
              <p className="mx-auto max-w-xl text-feature text-text-secondary">
                Discover mobile app UI &amp; UX design ideas &amp; examples from the world’s best apps on Mobbin
              </p>
            </header>

            {/* Platform Segmented Control */}
            <PlatformToggle current="mobile" />
          </div>

          {/* 4 Category Tiles */}
          <div className="mt-12">
            <ContentTypeNavigation platform="mobile" />
          </div>

        </div>
      </section>

      {/* Filter Bar */}
      <FilterBar
        categories={CATEGORIES}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        countLabel={`${filteredScreens.length} screens`}
      />

      {/* Main Screen Gallery */}
      <section className="py-10">
        <div className="mx-auto max-w-[1728px] px-5 md:px-8">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-title-2 font-semibold text-text-primary">
              Trending mobile screens
            </h2>
            <div className="text-caption text-text-secondary">
              Showing {filteredScreens.length} results
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {filteredScreens.map((screen) => (
              <ScreenCard
                key={screen.id}
                screen={screen}
                onRequirePro={openProModal}
              />
            ))}
          </div>

          {/* Bottom Lock / Continue Browse Banner */}
          <div className="mt-16 rounded-32 border border-border-secondary bg-background-secondary p-8 text-center sm:p-12">
            <h3 className="text-title-1 font-semibold text-text-primary">
              Log in or join for free to continue browsing
            </h3>
            <p className="mx-auto mt-2 max-w-lg text-body text-text-secondary">
              Unlock access to hundreds of thousands of screens, full flow progressions, and high-resolution assets.
            </p>
            <div className="mt-6 flex justify-center gap-4">
              <Link
                href="/signup"
                className="flex h-11 items-center justify-center rounded-full bg-background-inverse px-6 text-body-bold text-text-inverse hover:bg-background-inverse-hover"
              >
                Join for free
              </Link>
              <Link
                href="/login"
                className="flex h-11 items-center justify-center rounded-full border border-border-secondary bg-background-primary px-6 text-body-bold text-text-primary hover:border-border-secondary-hover"
              >
                Log in
              </Link>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}

