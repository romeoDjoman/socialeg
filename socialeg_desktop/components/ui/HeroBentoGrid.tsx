import React from 'react';
import Link from 'next/link';
import { Calculator } from 'lucide-react';

export default function HeroBentoGrid() {
  return (
    <div className="w-full mb-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:h-[400px]">
        
        {/* BLOC GAUCHE - MAJEUR (2 colonnes) */}
        <Link 
          href="/actualites/loi-finances" 
          className="group relative overflow-hidden rounded-[24px] md:col-span-2 flex flex-col justify-end min-h-[300px] md:min-h-0"
        >
          {/* Image de fond avec effet de zoom */}
          <img 
            src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=1200&auto=format&fit=crop" 
            alt="Loi de finances 2026" 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {/* Dégradé sombre pour la lisibilité */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
          
          {/* Contenu */}
          <div className="relative z-10 p-6 md:p-8 flex flex-col items-start">
            <span className="bg-primary-600 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-4">
              Loi de Finances 2026
            </span>
            <h2 className="text-white text-2xl md:text-3xl font-bold leading-tight mb-2">
              Ce qui change pour les entreprises dès janvier
            </h2>
            <p className="text-neutral-300 text-sm md:text-base font-light max-w-xl line-clamp-2">
              Découvrez toutes les nouvelles dispositions fiscales et sociales applicables. Un guide complet pour préparer votre entreprise aux réformes à venir.
            </p>
          </div>
        </Link>

        {/* COLONNE DROITE (1 colonne, divisée en 2) */}
        <div className="flex flex-col gap-5 h-full">
          
          {/* SOUS-BLOC HAUT - FLASH INFO */}
          <Link 
            href="/actualites/cnps" 
            className="flex-1 bg-white dark:bg-neutral-900 border border-neutral-200/60 dark:border-neutral-800/60 rounded-[24px] p-6 flex flex-col justify-center hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:hover:shadow-[0_8px_30px_rgb(0,0,0,0.2)] transition-shadow duration-300 min-h-[160px] md:min-h-0"
          >
            <span className="text-purple-600 dark:text-purple-400 text-[10px] font-bold uppercase tracking-wider mb-2 block">
              Prévoyance Sociale
            </span>
            <h3 className="text-neutral-900 dark:text-white text-lg font-bold leading-snug">
              Dématérialisation des déclarations CNPS : Le guide complet
            </h3>
          </Link>

          {/* SOUS-BLOC BAS - OUTIL PREMIUM */}
          <Link 
            href="/outils/simulateur" 
            className="flex-1 bg-gradient-to-br from-primary-700 to-primary-950 dark:from-primary-800 dark:to-black rounded-[24px] p-6 flex flex-col justify-center hover:-translate-y-1 transition-transform duration-300 shadow-sm min-h-[160px] md:min-h-0 group"
          >
            <div className="bg-white/10 w-10 h-10 rounded-full flex items-center justify-center mb-3 text-white backdrop-blur-sm group-hover:bg-white/20 transition-colors">
              <Calculator className="w-5 h-5" />
            </div>
            <h3 className="text-white text-lg font-bold mb-1">
              Simulateur d'indemnités
            </h3>
            <p className="text-white/80 text-sm font-light leading-snug">
              Calculez vos droits selon le nouveau code du travail.
            </p>
          </Link>

        </div>
      </div>
    </div>
  );
}
