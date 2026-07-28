import React from 'react';
import Link from 'next/link';
import { BookOpen, Newspaper, LineChart, Wrench, ArrowRight, User, LogIn, UserPlus, Crown } from 'lucide-react';

export default function HomeSidebar() {
  // TODO: Replace with actual auth hook later (e.g. useSession from NextAuth)
  const isLoggedIn = false;

  return (
    <aside className="w-[250px] flex-shrink-0 border-r border-neutral-200 dark:border-neutral-800 bg-sidebar overflow-y-auto hidden md:block">
      <div className="py-6 px-4">
        


        {/* Section 2: Modules */}
        <div className="mb-8">
          <h3 className="text-xs font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider mb-4 px-2">
            Modules
          </h3>
          <div className="flex flex-col gap-1 px-1">
            
            <Link href="/ressources" className="group flex flex-col p-2.5 bg-transparent hover:bg-neutral-100 dark:hover:bg-neutral-800/50 rounded-lg transition-colors">
              <div className="flex items-center gap-2 mb-1">
                <BookOpen className="w-4 h-4 text-primary-500" />
                <h4 className="text-sm font-medium text-neutral-900 dark:text-white">Ressources</h4>
              </div>
              <p className="text-xs text-neutral-500 line-clamp-1">Bibliothèque légale et codes.</p>
            </Link>
            
            <Link href="/actualites" className="group flex flex-col p-2.5 bg-transparent hover:bg-neutral-100 dark:hover:bg-neutral-800/50 rounded-lg transition-colors">
              <div className="flex items-center gap-2 mb-1">
                <Newspaper className="w-4 h-4 text-primary-500" />
                <h4 className="text-sm font-medium text-neutral-900 dark:text-white">Actualités</h4>
              </div>
              <p className="text-xs text-neutral-500 line-clamp-1">Réformes et informations.</p>
            </Link>

            <Link href="/analyses" className="group flex flex-col p-2.5 bg-transparent hover:bg-neutral-100 dark:hover:bg-neutral-800/50 rounded-lg transition-colors">
              <div className="flex items-center gap-2 mb-1">
                <LineChart className="w-4 h-4 text-primary-500" />
                <h4 className="text-sm font-medium text-neutral-900 dark:text-white">Analyses</h4>
              </div>
              <p className="text-xs text-neutral-500 line-clamp-1">Décryptages d'experts.</p>
            </Link>

            <Link href="/guide-pratique" className="group flex flex-col p-2.5 bg-transparent hover:bg-neutral-100 dark:hover:bg-neutral-800/50 rounded-lg transition-colors">
              <div className="flex items-center gap-2 mb-1">
                <Wrench className="w-4 h-4 text-primary-500" />
                <h4 className="text-sm font-medium text-neutral-900 dark:text-white">Guide Pratique</h4>
              </div>
              <p className="text-xs text-neutral-500 line-clamp-1">Calculateurs et modèles.</p>
            </Link>

          </div>
        </div>

      </div>
    </aside>
  );
}
