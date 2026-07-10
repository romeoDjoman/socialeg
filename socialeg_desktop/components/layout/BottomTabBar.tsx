"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, BookOpen, Newspaper, Hammer, Search } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function BottomTabBar() {
  const pathname = usePathname();

  const tabs = [
    { icon: Home, label: 'Accueil', href: '/' },
    { icon: BookOpen, label: 'Codes', href: '/ressources' },
    { icon: Search, label: 'Recherche', href: '/recherche' },
    { icon: Newspaper, label: 'Actus', href: '/actualites' },
    { icon: Hammer, label: 'Outils', href: '/outils' },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-white dark:bg-neutral-950 border-t border-gray-200 dark:border-neutral-800 z-50 flex items-center justify-around px-2 pb-safe">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = tab.href === '/' ? pathname === '/' : pathname.startsWith(tab.href);
        
        return (
          <Link 
            key={tab.href}
            href={tab.href}
            className={cn(
              "flex flex-col items-center justify-center w-16 h-full gap-1 transition-colors",
              isActive ? "text-primary-600 dark:text-primary-400" : "text-gray-400 hover:text-gray-600 dark:text-neutral-500 dark:hover:text-neutral-300"
            )}
          >
            <div className={cn(
              "flex items-center justify-center rounded-full w-8 h-8 transition-all duration-200",
              isActive ? "bg-primary-50 dark:bg-primary-900/20" : "bg-transparent"
            )}>
              <Icon className="w-5 h-5" strokeWidth={isActive ? 2.5 : 2} />
            </div>
            <span className={cn(
              "text-[10px] font-medium",
              isActive ? "font-bold" : ""
            )}>
              {tab.label}
            </span>
          </Link>
        );
      })}
    </div>
  );
}
