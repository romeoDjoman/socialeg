'use client';

import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SCREEN_DATA, SCREEN_TYPES, CATEGORIES } from '@/data/mobbinMockData';
import { ScreenCard } from '@/components/ScreenCard';
import { FilterBar } from '@/components/FilterBar';
import { useAppModal } from '@/components/AppProviders';

export default function ScreenCategoryGalleryPage({ params }: { params: { slug: string } }) {
  const { openProModal } = useAppModal();
  const screenType = SCREEN_TYPES.find((t) => t.slug === params.slug) || {
    name: params.slug.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase()),
    slug: params.slug,
    count: 24,
  };

  const matchingScreens = SCREEN_DATA.filter(
    (s) =>
      s.screenTypeSlug === params.slug ||
      s.elements.some((el) => el.toLowerCase().includes(params.slug.replace(/-/g, ' '))) ||
      s.flows.some((f) => f.toLowerCase().includes(params.slug.replace(/-/g, ' ')))
  );

  const displayScreens = matchingScreens.length > 0 ? matchingScreens : SCREEN_DATA;

  return (
    <div className="flex flex-col">
      <header className="border-b border-border-primary bg-background-primary py-12 text-center md:py-16">
        <div className="mx-auto max-w-4xl px-5">
          <div className="mb-2 text-caption-bold uppercase tracking-wider text-text-tertiary">
            Mobile Screens Gallery
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-text-primary sm:text-5xl">
            Mobile App {screenType.name} Screen Examples
          </h1>
          <p className="mt-3 text-feature text-text-secondary">
            Discover real-world iOS and Android {screenType.name.toLowerCase()} screens and design patterns from top-tier products.
          </p>
        </div>
      </header>

      <FilterBar
        categories={CATEGORIES}
        activeCategory="all"
        onSelectCategory={() => {}}
        countLabel={`${displayScreens.length} results`}
      />

      <section className="py-10">
        <div className="mx-auto max-w-[1728px] px-5 md:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {displayScreens.map((screen) => (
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

