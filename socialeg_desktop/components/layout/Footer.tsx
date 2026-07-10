import React from 'react';
import Link from 'next/link';
import { Scale } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full border-t border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 py-12 mt-16">
      
      {/* GRID : 4 Colonnes */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
        
        {/* Colonne 1 : Marque (Large) */}
        <div className="md:col-span-5 flex flex-col items-start">
          <Link href="/" className="flex items-center gap-2 mb-4">
            <div className="bg-primary-600 p-1.5 rounded-lg flex items-center justify-center">
              <Scale className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900 dark:text-white tracking-tight">Socialeg</span>
          </Link>
          <p className="text-sm text-gray-500 dark:text-neutral-400 max-w-xs leading-relaxed">
            La LegalTech de référence en Côte d'Ivoire.
          </p>
        </div>

        {/* Colonne 2 : Plateforme */}
        <div className="md:col-span-2 flex flex-col gap-4">
          <h4 className="text-xs font-semibold text-gray-900 dark:text-white uppercase tracking-wider">Plateforme</h4>
          <Link href="/actualites" className="text-sm text-gray-500 dark:text-neutral-400 hover:text-primary-700 dark:hover:text-primary-400 transition-colors">Actualités</Link>
          <Link href="/outils" className="text-sm text-gray-500 dark:text-neutral-400 hover:text-primary-700 dark:hover:text-primary-400 transition-colors">Outils</Link>
          <Link href="/tarifs" className="text-sm text-gray-500 dark:text-neutral-400 hover:text-primary-700 dark:hover:text-primary-400 transition-colors">Tarifs</Link>
        </div>

        {/* Colonne 3 : Domaines */}
        <div className="md:col-span-3 flex flex-col gap-4">
          <h4 className="text-xs font-semibold text-gray-900 dark:text-white uppercase tracking-wider">Domaines</h4>
          <Link href="/codes/travail" className="text-sm text-gray-500 dark:text-neutral-400 hover:text-primary-700 dark:hover:text-primary-400 transition-colors">Droit du travail</Link>
          <Link href="/codes/securite-sociale" className="text-sm text-gray-500 dark:text-neutral-400 hover:text-primary-700 dark:hover:text-primary-400 transition-colors">Prévoyance sociale</Link>
          <Link href="/jurisprudence" className="text-sm text-gray-500 dark:text-neutral-400 hover:text-primary-700 dark:hover:text-primary-400 transition-colors">Jurisprudence</Link>
        </div>

        {/* Colonne 4 : Légal */}
        <div className="md:col-span-2 flex flex-col gap-4">
          <h4 className="text-xs font-semibold text-gray-900 dark:text-white uppercase tracking-wider">Légal</h4>
          <Link href="/cgu" className="text-sm text-gray-500 dark:text-neutral-400 hover:text-primary-700 dark:hover:text-primary-400 transition-colors">CGU/CGV</Link>
          <Link href="/mentions-legales" className="text-sm text-gray-500 dark:text-neutral-400 hover:text-primary-700 dark:hover:text-primary-400 transition-colors">Mentions légales</Link>
          <Link href="/confidentialite" className="text-sm text-gray-500 dark:text-neutral-400 hover:text-primary-700 dark:hover:text-primary-400 transition-colors">Confidentialité</Link>
        </div>
      </div>

      {/* BOTTOM BAR : Disclaimer légal */}
      <div className="border-t border-gray-100 dark:border-neutral-800/60 mt-12 pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <span className="text-sm text-gray-500 dark:text-neutral-400 flex-shrink-0">
          © 2024 Socialeg. Tous droits réservés.
        </span>
        <span className="text-xs text-gray-400 dark:text-neutral-500 text-left md:text-right max-w-xl leading-relaxed">
          Socialeg est une plateforme d'information juridique et ne remplace en aucun cas les conseils d'un avocat inscrit au barreau.
        </span>
      </div>

    </footer>
  );
}
