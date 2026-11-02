'use client';

import React from 'react';
import Link from 'next/link';
import { X, Check, Sparkles } from 'lucide-react';

interface ProModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ProModal({ isOpen, onClose }: ProModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-in fade-in duration-150">
      <div
        className="relative w-full max-w-lg overflow-hidden rounded-32 border border-border-secondary bg-background-primary p-8 shadow-modal animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-6 right-6 rounded-full p-2 text-text-tertiary transition-colors hover:bg-background-secondary hover:text-text-primary"
          aria-label="Close dialog"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-2 text-caption-bold uppercase tracking-wider text-text-secondary">
          <Sparkles className="h-4 w-4 text-amber-500" />
          <span>Mobbin Pro</span>
        </div>

        <h2 className="mt-3 text-title-1 font-semibold text-text-primary">
          Unlock the full design library
        </h2>
        <p className="mt-2 text-feature text-text-secondary">
          Get unrestricted access to 600,000+ screens, user flows, copy exports, and MCP for your AI agents.
        </p>

        <div className="mt-6 rounded-24 border border-border-secondary bg-background-secondary p-5">
          <div className="flex items-baseline justify-between">
            <span className="text-body-bold text-text-primary">Pro Plan</span>
            <div className="text-right">
              <span className="text-title-2 font-bold text-text-primary">$15</span>
              <span className="text-caption text-text-secondary"> / month</span>
              <div className="text-[11px] text-text-tertiary">billed yearly</div>
            </div>
          </div>

          <ul className="mt-4 flex flex-col gap-2.5 text-body text-text-secondary">
            {[
              'Unlimited access to all mobile & web screens',
              'Multi-step user flows & animations',
              'Figma export & full-resolution image downloads',
              'AI Search & Mobbin MCP Server access',
              'Unlimited private collections & team sharing',
            ].map((feature) => (
              <li key={feature} className="flex items-center gap-2">
                <Check className="h-4 w-4 shrink-0 text-text-primary" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-col gap-3">
          <Link
            href="/pricing"
            onClick={onClose}
            className="flex h-12 w-full items-center justify-center rounded-full bg-background-inverse text-body-bold text-text-inverse transition-colors hover:bg-background-inverse-hover"
          >
            Upgrade to Pro
          </Link>
          <button
            onClick={onClose}
            className="text-center text-caption-bold text-text-secondary hover:text-text-primary"
          >
            Maybe later
          </button>
        </div>
      </div>
    </div>
  );
}

