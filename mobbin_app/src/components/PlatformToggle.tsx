'use client';

import React from 'react';
import Link from 'next/link';

interface PlatformToggleProps {
  current: 'mobile' | 'web' | 'sites';
}

export function PlatformToggle({ current }: PlatformToggleProps) {
  const tabs = [
    { id: 'mobile', label: 'Mobile', href: '/explore/mobile' },
    { id: 'web', label: 'Web', href: '/explore/web' },
    { id: 'sites', label: 'Sites', href: '/explore/sites' },
  ];

  return (
    <div
      role="radiogroup"
      aria-label="Platform selection"
      className="relative isolate flex h-11 w-fit select-none items-center gap-[2px] rounded-full bg-background-tertiary p-[4px]"
    >
      {tabs.map((tab) => {
        const isActive = current === tab.id;
        return (
          <Link
            key={tab.id}
            href={tab.href}
            role="radio"
            aria-checked={isActive}
            className={`relative z-10 flex h-full items-center justify-center rounded-full px-4 text-body-bold transition-colors duration-200 ${
              isActive ? 'text-text-primary' : 'text-text-tertiary hover:text-text-secondary'
            }`}
          >
            {tab.label}
          </Link>
        );
      })}

      {/* Animated Thumb */}
      <div
        className="pointer-events-none absolute inset-y-[4px] -z-10 rounded-full bg-background-primary shadow-segmented-thumb transition-all duration-200 ease-out"
        style={{
          width: '74px',
          left: current === 'mobile' ? '4px' : current === 'web' ? '80px' : '148px',
        }}
      />
    </div>
  );
}

