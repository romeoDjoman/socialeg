import React from 'react';
import Link from 'next/link';
import { Calculator, FileText, Briefcase, FileWarning, Handshake, Lock } from 'lucide-react';

export default function PremiumToolsGrid() {
  const tools = [
    { id: 2, title: 'Simulateur de congés', icon: Calculator, href: '/outils/conges' },
    { id: 3, title: 'Modèle CDI', icon: FileText, href: '/outils/modeles/cdi' },
    { id: 4, title: 'Rupture conventionnelle', icon: Handshake, href: '/outils/rupture' },
    { id: 5, title: 'Avertissement salarié', icon: FileWarning, href: '/outils/avertissement' },
    { id: 6, title: 'Générateur de CDD', icon: FileText, href: '/outils/modeles/cdd' },
    { id: 7, title: 'Attestation de travail', icon: FileText, href: '/outils/attestation' },
    { id: 8, title: 'Reçu pour solde', icon: FileText, href: '/outils/solde' }
  ];

  return (
    <section className="w-full">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Outils & Simulateurs</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* CARTE 1 : LE BESTSELLER */}
        <Link 
          href="/outils/indemnites"
          className="group relative bg-primary-600 dark:bg-primary-700 rounded-[24px] p-4 aspect-square flex flex-col items-center justify-center hover:scale-[1.02] transition-transform duration-300 shadow-sm"
        >
          {/* Badge top-left */}
          <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-sm text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">
            Le plus utilisé
          </div>
          
          {/* Lock icon top-right */}
          <div className="absolute top-4 right-4 text-white/70">
            <Lock className="w-4 h-4" strokeWidth={2.5} />
          </div>

          <Calculator className="w-8 h-8 text-white mb-3 mt-4" strokeWidth={1.5} />
          <h3 className="text-white font-bold text-base text-center leading-snug px-2">
            Calcul d'indemnités
          </h3>
        </Link>

        {/* CARTES 2 à 8 : STANDARD */}
        {tools.map((tool) => {
          const Icon = tool.icon;
          return (
            <Link 
              key={tool.id} 
              href={tool.href}
              className="group relative bg-white dark:bg-neutral-900 border border-gray-200/60 dark:border-neutral-800/60 rounded-[24px] p-4 aspect-square flex flex-col items-center justify-center hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] dark:hover:shadow-[0_8px_30px_rgb(0,0,0,0.2)] hover:border-primary-200 dark:hover:border-primary-800 transition-all duration-300"
            >
              {/* Lock icon top-right */}
              <div className="absolute top-4 right-4 text-amber-500">
                <Lock className="w-4 h-4" strokeWidth={2.5} />
              </div>

              <div className="w-12 h-12 rounded-full bg-neutral-50 dark:bg-neutral-800 flex items-center justify-center mb-3 text-primary-600 dark:text-primary-400 group-hover:bg-primary-50 dark:group-hover:bg-primary-900/30 transition-colors mt-2">
                <Icon className="w-6 h-6" strokeWidth={1.5} />
              </div>
              
              <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200 text-center leading-snug px-2">
                {tool.title}
              </h3>
            </Link>
          );
        })}

      </div>
    </section>
  );
}
