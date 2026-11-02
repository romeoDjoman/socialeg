'use client';

import React, { useState } from 'react';
import { PlatformToggle } from '@/components/PlatformToggle';
import { ContentTypeNavigation } from '@/components/ContentTypeNavigation';
import { FilterBar } from '@/components/FilterBar';
import { ScreenCard } from '@/components/ScreenCard';
import { SCREEN_DATA, CATEGORIES } from '@/data/mobbinMockData';
import { useAppModal } from '@/components/AppProviders';

export default function ExploreSitesPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const { openProModal } = useAppModal();

  return (
    <div className="flex flex-col">
      <section className="bg-background-primary pt-12 pb-8 text-center md:pt-16">
        <div className="mx-auto max-w-[1728px] px-5 md:px-8">
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-6">
            <header className="grid gap-4">
              <h1 className="text-4xl font-bold tracking-tight text-text-primary sm:text-5xl md:text-6xl lg:text-[64px]">
                Explore marketing websites
              </h1>
              <p className="mx-auto max-w-xl text-feature text-text-secondary">
                Curated landing pages, marketing sites, and product launches from leading tech companies
              </p>
            </header>
            <PlatformToggle current="sites" />
          </div>

          <div className="mt-12">
            <ContentTypeNavigation platform="sites" />
          </div>
        </div>
      </section>

      <FilterBar
        categories={CATEGORIES}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        countLabel={`${SCREEN_DATA.length} sites`}
      />

      <section className="py-10">
        <div className="mx-auto max-w-[1728px] px-5 md:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {SCREEN_DATA.map((screen) => (
              <ScreenCard
                key={screen.id}
                screen={screen}
                onRequirePro={openProModal}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

