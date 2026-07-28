"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Search, FileText, ChevronRight, Scale, Briefcase, Calculator, Building, Users, Gavel, Folder } from 'lucide-react';
import AppLayout from '@/components/layout/AppLayout';
import { Domain, LegalDocument } from '@/types';

export default function RessourcesClient({ domains, documents }: { domains: Domain[], documents: LegalDocument[] }) {
  const [selectedDomain, setSelectedDomain] = useState<Domain | null>(null);

  // Filtrer les documents si un domaine est sélectionné
  const domainDocs = selectedDomain 
    ? documents.filter(d => d.domain?.id === selectedDomain.id)
    : [];

  // Grouper les documents par type (Code, Loi, Décret, Arrêté, etc.)
  const groupedDocs = domainDocs.reduce((acc, doc) => {
    const type = doc.type ? doc.type.toUpperCase() : 'AUTRE';
    if (!acc[type]) acc[type] = [];
    acc[type].push(doc);
    return acc;
  }, {} as Record<string, LegalDocument[]>);

  // Icônes dynamiques par défaut
  const getIconForDomain = (name: string) => {
    const n = name.toLowerCase();
    if (n.includes('travail')) return Briefcase;
    if (n.includes('fiscal') || n.includes('impôt')) return Calculator;
    if (n.includes('société') || n.includes('ohada')) return Building;
    if (n.includes('social') || n.includes('cnps')) return Users;
    if (n.includes('pénal')) return Gavel;
    return Scale; // Par défaut
  };

  // --- Barre latérale secondaire ---
  const DomainsSidebar = (
    <aside className="w-64 h-full flex flex-col border-r border-gray-200 bg-[#F9FAFB] overflow-y-auto shrink-0 hidden md:flex">
      <div className="p-6">
        <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-6 cursor-pointer hover:text-[#144B39] transition-colors" onClick={() => setSelectedDomain(null)}>
          Domaines d'expertise
        </h3>
        <nav className="flex flex-col gap-2">
          {/* Bouton pour réinitialiser la sélection */}
          <button
            onClick={() => setSelectedDomain(null)}
            className={`flex items-center gap-3 text-sm rounded-lg px-3 py-2 transition-colors group text-left ${
              selectedDomain === null 
                ? 'bg-[#144B39]/10 text-[#144B39] font-medium' 
                : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
            }`}
          >
            <Folder className={`w-4 h-4 ${selectedDomain === null ? 'text-[#144B39]' : 'text-gray-400 group-hover:text-[#144B39]'} transition-colors`} />
            <span>Tous les domaines</span>
          </button>

          {domains.map((domain) => {
            const Icon = getIconForDomain(domain.name);
            const isSelected = selectedDomain?.id === domain.id;
            return (
              <button 
                key={domain.id} 
                onClick={() => setSelectedDomain(domain)}
                className={`flex items-center gap-3 text-sm rounded-lg px-3 py-2 transition-colors group text-left ${
                  isSelected 
                    ? 'bg-[#144B39]/10 text-[#144B39] font-medium' 
                    : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                }`}
              >
                <Icon className={`w-4 h-4 ${isSelected ? 'text-[#144B39]' : 'text-gray-400 group-hover:text-[#144B39]'} transition-colors`} />
                <span className="truncate">{domain.name}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </aside>
  );

  return (
    <AppLayout 
      bgClass="bg-white" 
      secondarySidebar={DomainsSidebar}
      rightSidebar={null}
      maxWidthClass="max-w-none"
    >
      <div className="w-full max-w-5xl mx-auto py-12 px-6">
        
        {/* En-tête & Recherche */}
        <div className="mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
            {selectedDomain ? selectedDomain.name : 'Bibliothèque Légale & Codes'}
          </h1>
          <p className="text-lg text-gray-600 mt-2 max-w-2xl">
            {selectedDomain 
              ? `Explorez l'ensemble des textes relatifs à ce domaine d'expertise.`
              : `Explorez l'ensemble des textes législatifs classés par grands domaines.`}
          </p>
          
          <div className="mt-8 relative flex items-center w-full max-w-3xl bg-white h-14 rounded-xl border border-gray-200 px-4 focus-within:border-gray-300 focus-within:ring-4 focus-within:ring-gray-50 transition-all">
            <Search className="w-5 h-5 text-gray-400 shrink-0" />
            <input 
              type="text" 
              placeholder="Rechercher dans toute la jurisprudence... (⌘ K)" 
              className="flex-1 bg-transparent border-none outline-none px-4 text-gray-800 placeholder:text-gray-400 text-base"
            />
          </div>
        </div>

        {/* Si aucun domaine n'est sélectionné, on affiche l'accueil de la bibliothèque */}
        {selectedDomain === null ? (
          <>
            <div className="mt-12">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Grands Domaines d'Expertises</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {domains.map((domain) => {
                  const Icon = getIconForDomain(domain.name);
                  return (
                    <button 
                      onClick={() => setSelectedDomain(domain)}
                      key={domain.id}
                      className="group block bg-white rounded-xl border border-gray-200 p-6 transition-colors hover:bg-gray-50 hover:border-gray-300 text-left w-full"
                    >
                      <Icon className="w-6 h-6 text-[#144B39] mb-4" />
                      <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-[#144B39] transition-colors">{domain.name}</h3>
                      <p className="text-sm text-gray-500 leading-relaxed line-clamp-2">
                        {domain.description || `Consultez tous les textes et codes relatifs au domaine : ${domain.name}`}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-12 mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Derniers textes mis à jour</h2>
              <div className="bg-white rounded-xl border border-gray-200 overflow-hidden max-w-4xl">
                {documents.slice(0, 10).map((doc) => (
                  <Link
                    href={`/ressources/${doc.id}`}
                    key={doc.id}
                    className="flex items-center p-4 border-b border-gray-200 last:border-b-0 hover:bg-gray-50 transition-colors group"
                  >
                    <FileText className="w-5 h-5 text-gray-400 shrink-0 mr-4" />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-[15px] font-medium text-gray-900 truncate group-hover:text-[#144B39] transition-colors">
                        {doc.title}
                      </h4>
                      {doc.domain && (
                        <p className="text-xs text-gray-500 mt-1">
                          {doc.domain.name} • {doc.type}
                        </p>
                      )}
                    </div>
                    {doc.promulgationDate && (
                      <div className="text-sm text-gray-500 ml-4 shrink-0">
                        {new Date(doc.promulgationDate).getFullYear()}
                      </div>
                    )}
                    <ChevronRight className="w-4 h-4 text-gray-300 ml-4 group-hover:text-gray-500 transition-colors shrink-0" />
                  </Link>
                ))}
                
                {documents.length === 0 && (
                  <div className="p-8 text-center text-sm text-gray-500">
                    Aucun document disponible pour le moment.
                  </div>
                )}
              </div>
            </div>
          </>
        ) : (
          /* Si un domaine est sélectionné, on affiche les documents groupés par type */
          <div className="mt-8 space-y-10">
            {Object.keys(groupedDocs).length === 0 ? (
              <div className="p-8 text-center text-sm text-gray-500 border border-gray-200 rounded-xl bg-gray-50 max-w-4xl">
                Aucun texte de loi disponible dans ce domaine pour le moment.
              </div>
            ) : (
              Object.entries(groupedDocs).map(([type, docs]) => (
                <div key={type}>
                  {/* Titre de la catégorie (ex: CODE, LOI, ARRETE) */}
                  <h2 className="text-lg font-bold text-gray-900 mb-4 tracking-wide">{type}s</h2>
                  
                  <div className="bg-white rounded-xl border border-gray-200 overflow-hidden max-w-4xl">
                    {docs.map((doc) => (
                      <Link
                        href={`/ressources/${doc.id}`}
                        key={doc.id}
                        className="flex items-center p-4 border-b border-gray-200 last:border-b-0 hover:bg-gray-50 transition-colors group"
                      >
                        <FileText className="w-5 h-5 text-gray-400 shrink-0 mr-4" />
                        <div className="flex-1 min-w-0">
                          <h4 className="text-[15px] font-medium text-gray-900 truncate group-hover:text-[#144B39] transition-colors">
                            {doc.title}
                          </h4>
                          <p className="text-xs text-gray-500 mt-1">
                            {doc.domain?.name} • {doc.type}
                          </p>
                        </div>
                        {doc.promulgationDate && (
                          <div className="text-sm text-gray-500 ml-4 shrink-0">
                            {new Date(doc.promulgationDate).getFullYear()}
                          </div>
                        )}
                        <ChevronRight className="w-4 h-4 text-gray-300 ml-4 group-hover:text-gray-500 transition-colors shrink-0" />
                      </Link>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

      </div>
    </AppLayout>
  );
}
