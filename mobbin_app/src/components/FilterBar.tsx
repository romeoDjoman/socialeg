'use client';

import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, SlidersHorizontal } from 'lucide-react';

interface FilterBarProps {
  categories: { name: string; slug: string }[];
  activeCategory: string;
  onSelectCategory: (slug: string) => void;
  countLabel?: string;
}

export function FilterBar({
  categories,
  activeCategory,
  onSelectCategory,
  countLabel,
}: FilterBarProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const offset = direction === 'left' ? -220 : 220;
      scrollRef.current.scrollBy({ left: offset, behavior: 'smooth' });
    }
  };

  return (
    <div className="sticky top-[64px] z-30 w-full border-b border-border-primary bg-background-primary/95 py-3 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1728px] items-center justify-between px-5 md:px-8">
        
        {/* Left: Filter indicator or filter dialog trigger */}
        <div className="flex items-center gap-3">
          <button className="flex h-9 items-center gap-2 rounded-full border border-border-secondary bg-background-primary px-3 text-caption-bold text-text-primary transition-colors hover:border-border-secondary-hover">
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>Filters</span>
          </button>
          {countLabel && (
            <span className="hidden text-caption text-text-secondary md:inline">
              {countLabel}
            </span>
          )}
        </div>

        {/* Middle: Horizontal Pill Carousel */}
        <div className="relative mx-4 flex flex-1 items-center overflow-hidden">
          <button
            onClick={() => scroll('left')}
            className="z-10 flex h-8 w-8 items-center justify-center rounded-full bg-background-primary/80 shadow-sm text-text-secondary transition-colors hover:text-text-primary"
            aria-label="Scroll left"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div
            ref={scrollRef}
            className="scrollbar-none flex flex-1 items-center gap-2 overflow-x-auto px-2 py-1"
          >
            <button
              onClick={() => onSelectCategory('all')}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-caption-bold transition-colors ${
                activeCategory === 'all'
                  ? 'bg-background-inverse text-text-inverse'
                  : 'bg-background-tertiary text-text-primary hover:bg-background-tertiary-hover'
              }`}
            >
              All
            </button>
            {categories.map((c) => {
              const isSelected = activeCategory === c.slug;
              return (
                <button
                  key={c.slug}
                  onClick={() => onSelectCategory(c.slug)}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 text-caption-bold transition-colors ${
                    isSelected
                      ? 'bg-background-inverse text-text-inverse'
                      : 'bg-background-tertiary text-text-primary hover:bg-background-tertiary-hover'
                  }`}
                >
                  {c.name}
                </button>
              );
            })}
          </div>

          <button
            onClick={() => scroll('right')}
            className="z-10 flex h-8 w-8 items-center justify-center rounded-full bg-background-primary/80 shadow-sm text-text-secondary transition-colors hover:text-text-primary"
            aria-label="Scroll right"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* Right: Quick Sort */}
        <div className="hidden items-center gap-2 md:flex">
          <select className="h-9 rounded-full border border-border-secondary bg-background-primary px-3 text-caption text-text-primary outline-none transition-colors hover:border-border-secondary-hover">
            <option value="trending">Trending</option>
            <option value="popular">Most Popular</option>
            <option value="newest">Newest</option>
          </select>
        </div>

      </div>
    </div>
  );
}

