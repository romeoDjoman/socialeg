'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ScreenItem } from '@/data/mobbinMockData';
import { Bookmark, Copy, Check, Lock } from 'lucide-react';

interface ScreenCardProps {
  screen: ScreenItem;
  onSave?: (screen: ScreenItem) => void;
  onRequirePro?: () => void;
}

export function ScreenCard({ screen, onSave, onRequirePro }: ScreenCardProps) {
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(window.location.origin + `/explore/screens/${screen.id}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSave = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setSaved(!saved);
    if (onSave) onSave(screen);
  };

  return (
    <div className="group relative flex flex-col">
      {/* Device Frame */}
      <Link
        href={`/explore/screens/${screen.id}`}
        className="relative block aspect-[9/19.5] w-full overflow-hidden rounded-[32px] bg-background-secondary shadow-sm transition-all duration-200 group-hover:scale-[1.015] group-hover:shadow-md"
      >
        {/* Hairline 0.5px retina border overlay */}
        <div className="screen-inset-border pointer-events-none absolute inset-0 z-20 rounded-[32px]" />

        {/* Screen Image */}
        <img
          src={screen.imageUrl}
          alt={screen.screenTitle}
          className="h-full w-full object-cover object-top select-none transition-transform duration-300"
          loading="lazy"
        />

        {/* Pro Badge */}
        {screen.isPro && (
          <div className="absolute top-3 left-3 z-20 flex items-center gap-1 rounded-full bg-background-inverse/80 px-2.5 py-1 text-[11px] font-semibold text-text-inverse backdrop-blur-sm">
            <Lock className="h-3 w-3" />
            <span>PRO</span>
          </div>
        )}

        {/* Floating Quick Actions Overlay */}
        <div className="absolute top-3 right-3 z-30 flex items-center gap-1.5 opacity-0 transition-opacity duration-150 group-hover:opacity-100">
          <button
            onClick={handleSave}
            title={saved ? "Saved" : "Save to collection"}
            className={`flex h-8 items-center gap-1 rounded-full px-2.5 text-caption-bold shadow-md transition-colors ${
              saved
                ? 'bg-background-inverse text-text-inverse'
                : 'bg-background-primary/95 text-text-primary hover:bg-background-primary'
            }`}
          >
            <Bookmark className={`h-3.5 w-3.5 ${saved ? 'fill-current' : ''}`} />
            <span>{saved ? 'Saved' : 'Save'}</span>
          </button>

          <button
            onClick={handleCopy}
            title="Copy link"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-background-primary/95 text-text-primary shadow-md transition-colors hover:bg-background-primary"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-green-600" /> : <Copy className="h-3.5 w-3.5" />}
          </button>
        </div>
      </Link>

      {/* Metadata & App Row */}
      <div className="mt-3 flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          {screen.appLogo ? (
            <img
              src={screen.appLogo}
              alt={screen.appName}
              className="h-5 w-5 rounded-full object-cover border border-border-primary"
            />
          ) : (
            <div className="h-5 w-5 rounded-full bg-background-tertiary" />
          )}
          <span className="text-body-bold text-text-primary hover:underline">
            {screen.appName}
          </span>
        </div>

        <span className="text-caption text-text-tertiary">
          {screen.category}
        </span>
      </div>

      {/* Screen Tags Chips */}
      <div className="mt-1.5 flex flex-wrap gap-1 px-1">
        {screen.elements.slice(0, 2).map((el) => (
          <span
            key={el}
            className="rounded-8 bg-background-tertiary px-2 py-0.5 text-[11px] font-medium text-text-secondary"
          >
            {el}
          </span>
        ))}
        {screen.screenType && (
          <span className="rounded-8 bg-background-tertiary px-2 py-0.5 text-[11px] font-medium text-text-secondary">
            {screen.screenType}
          </span>
        )}
      </div>
    </div>
  );
}

