'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { PlatformToggle } from '@/components/PlatformToggle';
import { ContentTypeNavigation } from '@/components/ContentTypeNavigation';
import { FilterBar } from '@/components/FilterBar';
import { ScreenCard } from '@/components/ScreenCard';
import { SCREEN_DATA, CATEGORIES } from '@/data/mobbinMockData';
import { useAppModal } from '@/components/AppProviders';

export default function ExploreWebPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const { openProModal } = useAppModal();

  const webScreens = SCREEN_DATA.filter((s) => s.platform === 'web' || activeCategory === 'all');

  return (
    <div className="flex flex-col">
      <section className="bg-background-primary pt-12 pb-8 text-center md:pt-16">
        <div className="mx-auto max-w-[1728px] px-5 md:px-8">
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-6">
            <header className="grid gap-4">
              <h1 className="text-4xl font-bold tracking-tight text-text-primary sm:text-5xl md:text-6xl lg:text-[64px]">
                Explore web app designs
              </h1>
              <p className="mx-auto max-w-xl text-feature text-text-secondary">
                Discover SaaS, web app dashboards, and desktop UI &amp; UX design ideas from the world’s best web products
              </p>
            </header>
            <PlatformToggle current="web" />
          </div>

          <div className="mt-12">
            <ContentTypeNavigation platform="web" />
          </div>
        </div>
      </section>

      <FilterBar
        categories={CATEGORIES}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        countLabel={`${webScreens.length} web screens`}
      />

      <section className="py-10">
        <div className="mx-auto max-w-[1728px] px-5 md:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {webScreens.map((screen) => (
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

