import React from 'react';
import Link from 'next/link';
import { Home, FileText, Newspaper, Settings, FolderClosed, File, ChevronRight, ChevronDown } from 'lucide-react';

export default function WorkspaceLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="h-screen w-full overflow-hidden flex bg-white dark:bg-[#0E0E0E] text-gray-900 dark:text-neutral-200 font-sans">
      
      {/* ZONE 1 : Extrême Gauche (Global Nav) */}
      <nav className="w-20 flex-shrink-0 flex flex-col items-center py-4 border-r border-gray-200 dark:border-white/10 bg-gray-50/50 dark:bg-neutral-900/50 z-20">
        
        {/* Navigation Icons */}
        <div className="flex flex-col gap-6 flex-1 w-full items-center mt-2">
          <Link href="/workspace" className="p-2 text-gray-400 dark:text-neutral-500 hover:text-[var(--accent-color)] dark:hover:text-[var(--accent-color)] transition-colors">
            <Home strokeWidth={1.5} size={28} />
          </Link>
          <Link href="#" className="p-2 text-gray-400 dark:text-neutral-500 hover:text-[var(--accent-color)] dark:hover:text-[var(--accent-color)] transition-colors">
            <FileText strokeWidth={1.5} size={28} />
          </Link>
          <Link href="#" className="p-2 text-gray-400 dark:text-neutral-500 hover:text-[var(--accent-color)] dark:hover:text-[var(--accent-color)] transition-colors">
            <Newspaper strokeWidth={1.5} size={28} />
          </Link>
        </div>

        {/* Bottom Icons */}
        <div className="flex flex-col gap-4 w-full items-center mb-2">
          <Link href="#" className="p-2 text-gray-400 dark:text-neutral-500 hover:text-[var(--accent-color)] dark:hover:text-[var(--accent-color)] transition-colors">
            <Settings strokeWidth={1.5} size={28} />
          </Link>
        </div>
      </nav>

      {/* ZONE 2 : Gauche (Menu Contextuel / Explorateur) */}
      <aside className="w-72 flex-shrink-0 border-r border-gray-200 dark:border-white/10 bg-[#F9FAFB] dark:bg-[#121212] flex flex-col z-10">
        <div className="p-4">
          <h2 className="text-xs font-bold text-gray-500 dark:text-neutral-400 tracking-wider">EXPLORATEUR</h2>
        </div>
        
        <div className="flex-1 overflow-y-auto overflow-x-hidden flex flex-col pb-4">
          
          {/* Faux dossier ouvert */}
          <div className="flex items-center gap-1.5 px-4 py-1.5 text-sm text-gray-700 dark:text-neutral-300 hover:bg-gray-200 dark:hover:bg-neutral-800 cursor-pointer">
            <ChevronDown size={14} className="text-gray-400" />
            <FolderClosed size={16} className="text-gray-500" />
            <span>Code du travail</span>
          </div>
          
          <div className="flex items-center gap-2 px-4 py-1.5 pl-10 text-sm text-gray-700 dark:text-neutral-400 hover:bg-gray-200 dark:hover:bg-neutral-800 cursor-pointer">
            <File size={14} className="text-gray-400" />
            <span className="truncate">Livre I - Dispositions générales</span>
          </div>
          
          <div className="flex items-center gap-2 px-4 py-1.5 pl-10 text-sm text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-neutral-800 cursor-pointer bg-gray-200/50 dark:bg-neutral-800/50 border-l-[3px] border-[var(--accent-color)]">
            <File size={14} className="text-[var(--accent-color)]" />
            <span className="truncate">Livre II - Le contrat de travail</span>
          </div>

          <div className="flex items-center gap-2 px-4 py-1.5 pl-10 text-sm text-gray-700 dark:text-neutral-400 hover:bg-gray-200 dark:hover:bg-neutral-800 cursor-pointer">
            <File size={14} className="text-gray-400" />
            <span className="truncate">Livre III - Conditions de travail</span>
          </div>

          {/* Faux dossier fermé */}
          <div className="flex items-center gap-1.5 px-4 py-1.5 mt-3 text-sm text-gray-700 dark:text-neutral-300 hover:bg-gray-200 dark:hover:bg-neutral-800 cursor-pointer">
            <ChevronRight size={14} className="text-gray-400" />
            <FolderClosed size={16} className="text-gray-500" />
            <span>Prévoyance sociale</span>
          </div>
          
          <div className="flex items-center gap-1.5 px-4 py-1.5 text-sm text-gray-700 dark:text-neutral-300 hover:bg-gray-200 dark:hover:bg-neutral-800 cursor-pointer">
            <ChevronRight size={14} className="text-gray-400" />
            <FolderClosed size={16} className="text-gray-500" />
            <span>Jurisprudence</span>
          </div>
        </div>
      </aside>

      {/* ZONE 3 : Centre (Zone de lecture) */}
      <main className="flex-1 bg-white dark:bg-[#0E0E0E] flex flex-col relative overflow-hidden">
        {children}
      </main>

      {/* ZONE 4 : Droite (Sommaire) */}
      <aside className="w-80 flex-shrink-0 border-l border-gray-200 dark:border-white/10 bg-[#F9FAFB] dark:bg-[#121212] flex flex-col z-10">
        <div className="p-4">
          <h2 className="text-xs font-bold text-gray-500 dark:text-neutral-400 tracking-wider">SOMMAIRE</h2>
        </div>
        
        <div className="flex-1 overflow-y-auto px-4 pb-4">
          {/* Sommaire factice */}
          <div className="border-l border-gray-200 dark:border-neutral-800 ml-2 pl-4 py-2 flex flex-col gap-3">
            <div className="text-sm text-gray-800 dark:text-neutral-200 font-medium hover:text-[var(--accent-color)] cursor-pointer">
              Titre I - De la formation du contrat
            </div>
            
            <div className="flex flex-col gap-2 pl-4 border-l border-gray-200 dark:border-neutral-800 ml-1">
              <div className="text-sm text-gray-600 dark:text-neutral-400 hover:text-[var(--accent-color)] cursor-pointer">
                Chapitre 1 : Nature du contrat
              </div>
              <div className="text-sm text-[var(--accent-color)] font-medium cursor-pointer relative">
                <div className="absolute -left-[21px] top-2 w-1.5 h-1.5 rounded-full bg-[var(--accent-color)]"></div>
                Chapitre 2 : Période d'essai
              </div>
              <div className="text-sm text-gray-600 dark:text-neutral-400 hover:text-[var(--accent-color)] cursor-pointer">
                Chapitre 3 : Apprentissage
              </div>
            </div>

            <div className="text-sm text-gray-800 dark:text-neutral-200 font-medium hover:text-[var(--accent-color)] cursor-pointer mt-2">
              Titre II - De l'exécution du contrat
            </div>
            
            <div className="text-sm text-gray-800 dark:text-neutral-200 font-medium hover:text-[var(--accent-color)] cursor-pointer mt-1">
              Titre III - De la suspension du contrat
            </div>
          </div>
        </div>
      </aside>

    </div>
  );
}
