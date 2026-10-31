'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles, Bot, CheckCircle2, ChevronRight } from 'lucide-react';
import { SCREEN_DATA, CUSTOMER_STORIES } from '@/data/mobbinMockData';
import { ScreenCard } from '@/components/ScreenCard';
import { useAppModal } from '@/components/AppProviders';

export default function HomePage() {
  const { openProModal } = useAppModal();

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-16 md:pt-28 md:pb-24">
        <div className="mx-auto max-w-[1728px] px-5 text-center md:px-8">
          <div className="mx-auto flex max-w-4xl flex-col items-center">
            
            {/* Pill Banner */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border-secondary bg-background-secondary px-3.5 py-1 text-caption-bold text-text-primary transition-colors hover:border-border-secondary-hover">
              <Sparkles className="h-3.5 w-3.5 text-blue-600" />
              <span>Introducing Mobbin MCP for AI Agents</span>
              <ChevronRight className="h-3.5 w-3.5 text-text-tertiary" />
            </div>

            {/* H1 Title */}
            <h1 className="text-balance text-4xl font-bold tracking-tight text-text-primary sm:text-6xl md:text-7xl lg:text-[80px] lg:leading-[1.05]">
              Where teams and agents find designs that work
            </h1>

            {/* Subtitle */}
            <p className="mt-6 max-w-2xl text-feature text-text-secondary sm:text-xl">
              Save hundreds of hours of design research with the world&rsquo;s largest library of mobile &amp; web apps, screens, UI elements, and user flows.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/signup"
                className="flex h-12 items-center justify-center rounded-full bg-background-inverse px-6 text-body-bold text-text-inverse transition-colors hover:bg-background-inverse-hover"
              >
                Join for free
              </Link>
              <Link
                href="/explore/mobile"
                className="flex h-12 items-center justify-center rounded-full border border-border-secondary bg-background-primary px-6 text-body-bold text-text-primary transition-colors hover:border-border-secondary-hover hover:bg-background-secondary"
              >
                Explore library
              </Link>
              <Link
                href="/mcp"
                className="flex h-12 items-center justify-center gap-2 rounded-full bg-background-tertiary px-6 text-body-bold text-text-primary transition-colors hover:bg-background-tertiary-hover"
              >
                <Bot className="h-4 w-4" />
                <span>Connect MCP</span>
              </Link>
            </div>

            {/* Social Proof */}
            <div className="mt-12 text-caption font-medium uppercase tracking-wider text-text-tertiary">
              Trusted by 500,000+ creators and designers worldwide
            </div>

          </div>
        </div>
      </section>

      {/* Featured Screens Grid */}
      <section className="border-t border-border-primary bg-background-secondary/30 py-16">
        <div className="mx-auto max-w-[1728px] px-5 md:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-title-1 font-semibold text-text-primary">
                What&rsquo;s trending this week
              </h2>
              <p className="mt-1 text-feature text-text-secondary">
                Curated user flows and interaction patterns from top-tier apps.
              </p>
            </div>
            <Link
              href="/explore/mobile"
              className="flex items-center gap-1 text-body-bold text-text-primary hover:text-text-secondary"
            >
              <span>View all</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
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
      </section>

      {/* Customer Stories Section */}
      <section className="py-20">
        <div className="mx-auto max-w-[1728px] px-5 md:px-8">
          <div className="mb-10 text-center">
            <h2 className="text-title-1 font-semibold text-text-primary">
              Trusted by teams that build world-class apps
            </h2>
            <p className="mt-2 text-feature text-text-secondary">
              See how modern teams design faster with Mobbin.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {CUSTOMER_STORIES.map((story) => (
              <Link
                key={story.slug}
                href={`/customers/${story.slug}`}
                className="group relative flex flex-col justify-between overflow-hidden rounded-24 border border-border-secondary bg-background-primary p-8 transition-all hover:border-border-secondary-hover hover:shadow-lg"
              >
                <div>
                  <span className="rounded-full bg-background-tertiary px-3 py-1 text-caption-bold text-text-secondary">
                    {story.category}
                  </span>
                  <h3 className="mt-4 text-title-3 font-semibold text-text-primary group-hover:text-blue-600 transition-colors">
                    {story.title}
                  </h3>
                  <p className="mt-3 text-body text-text-secondary">
                    &ldquo;{story.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-8 border-t border-border-primary pt-4 text-caption text-text-tertiary">
                  <div className="font-semibold text-text-primary">{story.author}</div>
                  <div>{story.role} at {story.company}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* MCP AI Banner */}
      <section className="border-t border-border-primary bg-background-inverse py-20 text-text-inverse">
        <div className="mx-auto max-w-4xl px-5 text-center md:px-8">
          <Bot className="mx-auto h-12 w-12 text-blue-400" />
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
            Give your AI agents access to Mobbin.
          </h2>
          <p className="mt-4 text-feature text-gray-300">
            With the Mobbin MCP server, Cursor, Claude, Antigravity, and your AI coding agents can search real screens and UI implementations in real-time.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link
              href="/mcp"
              className="flex h-12 items-center justify-center rounded-full bg-white px-6 text-body-bold text-black hover:bg-gray-100"
            >
              Get started with MCP
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Box */}
      <section className="py-24 text-center">
        <div className="mx-auto max-w-2xl px-5">
          <h2 className="text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
            Find what works. Design what&rsquo;s next.
          </h2>
          <p className="mt-3 text-feature text-text-secondary">
            Join over 500,000 product designers, researchers, and engineers today.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link
              href="/signup"
              className="flex h-12 items-center justify-center rounded-full bg-background-inverse px-8 text-body-bold text-text-inverse hover:bg-background-inverse-hover"
            >
              Join for free
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
