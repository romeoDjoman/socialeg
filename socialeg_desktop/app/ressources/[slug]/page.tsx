"use client";

import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import AppLayout from '@/components/layout/AppLayout';

export default function DocumentReadingPage({ params }: { params: { slug: string } }) {
  // --- 1. Colonne de Gauche : Navigation Arborescente ---
  const DocNavigation = (
    <aside className="w-72 h-full flex flex-col border-r border-gray-200 bg-[#F9FAFB] overflow-y-auto shrink-0 hidden md:flex">
      <div className="p-6 border-b border-gray-200 sticky top-0 bg-[#F9FAFB] z-10">
        <h3 className="font-bold text-gray-900">Code du Travail</h3>
      </div>
      
      <nav className="p-4 flex flex-col gap-1">
        <Link href="#" className="text-sm text-gray-700 hover:bg-gray-100 rounded px-3 py-2 transition-colors">
          Introduction
        </Link>
        
        {/* Élément Actif avec enfants */}
        <div className="mt-2">
          <Link href="#" className="text-sm font-medium text-[#144B39] bg-[#144B39]/10 rounded px-3 py-2 flex items-center transition-colors">
            Livre I : Dispositions générales
          </Link>
          <div className="flex flex-col gap-1 mt-1 ml-4 border-l border-gray-200 pl-2">
            <Link href="#" className="text-sm font-medium text-[#144B39] hover:bg-gray-100 rounded py-1.5 px-3 transition-colors">
              Titre I : Champ d'application
            </Link>
            <Link href="#" className="text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded py-1.5 px-3 transition-colors">
              Titre II : Définitions
            </Link>
          </div>
        </div>

        <div className="mt-2">
          <Link href="#" className="text-sm text-gray-700 hover:bg-gray-100 rounded px-3 py-2 flex items-center transition-colors">
            Livre II : Le Contrat de Travail
          </Link>
        </div>
        
        <div className="mt-2">
          <Link href="#" className="text-sm text-gray-700 hover:bg-gray-100 rounded px-3 py-2 flex items-center transition-colors">
            Livre III : Salaire et Accessoires
          </Link>
        </div>
      </nav>
    </aside>
  );

  // --- 3. Colonne de Droite : Sommaire "Sur cette page" ---
  const DocToc = (
    <aside className="w-64 h-full flex flex-col border-l border-gray-200 py-12 px-6 overflow-y-auto shrink-0 hidden xl:flex">
      <h4 className="text-sm font-bold text-gray-900 mb-6">Sur cette page</h4>
      <nav className="flex flex-col space-y-3">
        <Link href="#champ-application" className="text-sm font-medium text-[#144B39] transition-colors">
          Champ d'application
        </Link>
        <Link href="#exceptions" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">
          Exceptions
        </Link>
        <Link href="#dispositions-speciales" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">
          Dispositions spéciales
        </Link>
      </nav>
    </aside>
  );

  return (
    <AppLayout 
      bgClass="bg-white" // Flat design pur : Fond blanc
      secondarySidebar={DocNavigation} 
      rightSidebar={DocToc}
      maxWidthClass="max-w-none" // On retire la contrainte générique pour la gérer en interne
    >
      {/* --- 2. Colonne Centrale : La Lecture --- */}
      <main className="w-full max-w-3xl mx-auto py-12 px-8 lg:px-12">
        
        {/* Breadcrumb (Fil d'Ariane) */}
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <Link href="/ressources" className="hover:text-gray-900 transition-colors">Bibliothèque</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href="#" className="hover:text-gray-900 transition-colors">Code du Travail</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-gray-900">Livre I</span>
        </nav>

        {/* Grand Titre H1 */}
        <h1 className="text-4xl font-extrabold text-gray-900 mb-10 tracking-tight">
          Livre I : Dispositions générales
        </h1>

        {/* Contenu (Balises sémantiques) */}
        <div className="text-lg text-gray-700 leading-relaxed space-y-6">
          <p>
            Le présent code régit les relations de travail entre employeurs et travailleurs en République de Côte d'Ivoire. Les dispositions qui suivent définissent le cadre légal de base pour tous les secteurs d'activité.
          </p>

          <h2 id="champ-application" className="text-2xl font-bold text-gray-900 mt-12 mb-6">
            Champ d'application
          </h2>
          <p>
            Est considéré comme travailleur, au sens du présent code, toute personne qui s'est engagée à mettre son activité professionnelle moyennant rémunération, sous la direction et l'autorité d'une autre personne, physique ou morale, publique ou privée, appelée employeur.
          </p>
          
          {/* Composant d'alerte (Callout) */}
          <div className="border-l-4 border-[#144B39] bg-[#144B39]/5 p-5 my-8 rounded-r-lg">
            <p className="text-base text-[#144B39] m-0">
              <strong className="font-bold">Attention :</strong> Cette disposition a été modifiée par la loi de 2026 concernant l'intégration des travailleurs indépendants des plateformes numériques (loi dite de "protection sociale universelle").
            </p>
          </div>

          <h2 id="exceptions" className="text-2xl font-bold text-gray-900 mt-12 mb-6">
            Exceptions
          </h2>
          <p>
            Outre les agents de la Fonction publique, sont également exclus de l'application du présent Code : les magistrats, les membres des forces armées et les corps assimilés.
          </p>
          <p>
            Cependant, les travailleurs temporaires, journaliers ou occasionnels employés par l'État et les collectivités territoriales restent soumis aux dispositions protectrices du Code du travail.
          </p>
        </div>

      </main>
    </AppLayout>
  );
}
