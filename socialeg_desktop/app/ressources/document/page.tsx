"use client";

import React from 'react';
import Link from 'next/link';
import { Search, ChevronRight, ChevronDown, FileText } from 'lucide-react';
import AppLayout from '@/components/layout/AppLayout';

export default function DocumentLayoutDemo() {
  // --- 1. Left Sidebar (Contextual Navigation) ---
  const DocNavigation = (
    <aside className="w-72 h-full flex flex-col border-r border-gray-200 bg-gray-50/30 overflow-y-auto shrink-0 hidden md:flex">
      <div className="p-4 sticky top-0 bg-gray-50/30 backdrop-blur-sm z-10 border-b border-gray-100">
        <div className="relative flex items-center w-full bg-white rounded-lg border border-gray-200 px-3 py-1.5 focus-within:ring-2 focus-within:ring-[#144B39]/20 transition-all">
          <Search className="w-4 h-4 text-gray-400 shrink-0" />
          <input 
            type="text" 
            placeholder="Filtrer..." 
            className="flex-1 bg-transparent border-none outline-none px-2 text-sm text-gray-800 placeholder:text-gray-400"
          />
        </div>
      </div>
      
      <nav className="p-4 flex flex-col gap-1">
        <div className="mb-2">
          <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-2 px-2">Code du Travail</h4>
          
          <Link href="#" className="flex items-center gap-2 text-sm text-gray-600 hover:bg-gray-100 rounded-md py-1.5 px-2 transition-colors">
            <FileText className="w-4 h-4 text-gray-400" />
            Introduction
          </Link>

          {/* Accordion Item Active */}
          <div className="mt-1">
            <button className="flex items-center justify-between w-full text-sm text-gray-900 font-medium hover:bg-gray-100 rounded-md py-1.5 px-2 transition-colors">
              <div className="flex items-center gap-2">
                <ChevronDown className="w-4 h-4 text-gray-500" />
                Livre 1 : Dispositions générales
              </div>
            </button>
            <div className="pl-6 flex flex-col gap-1 mt-1 border-l border-gray-100 ml-4">
              <Link href="#" className="text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-md py-1 px-2 transition-colors">
                Titre 1 : Définitions
              </Link>
              <Link href="#" className="text-sm text-black font-medium bg-gray-100 rounded-md py-1 px-2 transition-colors">
                Titre 2 : Application
              </Link>
              <Link href="#" className="text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-md py-1 px-2 transition-colors">
                Titre 3 : Exceptions
              </Link>
            </div>
          </div>

          {/* Accordion Item Inactive */}
          <div className="mt-1">
            <button className="flex items-center justify-between w-full text-sm text-gray-600 hover:bg-gray-100 rounded-md py-1.5 px-2 transition-colors">
              <div className="flex items-center gap-2">
                <ChevronRight className="w-4 h-4 text-gray-400" />
                Livre 2 : Le Contrat de Travail
              </div>
            </button>
          </div>
          
          <div className="mt-1">
            <button className="flex items-center justify-between w-full text-sm text-gray-600 hover:bg-gray-100 rounded-md py-1.5 px-2 transition-colors">
              <div className="flex items-center gap-2">
                <ChevronRight className="w-4 h-4 text-gray-400" />
                Livre 3 : Salaire et Accessoires
              </div>
            </button>
          </div>
        </div>
      </nav>
    </aside>
  );

  // --- 3. Right Sidebar (Table of Contents) ---
  const DocToc = (
    <aside className="w-64 h-full flex flex-col py-12 pr-8 pl-4 overflow-y-auto shrink-0 hidden xl:flex">
      <h4 className="text-sm font-semibold text-gray-900 mb-4">Sur cette page</h4>
      <nav className="flex flex-col space-y-2.5">
        <Link href="#champ-application" className="text-sm text-[#144B39] font-medium hover:text-[#144B39] transition-colors">
          Champ d'application
        </Link>
        <Link href="#exceptions" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">
          Exceptions au code
        </Link>
        <Link href="#dispositions" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">
          Dispositions transitoires
        </Link>
        
        <div className="mt-8 pt-4 border-t border-gray-100">
          <button 
            onClick={() => document.getElementById('main-scroll-area')?.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-sm text-gray-500 hover:text-gray-900 transition-colors"
          >
            ↑ Retour en haut
          </button>
        </div>
      </nav>
    </aside>
  );

  // --- 2. Main Content (Center) ---
  return (
    <AppLayout 
      bgClass="bg-white" // Fond global blanc pur (Flat Design)
      secondarySidebar={DocNavigation} 
      rightSidebar={DocToc}
      maxWidthClass="max-w-none" // Remove generic AppLayout max-width, we control it inside
    >
      <div className="w-full max-w-3xl mx-auto py-12 px-6 lg:px-8">
        
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-8">
          <Link href="/ressources" className="hover:text-gray-900 transition-colors">Ressources</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href="/ressources/code-du-travail" className="hover:text-gray-900 transition-colors">Code du Travail</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-gray-900 font-medium">Titre 2</span>
        </div>

        {/* Article Title */}
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 mb-6">
          Dispositions Générales
        </h1>
        
        {/* Content Body */}
        <div className="prose prose-gray max-w-none text-gray-700 leading-relaxed">
          <p className="text-lg text-gray-600 mb-8">
            Le présent code régit les relations de travail entre employeurs et travailleurs en République de Côte d'Ivoire. Les dispositions qui suivent définissent le cadre légal de base pour tous les secteurs d'activité.
          </p>

          <h2 id="champ-application" className="text-2xl font-semibold text-gray-900 mt-10 mb-4 pb-2 border-b border-gray-100">
            Champ d'application
          </h2>
          <p className="mb-4">
            Est considéré comme travailleur, au sens du présent code, toute personne qui s'est engagée à mettre son activité professionnelle moyennant rémunération, sous la direction et l'autorité d'une autre personne, physique ou morale, publique ou privée, appelée employeur.
          </p>
          <p className="mb-4">
            Pour la détermination de la qualité de travailleur, il ne sera tenu compte ni du statut juridique de l'employeur ni de celui de l'employé.
          </p>

          {/* Angular-style Callout */}
          <div className="border-l-4 border-[#144B39] bg-[#144B39]/5 p-4 my-8 rounded-r-md">
            <h4 className="text-[#144B39] font-bold text-sm uppercase tracking-wider mb-1">Point d'attention RH</h4>
            <p className="text-sm text-[#144B39] opacity-90 m-0">
              Les fonctionnaires et agents de l'État ne sont pas soumis au Code du Travail, ils relèvent du Statut Général de la Fonction Publique, sauf disposition contraire expresse.
            </p>
          </div>

          <h2 id="exceptions" className="text-2xl font-semibold text-gray-900 mt-10 mb-4 pb-2 border-b border-gray-100">
            Exceptions au code
          </h2>
          <p className="mb-4">
            Outre les agents de la Fonction publique, sont également exclus de l'application du présent Code :
          </p>
          <ul className="list-disc pl-5 mb-6 space-y-2">
            <li>Les magistrats</li>
            <li>Les membres des forces armées et corps assimilés</li>
            <li>Les personnes nommées à des emplois permanents dans les cadres d'une administration publique</li>
          </ul>

          <p className="mb-4">
            Cependant, les travailleurs temporaires, journaliers ou occasionnels employés par l'État et les collectivités territoriales restent soumis au Code du travail.
          </p>
        </div>

      </div>
    </AppLayout>
  );
}
