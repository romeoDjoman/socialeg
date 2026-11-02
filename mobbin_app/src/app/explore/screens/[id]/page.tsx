'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SCREEN_DATA, ScreenItem } from '@/data/mobbinMockData';
import { ScreenCard } from '@/components/ScreenCard';
import { useAppModal } from '@/components/AppProviders';
import {
  Bookmark,
  Copy,
  Check,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Sparkles,
  ArrowLeft,
  Share2,
  Lock,
} from 'lucide-react';

export default function ScreenDetailPage({ params }: { params: { id: string } }) {
  const { openProModal } = useAppModal();
  const screen = SCREEN_DATA.find((s) => s.id === params.id) || SCREEN_DATA[0];

  const [zoom, setZoom] = useState(100);
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);

  const similarScreens = SCREEN_DATA.filter((s) => s.id !== screen.id);

  const handleCopy = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col">
      {/* Top Breadcrumb & Quick Action Bar */}
      <div className="border-b border-border-primary bg-background-primary py-3">
        <div className="mx-auto flex max-w-[1728px] items-center justify-between px-5 md:px-8">
          <Link
            href="/explore/mobile"
            className="flex items-center gap-2 text-caption-bold text-text-secondary hover:text-text-primary"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to screens</span>
          </Link>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setSaved(!saved)}
              className={`flex h-9 items-center gap-1.5 rounded-full px-4 text-caption-bold transition-colors ${
                saved
                  ? 'bg-background-inverse text-text-inverse'
                  : 'border border-border-secondary bg-background-primary text-text-primary hover:border-border-secondary-hover'
              }`}
            >
              <Bookmark className={`h-3.5 w-3.5 ${saved ? 'fill-current' : ''}`} />
              <span>{saved ? 'Saved' : 'Save'}</span>
            </button>

            <button
              onClick={handleCopy}
              className="flex h-9 items-center gap-1.5 rounded-full border border-border-secondary bg-background-primary px-4 text-caption-bold text-text-primary transition-colors hover:border-border-secondary-hover"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-green-600" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? 'Copied' : 'Copy link'}</span>
            </button>

            <button
              onClick={openProModal}
              className="flex h-9 items-center gap-1.5 rounded-full bg-background-inverse px-4 text-caption-bold text-text-inverse hover:bg-background-inverse-hover"
            >
              <Sparkles className="h-3.5 w-3.5 text-amber-400" />
              <span>Export in Figma</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Stage & Inspector */}
      <div className="mx-auto grid w-full max-w-[1728px] grid-cols-1 gap-8 px-5 py-8 md:px-8 lg:grid-cols-12">
        
        {/* Left/Center Canvas: Device Viewport with Zoom */}
        <div className="relative flex min-h-[720px] flex-col items-center justify-center rounded-32 border border-border-primary bg-background-secondary/60 p-8 lg:col-span-8">
          
          {/* Zoom Controls Overlay */}
          <div className="absolute bottom-6 left-6 z-30 flex items-center gap-1 rounded-full border border-border-secondary bg-background-primary/95 p-1 shadow-sm backdrop-blur-sm">
            <button
              onClick={() => setZoom(Math.max(60, zoom - 15))}
              className="rounded-full p-1.5 text-text-secondary hover:bg-background-secondary hover:text-text-primary"
              aria-label="Zoom out"
            >
              <ZoomOut className="h-4 w-4" />
            </button>
            <span className="w-12 text-center text-caption font-semibold text-text-primary">
              {zoom}%
            </span>
            <button
              onClick={() => setZoom(Math.min(150, zoom + 15))}
              className="rounded-full p-1.5 text-text-secondary hover:bg-background-secondary hover:text-text-primary"
              aria-label="Zoom in"
            >
              <ZoomIn className="h-4 w-4" />
            </button>
            <button
              onClick={() => setZoom(100)}
              className="rounded-full p-1.5 text-text-secondary hover:bg-background-secondary hover:text-text-primary"
              aria-label="Reset zoom"
            >
              <Maximize2 className="h-4 w-4" />
            </button>
          </div>

          {/* Mobile Screen Mockup */}
          <div
            className="transition-transform duration-200 ease-out"
            style={{ transform: `scale(${zoom / 100})` }}
          >
            <div className="relative h-[640px] w-[295px] overflow-hidden rounded-[40px] bg-background-primary shadow-2xl">
              {/* Hairline 0.5px Inset Shadow */}
              <div className="screen-inset-border pointer-events-none absolute inset-0 z-20 rounded-[40px]" />

              <img
                src={screen.imageUrl}
                alt={screen.screenTitle}
                className="h-full w-full object-cover object-top select-none"
              />
            </div>
          </div>
        </div>

        {/* Right Info & Metadata Panel */}
        <div className="flex flex-col gap-6 lg:col-span-4">
          <div className="rounded-24 border border-border-secondary bg-background-primary p-6">
            
            {/* App header */}
            <div className="flex items-center gap-3">
              <img
                src={screen.appLogo}
                alt={screen.appName}
                className="h-10 w-10 rounded-12 object-cover border border-border-primary"
              />
              <div>
                <h2 className="text-title-3 font-semibold text-text-primary">
                  {screen.appName}
                </h2>
                <div className="text-caption text-text-tertiary">
                  {screen.platform.toUpperCase()} &bull; Published {screen.publishedAt}
                </div>
              </div>
            </div>

            <h1 className="mt-4 text-title-2 font-bold text-text-primary">
              {screen.screenTitle}
            </h1>

            <hr className="my-5 border-border-primary" />

            {/* Screen Type & Category */}
            <div className="flex flex-col gap-4">
              <div>
                <div className="text-caption-bold text-text-tertiary uppercase tracking-wider mb-2">
                  Category
                </div>
                <Link
                  href={`/explore/mobile/app-categories`}
                  className="inline-block rounded-full bg-background-tertiary px-3 py-1 text-caption-bold text-text-primary hover:bg-background-tertiary-hover"
                >
                  {screen.category}
                </Link>
              </div>

              <div>
                <div className="text-caption-bold text-text-tertiary uppercase tracking-wider mb-2">
                  UI Elements on this screen
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {screen.elements.map((el) => (
                    <span
                      key={el}
                      className="rounded-8 bg-background-secondary px-2.5 py-1 text-caption font-medium text-text-primary"
                    >
                      {el}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-caption-bold text-text-tertiary uppercase tracking-wider mb-2">
                  User Flows
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {screen.flows.map((flow) => (
                    <span
                      key={flow}
                      className="rounded-8 border border-border-secondary px-2.5 py-1 text-caption font-medium text-text-secondary"
                    >
                      {flow}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8">
              <button
                onClick={openProModal}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-background-inverse py-3 text-body-bold text-text-inverse hover:bg-background-inverse-hover"
              >
                <Lock className="h-4 w-4" />
                <span>Unlock High-Res PNG &amp; Vectors</span>
              </button>
            </div>

          </div>
        </div>

      </div>

      {/* Explore Similar Screens */}
      <section className="border-t border-border-primary bg-background-secondary/30 py-16">
        <div className="mx-auto max-w-[1728px] px-5 md:px-8">
          <h2 className="mb-8 text-title-1 font-semibold text-text-primary">
            Explore similar screens
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {similarScreens.map((s) => (
              <ScreenCard key={s.id} screen={s} onRequirePro={openProModal} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

