'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles, Bot, ChevronRight } from 'lucide-react';
import { MobbinHeroIndex } from '@/components/MobbinHeroIndex';
import { MobbinFilterBar } from '@/components/MobbinFilterBar';
import { MobbinShowcaseGrid } from '@/components/MobbinShowcaseGrid';
import { CUSTOMER_STORIES } from '@/data/mobbinMockData';
import { useAppModal } from '@/components/AppProviders';

export default function HomePage() {
  const { openProModal, openFilterPopover } = useAppModal();
  const [activeTab, setActiveTab] = useState('all');
  const [domain, setDomain] = useState('travail');

  return (
    <div className="flex flex-col">
      {/* 4-Column Hero Mega-Index with Interactive Hover Previews */}
      <section className="border-b border-border-primary bg-background-primary pt-8 pb-4">
        <div className="mx-auto max-w-[1680px] px-5 md:px-8">
          
          {/* Top Pill Announcement */}
          <div className="mb-4 flex items-center justify-between">
            <div className="inline-flex items-center gap-2 rounded-full border border-border-secondary bg-background-secondary px-3.5 py-1 text-caption-bold text-text-primary">
              <Sparkles className="h-3.5 w-3.5 text-blue-600" />
              <span>Index interactif Socialeg &bull; Survolez les rubriques pour prévisualiser les écrans</span>
            </div>
            <span className="hidden sm:inline-block text-caption text-text-tertiary">
              Appuyez sur <kbd className="font-mono text-xs">⌘K</kbd> pour chercher
            </span>
          </div>

          {/* 4 Columns (Domaines, Textes, Outils, Parcours) with dimming hover & HoverPreview */}
          <MobbinHeroIndex />

        </div>
      </section>

      {/* Filter Bar with Domain Switcher & Flash News Banner */}
      <section className="bg-background-primary pt-2">
        <div className="mx-auto max-w-[1680px] px-5 md:px-8">
          <MobbinFilterBar
            activeTab={activeTab}
            onTabChange={setActiveTab}
            domain={domain}
            setDomain={setDomain}
            onOpenFilter={openFilterPopover}
            showFlash={true}
          />
        </div>
      </section>

      {/* 4-Column Interactive Showcase Grid with Embedded Device Screens */}
      <section className="bg-background-secondary/30 py-8">
        <div className="mx-auto max-w-[1680px] px-5 md:px-8">
          <div className="mb-6 flex items-end justify-between">
            <div>
              <h2 className="text-title-1 font-semibold text-text-primary">
                Vitrines interactives &amp; écrans modèles
              </h2>
              <p className="mt-1 text-feature text-text-secondary">
                Simulateurs, textes officiels consolidés et actualités avec rendu fidèle iOS.
              </p>
            </div>
            <Link
              href="/explore/mobile"
              className="flex items-center gap-1 text-body-bold text-text-primary hover:text-text-secondary"
            >
              <span>Voir tout le catalogue</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Interactive phone cards grid */}
          <MobbinShowcaseGrid onOpenCard={() => openProModal()} />
        </div>
      </section>

      {/* Customer Stories Section */}
      <section className="py-20 border-t border-border-primary">
        <div className="mx-auto max-w-[1680px] px-5 md:px-8">
          <div className="mb-10 text-center">
            <h2 className="text-title-1 font-semibold text-text-primary">
              Approuvé par les directions juridiques et RH en Côte d&rsquo;Ivoire
            </h2>
            <p className="mt-2 text-feature text-text-secondary">
              Découvrez comment nos utilisateurs gagnent un temps précieux avec Socialeg.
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
            Donnez à vos agents IA accès au droit ivoirien avec Mobbin MCP.
          </h2>
          <p className="mt-4 text-feature text-gray-300">
            Avec le serveur MCP Socialeg &amp; Mobbin, Cursor, Claude et vos agents de codage peuvent sourcer et vérifier les articles de lois en temps réel sans hallucination.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link
              href="/mcp"
              className="flex h-12 items-center justify-center rounded-full bg-white px-6 text-body-bold text-black hover:bg-gray-100"
            >
              Démarrer avec le serveur MCP
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Box */}
      <section className="py-24 text-center">
        <div className="mx-auto max-w-2xl px-5">
          <h2 className="text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
            Prenez une longueur d&rsquo;avance sur le droit social.
          </h2>
          <p className="mt-3 text-feature text-text-secondary">
            Rejoignez des centaines de professionnels RH et juristes dès aujourd&rsquo;hui.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link
              href="/signup"
              className="flex h-12 items-center justify-center rounded-full bg-background-inverse px-8 text-body-bold text-text-inverse hover:bg-background-inverse-hover"
            >
              Créer un compte gratuit
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
