import React from 'react';
import Link from 'next/link';
import { CATEGORIES } from '@/data/mobbinMockData';

export default function AppCategoriesTaxonomyPage() {
  return (
    <div className="py-12 md:py-16">
      <div className="mx-auto max-w-[1728px] px-5 md:px-8">
        <header className="mb-10 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-text-primary sm:text-5xl">
            Explore App Categories
          </h1>
          <p className="mt-2 text-feature text-text-secondary">
            Browse mobile designs organized by industry and vertical
          </p>
        </header>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/explore/mobile?category=${cat.slug}`}
              className="flex items-center justify-between rounded-24 border border-border-secondary bg-background-primary p-6 transition-all hover:border-border-secondary-hover hover:shadow-sm"
            >
              <div>
                <h3 className="text-title-3 font-semibold text-text-primary">
                  {cat.name}
                </h3>
                <span className="text-caption text-text-tertiary">
                  {cat.count.toLocaleString()} screens
                </span>
              </div>
              <span className="text-body-bold text-blue-600">&rarr;</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

