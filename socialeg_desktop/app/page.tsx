import React from 'react';
import Link from 'next/link';
import { Apple, Monitor } from 'lucide-react';

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-[var(--bg-app)] text-[var(--foreground)] flex flex-col items-center justify-center p-6 sm:p-12">
      
      {/* En-tête */}
      <div className="max-w-3xl flex flex-col items-center text-center mb-16 mt-8">
        <span className="inline-block py-1.5 px-4 mb-6 bg-[var(--accent-color)]/10 text-[var(--accent-color)] text-sm font-bold tracking-wider rounded-full uppercase border border-[var(--accent-color)]/20">
          LA 1ÈRE LEGALTECH IVOIRIENNE
        </span>
        
        <h1 className="text-4xl sm:text-6xl font-bold mb-6 tracking-tight">
          Sécurisez vos décisions RH.
        </h1>
        
        <p className="text-lg sm:text-xl opacity-80 mb-10 leading-relaxed max-w-2xl">
          Socialeg est l'infrastructure LegalTech ivoirienne de référence. Démocratisez, digitalisez et automatisez votre accès à la législation et à la jurisprudence.
        </p>
        
        <Link 
          href="/workspace" 
          className="inline-flex items-center justify-center bg-[var(--accent-color)] text-white font-semibold py-4 px-10 rounded-full hover:opacity-90 transition-opacity shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
        >
          Ouvrir l'Espace de Travail
        </Link>
      </div>

      {/* Grille Bento pour promouvoir la version Desktop */}
      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-6 pb-12">
        
        {/* Carte macOS */}
        <div className="bg-[var(--bg-card)] rounded-3xl p-8 shadow-md border border-gray-200/60 dark:border-gray-800 flex flex-col items-center text-center transition-transform hover:-translate-y-1">
          <div className="w-16 h-16 bg-gray-50 dark:bg-gray-800/50 rounded-2xl flex items-center justify-center mb-6">
            <Apple className="w-8 h-8 text-[var(--foreground)]" />
          </div>
          <h2 className="text-2xl font-semibold mb-2">Version macOS</h2>
          <p className="opacity-60 mb-8">Bientôt disponible pour Apple Silicon et Intel</p>
          <button disabled className="w-full py-3 px-6 bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-500 rounded-xl font-medium cursor-not-allowed">
            Prochainement
          </button>
        </div>

        {/* Carte Windows */}
        <div className="bg-[var(--bg-card)] rounded-3xl p-8 shadow-md border border-gray-200/60 dark:border-gray-800 flex flex-col items-center text-center transition-transform hover:-translate-y-1">
          <div className="w-16 h-16 bg-gray-50 dark:bg-gray-800/50 rounded-2xl flex items-center justify-center mb-6">
            <Monitor className="w-8 h-8 text-[var(--foreground)]" />
          </div>
          <h2 className="text-2xl font-semibold mb-2">Version Windows</h2>
          <p className="opacity-60 mb-8">Bientôt disponible pour Windows 10 et 11</p>
          <button disabled className="w-full py-3 px-6 bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-500 rounded-xl font-medium cursor-not-allowed">
            Prochainement
          </button>
        </div>

      </div>
    </main>
  );
}
