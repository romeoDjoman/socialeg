import React from 'react';
import Link from 'next/link';
import { MobbinLogo } from './MobbinLogo';

export function FooterReveal() {
  return (
    <footer className="w-full border-t border-border-primary bg-background-primary py-16">
      <div className="mx-auto max-w-[1728px] px-5 md:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-5">
          
          {/* Brand info */}
          <div className="col-span-2 flex flex-col gap-4">
            <Link href="/" className="block h-[20px]">
              <MobbinLogo />
            </Link>
            <p className="max-w-sm text-body text-text-secondary">
              The world&rsquo;s largest mobile and web design library. Discover design patterns from real apps and sites.
            </p>
            <div className="text-caption text-text-tertiary">
              &copy; {new Date().getFullYear()} Mobbin Design Pte. Ltd. All rights reserved.
            </div>
          </div>

          {/* Products */}
          <div className="flex flex-col gap-3">
            <span className="text-caption-bold uppercase tracking-wider text-text-primary">Products</span>
            <Link href="/pricing" className="text-body text-text-secondary hover:text-text-primary">Pricing</Link>
            <Link href="/mcp" className="flex items-center gap-1.5 text-body text-text-secondary hover:text-text-primary">
              <span>MCP</span>
              <span className="rounded-full bg-background-tertiary px-1.5 py-0.2 text-[10px] font-semibold text-text-primary">New</span>
            </Link>
            <Link href="/customers" className="text-body text-text-secondary hover:text-text-primary">Customer Stories</Link>
          </div>

          {/* Resources */}
          <div className="flex flex-col gap-3">
            <span className="text-caption-bold uppercase tracking-wider text-text-primary">Resources</span>
            <Link href="/explore/mobile" className="text-body text-text-secondary hover:text-text-primary">Explore</Link>
            <Link href="/explore/mobile/app-categories" className="text-body text-text-secondary hover:text-text-primary">Categories</Link>
            <Link href="/explore/mobile/screens" className="text-body text-text-secondary hover:text-text-primary">Screens</Link>
            <Link href="/explore/mobile/ui-elements" className="text-body text-text-secondary hover:text-text-primary">UI Elements</Link>
            <Link href="/explore/mobile/flows" className="text-body text-text-secondary hover:text-text-primary">Flows</Link>
          </div>

          {/* Company & Legal */}
          <div className="flex flex-col gap-3">
            <span className="text-caption-bold uppercase tracking-wider text-text-primary">Company</span>
            <Link href="/terms" className="text-body text-text-secondary hover:text-text-primary">Terms</Link>
            <Link href="/privacy" className="text-body text-text-secondary hover:text-text-primary">Privacy</Link>
            <a href="https://x.com/mobbin" target="_blank" rel="noreferrer" className="text-body text-text-secondary hover:text-text-primary">X (Twitter)</a>
            <a href="https://youtube.com/@mobbindesign" target="_blank" rel="noreferrer" className="text-body text-text-secondary hover:text-text-primary">YouTube</a>
          </div>

        </div>
      </div>
    </footer>
  );
}

