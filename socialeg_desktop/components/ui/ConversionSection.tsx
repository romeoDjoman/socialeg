import React from 'react';
import Link from 'next/link';
import { CheckCircle2, Hexagon, Circle, Triangle, Square, Diamond } from 'lucide-react';

export default function ConversionSection() {
  const features = [
    "Accès illimité aux 500+ textes",
    "Simulateurs RH exclusifs",
    "Modèles de contrats téléchargeables",
    "Veille juridique par email",
    "Jurisprudence ivoirienne complète",
    "Support et assistance par chat"
  ];

  return (
    <section className="w-full mb-16 pt-8">
      
      {/* PARTIE 1 : SOCIAL PROOF (Réassurance) */}
      <div className="flex flex-col items-center justify-center mb-16">
        <h3 className="text-sm text-gray-400 dark:text-neutral-500 uppercase tracking-widest font-semibold mb-8">
          Ils font confiance à Socialeg
        </h3>
        <div className="flex flex-wrap items-center justify-center gap-12 md:gap-20">
          {/* Logo Placeholders using generic shapes */}
          <Hexagon className="w-10 h-10 text-gray-300 dark:text-neutral-700 hover:text-gray-500 dark:hover:text-neutral-500 transition-colors duration-300" strokeWidth={1.5} />
          <Circle className="w-10 h-10 text-gray-300 dark:text-neutral-700 hover:text-gray-500 dark:hover:text-neutral-500 transition-colors duration-300" strokeWidth={1.5} />
          <Triangle className="w-10 h-10 text-gray-300 dark:text-neutral-700 hover:text-gray-500 dark:hover:text-neutral-500 transition-colors duration-300" strokeWidth={1.5} />
          <Square className="w-10 h-10 text-gray-300 dark:text-neutral-700 hover:text-gray-500 dark:hover:text-neutral-500 transition-colors duration-300" strokeWidth={1.5} />
          <Diamond className="w-10 h-10 text-gray-300 dark:text-neutral-700 hover:text-gray-500 dark:hover:text-neutral-500 transition-colors duration-300" strokeWidth={1.5} />
        </div>
      </div>

      {/* PARTIE 2 : POURQUOI PASSER PRO ? (Paywall psychologique) */}
      <div className="w-full bg-[#F9F9FA] dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-[32px] p-8 md:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Colonne Gauche : Texte */}
          <div className="flex flex-col items-start">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4 tracking-tight">
              Allez plus loin avec Socialeg <span className="text-primary-600 dark:text-primary-400">PRO</span>
            </h3>
            <p className="text-lg text-gray-500 dark:text-neutral-400 mb-8 max-w-lg">
              Débloquez l'intégralité de la base de données juridique et automatisez vos processus RH avec nos outils avancés.
            </p>
            <Link 
              href="/tarifs"
              className="bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-6 py-3.5 rounded-xl font-medium hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors shadow-sm inline-flex items-center"
            >
              Voir les offres et tarifs
            </Link>
          </div>

          {/* Colonne Droite : Features */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-4">
            {features.map((feature, index) => (
              <div key={index} className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-primary-600 dark:text-primary-400 flex-shrink-0" strokeWidth={2} />
                <span className="text-sm font-medium text-gray-800 dark:text-neutral-300 pt-0.5">
                  {feature}
                </span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
