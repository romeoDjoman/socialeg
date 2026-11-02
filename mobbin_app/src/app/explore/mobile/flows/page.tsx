import React from 'react';
import Link from 'next/link';
import { FLOWS } from '@/data/mobbinMockData';

export default function FlowsTaxonomyPage() {
  return (
    <div className="py-12 md:py-16">
      <div className="mx-auto max-w-[1728px] px-5 md:px-8">
        <header className="mb-10 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-text-primary sm:text-5xl">
            Explore User Flows
          </h1>
          <p className="mt-2 text-feature text-text-secondary">
            Step-by-step UX walkthroughs, from onboarding and login to checkout
          </p>
        </header>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {FLOWS.map((flow) => (
            <Link
              key={flow.slug}
              href={`/explore/mobile/screens/${flow.slug}`}
              className="flex items-center justify-between rounded-24 border border-border-secondary bg-background-primary p-6 transition-all hover:border-border-secondary-hover hover:shadow-sm"
            >
              <div>
                <h3 className="text-title-3 font-semibold text-text-primary">
                  {flow.name}
                </h3>
                <span className="text-caption text-text-tertiary">
                  {flow.count.toLocaleString()} flows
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

