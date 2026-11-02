import React from 'react';
import Link from 'next/link';
import { CUSTOMER_STORIES } from '@/data/mobbinMockData';

export default function CustomersPage() {
  return (
    <div className="py-16 md:py-24">
      <div className="mx-auto max-w-[1728px] px-5 md:px-8">
        <header className="mx-auto max-w-4xl text-center mb-16">
          <h1 className="text-4xl font-bold tracking-tight text-text-primary sm:text-6xl md:text-7xl">
            Every team designs something different. None start from a blank canvas.
          </h1>
          <p className="mt-4 text-feature text-text-secondary sm:text-xl">
            Learn how world-class designers and engineers use Mobbin to build better interfaces faster.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {CUSTOMER_STORIES.map((story) => (
            <Link
              key={story.slug}
              href={`/customers/${story.slug}`}
              className="group flex flex-col overflow-hidden rounded-24 border border-border-secondary bg-background-primary transition-all hover:border-border-secondary-hover hover:shadow-xl"
            >
              <div className="h-48 w-full overflow-hidden bg-background-secondary">
                <img
                  src={story.coverImage}
                  alt={story.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <span className="rounded-full bg-background-tertiary px-3 py-1 text-caption-bold text-text-secondary">
                    {story.category}
                  </span>
                  <h2 className="mt-3 text-title-3 font-semibold text-text-primary group-hover:text-blue-600 transition-colors">
                    {story.title}
                  </h2>
                  <p className="mt-2 text-body text-text-secondary">
                    {story.summary}
                  </p>
                </div>

                <div className="mt-6 border-t border-border-primary pt-4 text-caption text-text-tertiary">
                  <div className="font-semibold text-text-primary">{story.author}</div>
                  <div>{story.role}, {story.company}</div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

