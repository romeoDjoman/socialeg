"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUp } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TocItem {
  id: string;
  label: string;
}

export default function TableOfContents() {
  const pathname = usePathname();
  const [headings, setHeadings] = useState<TocItem[]>([]);
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    // Wait for the render to finish before parsing DOM
    const parseHeadings = () => {
      const elements = Array.from(document.querySelectorAll('main h2[id]'));
      if (elements.length === 0) {
        setHeadings([]);
        return;
      }

      const items: TocItem[] = elements.map((elem) => ({
        id: elem.id,
        label: elem.textContent?.replace('#', '').trim() || '',
      }));
      
      setHeadings(items);
    };

    // Parse immediately and also after a short delay for dynamic content
    parseHeadings();
    const timeout = setTimeout(parseHeadings, 500);

    return () => clearTimeout(timeout);
  }, [pathname]); // Re-run when pathname changes

  useEffect(() => {
    if (headings.length === 0) return;

    // Intersection observer to detect active heading
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '0px 0px -80% 0px' }
    );

    headings.forEach((heading) => {
      const el = document.getElementById(heading.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [headings]);

  if (headings.length === 0) {
    return null; // Don't render TOC if no headings found
  }

  return (
    <aside className="w-[250px] flex-shrink-0 hidden lg:block py-12 pr-8 pl-4 sticky top-0 h-screen overflow-y-auto custom-scrollbar">
      <div className="mb-4">
        <h3 className="font-semibold text-sm text-neutral-900 dark:text-neutral-100">Sur cette page</h3>
      </div>
      
      <nav className="flex flex-col space-y-3 text-sm">
        {headings.map((heading) => (
          <TocLink 
            key={heading.id} 
            href={`#${heading.id}`} 
            label={heading.label} 
            active={activeId === heading.id} 
          />
        ))}
      </nav>

      <div className="mt-8 pt-6 border-t border-sidebar-border">
        <button 
          onClick={() => {
            const mainArea = document.getElementById('main-scroll-area');
            if (mainArea) {
              mainArea.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          className="flex items-center gap-2 text-sm text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
        >
          <ArrowUp size={16} />
          <span>Retour en haut</span>
        </button>
      </div>
    </aside>
  );
}

function TocLink({ href, label, active = false }: { href: string; label: string; active?: boolean }) {
  return (
    <a 
      href={href}
      onClick={(e) => {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }}
      className={cn(
        "transition-colors hover:text-primary-600 dark:hover:text-primary-400 line-clamp-2",
        active 
          ? "text-primary-600 dark:text-primary-400 font-medium" 
          : "text-neutral-500 dark:text-neutral-400"
      )}
    >
      {label}
    </a>
  );
}
