import React from 'react';
import Link from 'next/link';
import { SCREEN_TYPES } from '@/data/mobbinMockData';

export default function ScreensTaxonomyPage() {
  const sections = [
    {
      title: "Account Management",
      items: [
        { name: "Delete & Deactivate Account", slug: "delete-deactivate-account" },
        { name: "Forgot Password", slug: "forgot-password" },
        { name: "Login", slug: "login" },
        { name: "Signup", slug: "signup" },
        { name: "My Account & Profile", slug: "my-account-profile" },
        { name: "Settings & Preferences", slug: "settings-preferences" },
      ]
    },
    {
      title: "Actions & Input",
      items: [
        { name: "Add & Create", slug: "add-create" },
        { name: "Edit", slug: "edit" },
        { name: "Filter & Sort", slug: "filter-sort" },
        { name: "Favorite & Pin", slug: "favorite-pin" },
        { name: "Share & Export", slug: "share-export" }
      ]
    },
    {
      title: "Navigation & Home",
      items: [
        { name: "Home", slug: "home" },
        { name: "Wallet & Balance", slug: "wallet-balance" },
        { name: "Search & Discover", slug: "search-discover" },
        { name: "Feed", slug: "feed" },
        { name: "Notifications", slug: "notifications" }
      ]
    }
  ];

  return (
    <div className="py-12 md:py-16">
      <div className="mx-auto max-w-[1728px] px-5 md:px-8">
        <header className="mb-12 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-text-primary sm:text-5xl">
            Explore Screens
          </h1>
          <p className="mt-2 text-feature text-text-secondary">
            Discover mobile screens, UI &amp; UX design ideas &amp; examples from the world’s best apps
          </p>
        </header>

        <div className="flex flex-col gap-12">
          {sections.map((section) => (
            <div key={section.title} className="rounded-24 border border-border-primary bg-background-primary p-6 md:p-8">
              <h2 className="text-title-2 font-semibold text-text-primary mb-6">
                {section.title}
              </h2>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                {section.items.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/explore/mobile/screens/${item.slug}`}
                    className="flex flex-col justify-between rounded-16 border border-border-secondary p-4 transition-colors hover:border-border-secondary-hover hover:bg-background-secondary"
                  >
                    <span className="text-body-bold text-text-primary">
                      {item.name}
                    </span>
                    <span className="mt-2 text-[11px] text-text-tertiary">
                      Browse screens &rarr;
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

