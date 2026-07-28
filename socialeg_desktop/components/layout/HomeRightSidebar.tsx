import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Flame, Clock } from 'lucide-react';
import { News, LegalDocument } from '@/types';

export default function HomeRightSidebar({
  news = [],
  latestDocs = []
}: {
  news?: News[],
  latestDocs?: LegalDocument[]
}) {
  return (
    <aside className="w-[260px] flex-shrink-0 border-l border-neutral-200 dark:border-neutral-800 bg-background overflow-y-auto hidden xl:block">
      <div className="py-8 px-5 sticky top-0">
        
        {/* Actualités en featured */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-5">
            <Flame className="w-4 h-4 text-orange-500" />
            <h3 className="text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
              À la une
            </h3>
          </div>
          
          <div className="flex flex-col gap-5">
            {news.slice(0, 3).map((item) => (
              <Link key={item.id} href={`/actualites/${item.id}`} className="group flex flex-col gap-1.5">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-primary-600 dark:text-primary-400">
                  {item.category}
                </span>
                <h4 className="text-sm font-medium text-neutral-700 dark:text-neutral-300 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors leading-relaxed line-clamp-2">
                  {item.title}
                </h4>
              </Link>
            ))}
            
            {news.length === 0 && (
              <p className="text-xs text-neutral-500">Aucune actualité disponible.</p>
            )}
          </div>
        </div>

        {/* Dernières ressources ajoutées */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-5">
            <Clock className="w-4 h-4 text-blue-500" />
            <h3 className="text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
              Récemment ajoutés
            </h3>
          </div>
          
          <div className="flex flex-col gap-4">
            {latestDocs.slice(0, 3).map((doc) => (
              <Link key={doc.id} href={`/ressources/document/${doc.id}`} className="group p-4 rounded-xl bg-neutral-50 hover:bg-neutral-100 dark:bg-neutral-900/50 dark:hover:bg-neutral-800 transition-colors border border-transparent dark:border-neutral-800/50">
                <div className="flex justify-between items-start gap-3">
                  <h4 className="text-sm font-medium text-neutral-900 dark:text-white leading-relaxed line-clamp-2">
                    {doc.title}
                  </h4>
                  <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-primary-500 flex-shrink-0 mt-0.5" />
                </div>
                <p className="text-[10px] font-medium text-neutral-500 uppercase tracking-wider mt-2.5">{doc.domain?.name || 'Général'}</p>
              </Link>
            ))}

            {latestDocs.length === 0 && (
              <p className="text-xs text-neutral-500">Aucune ressource récente.</p>
            )}
          </div>
        </div>

      </div>
    </aside>
  );
}
