import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CUSTOMER_STORIES } from '@/data/mobbinMockData';
import { ArrowLeft, Quote } from 'lucide-react';

export default function CustomerStoryDetailPage({ params }: { params: { slug: string } }) {
  const story = CUSTOMER_STORIES.find((s) => s.slug === params.slug) || CUSTOMER_STORIES[0];

  return (
    <article className="py-16 md:py-24">
      <div className="mx-auto max-w-4xl px-5 md:px-8">
        <Link
          href="/customers"
          className="mb-8 inline-flex items-center gap-2 text-caption-bold text-text-secondary hover:text-text-primary"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to customer stories</span>
        </Link>

        <span className="rounded-full bg-background-tertiary px-3.5 py-1 text-caption-bold text-text-secondary">
          {story.category}
        </span>

        <h1 className="mt-4 text-4xl font-bold tracking-tight text-text-primary sm:text-5xl md:text-6xl">
          {story.title}
        </h1>

        <div className="mt-6 flex items-center gap-4 text-caption text-text-secondary border-b border-border-primary pb-8">
          <div>
            <span className="font-semibold text-text-primary">{story.author}</span>
            <span className="mx-2">&bull;</span>
            <span>{story.role} at {story.company}</span>
          </div>
        </div>

        <div className="my-8 overflow-hidden rounded-32 bg-background-secondary shadow-lg">
          <img
            src={story.coverImage}
            alt={story.title}
            className="h-80 w-full object-cover"
          />
        </div>

        {/* Quote Callout */}
        <div className="my-10 rounded-24 border border-border-secondary bg-background-secondary p-8">
          <Quote className="h-8 w-8 text-blue-600 mb-3" />
          <blockquote className="text-xl font-medium text-text-primary italic sm:text-2xl">
            &ldquo;{story.quote}&rdquo;
          </blockquote>
          <div className="mt-4 text-caption-bold text-text-primary">
            — {story.author}, {story.company}
          </div>
        </div>

        <div className="prose max-w-none text-body text-text-secondary leading-relaxed flex flex-col gap-6">
          <p>
            When building high-stakes consumer and developer products, user expectations are relentlessly high. Designing every detail from first principles is costly and slow.
          </p>
          <p>
            With Mobbin, the team at {story.company} gained instant access to real implementation patterns from industry leaders. Instead of guessing how onboarding flows or complex micro-interactions should behave, they inspected production designs to establish proven UX patterns right from day one.
          </p>
        </div>

        <div className="mt-16 border-t border-border-primary pt-8 text-center">
          <h3 className="text-title-2 font-bold text-text-primary">
            Ready to speed up your design process?
          </h3>
          <div className="mt-6 flex justify-center gap-4">
            <Link
              href="/signup"
              className="flex h-11 items-center justify-center rounded-full bg-background-inverse px-6 text-body-bold text-text-inverse hover:bg-background-inverse-hover"
            >
              Join for free
            </Link>
          </div>
        </div>

      </div>
    </article>
  );
}

