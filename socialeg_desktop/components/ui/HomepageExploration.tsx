import React from 'react';
import Link from 'next/link';
import { BookOpen, Scale, Landmark } from 'lucide-react';
import PremiumToolsGrid from '@/components/ui/PremiumToolsGrid';

export default function HomepageExploration() {
  const codes = [
    { id: 1, title: 'Code du Travail', icon: BookOpen, count: '420 articles', href: '/codes/travail' },
    { id: 2, title: 'Convention Collective', icon: Scale, count: '135 articles', href: '/codes/convention' },
    { id: 3, title: 'Code de Sécurité Sociale', icon: Landmark, count: '312 articles', href: '/codes/securite-sociale' }
  ];



  return (
    <div className="w-full flex flex-col gap-16 mb-16">
      
      {/* PARTIE 1 : Codes & Textes Fondamentaux */}
      <section>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Ressources Incontournables</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {codes.map((item) => {
            const Icon = item.icon;
            return (
              <Link 
                key={item.id} 
                href={item.href}
                className="group flex flex-col justify-between bg-[#F9F9FA] dark:bg-neutral-900 border border-neutral-200/60 dark:border-neutral-800/60 rounded-[24px] h-[200px] p-6 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] dark:hover:shadow-[0_8px_30px_rgb(0,0,0,0.2)] transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary-100/50 dark:bg-primary-900/10 rounded-bl-[100px] -mr-10 -mt-10 transition-transform group-hover:scale-110"></div>
                
                <Icon className="w-10 h-10 text-primary-700 dark:text-primary-500 relative z-10" strokeWidth={1.5} />
                
                <div className="relative z-10 mt-auto">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white leading-tight mb-2 group-hover:text-primary-700 dark:group-hover:text-primary-400 transition-colors">
                    {item.title}
                  </h3>
                  <span className="inline-block bg-white dark:bg-neutral-800 text-xs font-semibold text-gray-600 dark:text-neutral-400 px-3 py-1 rounded-full shadow-sm border border-neutral-100 dark:border-neutral-700">
                    {item.count}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* PARTIE 2 : La Boîte à Outils (Premium) */}
      <PremiumToolsGrid />

    </div>
  );
}
