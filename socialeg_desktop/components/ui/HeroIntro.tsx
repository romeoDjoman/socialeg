import React from 'react';
import Link from 'next/link';
import { Scale } from 'lucide-react';

export default function HeroIntro() {
  return (
    <div className="w-full flex flex-col md:flex-row items-center justify-between mb-12 gap-8 md:gap-12">
      <div className="flex-1">
        <span className="text-xs font-semibold text-gray-400 dark:text-neutral-500 uppercase tracking-widest mb-3 block">
          Introduction
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight leading-[1.1] mb-4">
          Toute la législation sociale ivoirienne. Toujours à jour.
        </h1>
        <p className="text-lg text-gray-500 dark:text-neutral-400 max-w-2xl">
          Sécurisez les décisions RH de votre entreprise. Explorez les codes, lois et actualités juridiques depuis une plateforme unifiée et accédez à nos simulateurs experts.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center gap-4 mt-8">
          <Link 
            href="/pricing"
            className="w-full sm:w-auto bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-full font-medium transition-all shadow-sm hover:shadow-lg flex items-center justify-center"
          >
            Commencer l'essai gratuit
          </Link>
          <Link 
            href="/demo"
            className="w-full sm:w-auto bg-white dark:bg-neutral-900 text-gray-700 dark:text-neutral-300 border border-gray-200 dark:border-neutral-700 px-6 py-3 rounded-full font-medium hover:bg-gray-50 dark:hover:bg-neutral-800 transition-colors flex items-center justify-center"
          >
            Voir la démo
          </Link>
        </div>
      </div>
      
      {/* DECORATION VISUELLE ABSTRAITE */}
      <div className="hidden md:flex relative w-48 h-48 items-center justify-center flex-shrink-0">
        <div className="absolute inset-0 bg-gradient-to-tr from-primary-100 to-transparent dark:from-primary-900/30 rounded-full blur-2xl opacity-70"></div>
        <div className="relative z-10 w-24 h-24 rounded-full border border-neutral-200 dark:border-neutral-700/50 bg-white/50 dark:bg-neutral-900/50 backdrop-blur-md flex items-center justify-center shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
          <Scale className="w-10 h-10 text-primary-600 dark:text-primary-400" strokeWidth={1.5} />
          
          {/* Decorative floating dots */}
          <div className="absolute -top-2 left-2 w-2 h-2 rounded-full bg-purple-500 shadow-sm animate-pulse"></div>
          <div className="absolute bottom-2 -right-2 w-3 h-3 rounded-full bg-emerald-500 shadow-sm"></div>
          <div className="absolute top-1/2 -left-3 w-1.5 h-1.5 rounded-full bg-secondary-500 shadow-sm"></div>
        </div>
      </div>
    </div>
  );
}
