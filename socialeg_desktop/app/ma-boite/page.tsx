import React from 'react';
import Link from 'next/link';
import { Download, Trash2, ExternalLink } from 'lucide-react';
import AppLayout from '@/components/layout/AppLayout';

// Interface pour préparer l'intégration API Laravel
export interface SavedDocument {
  id: string;
  type: string;
  title: string;
  dateAdded: string;
  url: string;
}

export default function MaBoitePage() {
  // Données mockées
  const savedDocuments: SavedDocument[] = [
    {
      id: "doc_1",
      type: "LÉGISLATION",
      title: "Article 42 - Code du Travail (Licenciement économique)",
      dateAdded: "12 Oct. 2026",
      url: "/ressources/code-du-travail#article-42"
    },
    {
      id: "doc_2",
      type: "JURISPRUDENCE",
      title: "Arrêt N°154 - Cour de Cassation sur le harcèlement",
      dateAdded: "05 Oct. 2026",
      url: "#"
    },
    {
      id: "doc_3",
      type: "MODÈLE",
      title: "Contrat à Durée Déterminée (CDD) - Standard",
      dateAdded: "28 Sept. 2026",
      url: "#"
    },
    {
      id: "doc_4",
      type: "LÉGISLATION",
      title: "Loi N°2015-532 Portant Code du Travail - Intégrale",
      dateAdded: "15 Sept. 2026",
      url: "/ressources/code-du-travail"
    }
  ];

  return (
    <AppLayout bgClass="bg-white">
      <main className="w-full max-w-6xl mx-auto py-12 px-6 md:px-10">
        
        {/* 1. En-tête */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
            Mon Espace Personnel
          </h1>
          
          {/* Tabs plats (Flat Design) */}
          <div className="flex gap-8 mt-8 border-b border-gray-200">
            <button className="pb-3 border-b-2 border-[#144B39] text-gray-900 font-medium text-sm transition-colors">
              Textes Sauvegardés
            </button>
            <button className="pb-3 border-b-2 border-transparent text-gray-500 hover:text-gray-900 hover:border-gray-300 text-sm font-medium transition-colors">
              Historique des Simulations
            </button>
            <button className="pb-3 border-b-2 border-transparent text-gray-500 hover:text-gray-900 hover:border-gray-300 text-sm font-medium transition-colors">
              Mes Modèles
            </button>
          </div>
        </div>

        {/* 2. Contenu (Data Table HTML Classique) */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            
            {/* Header du tableau */}
            <thead>
              <tr className="border-b border-gray-200 text-xs text-gray-500 font-semibold uppercase tracking-wider">
                <th className="py-4 px-4 font-semibold">Type</th>
                <th className="py-4 px-4 font-semibold">Titre du document</th>
                <th className="py-4 px-4 font-semibold">Date d'ajout</th>
                <th className="py-4 px-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            
            {/* Corps du tableau */}
            <tbody>
              {savedDocuments.map((doc) => (
                <tr 
                  key={doc.id} 
                  className="border-b border-gray-100 hover:bg-gray-50 transition-colors group"
                >
                  <td className="py-4 px-4 align-middle">
                    <span className="inline-block bg-gray-100 text-gray-600 text-[10px] font-bold px-2 py-1 rounded border border-gray-200">
                      {doc.type}
                    </span>
                  </td>
                  
                  <td className="py-4 px-4 align-middle">
                    <Link 
                      href={doc.url} 
                      className="text-sm text-gray-900 font-medium hover:text-[#144B39] transition-colors flex items-center gap-1.5"
                    >
                      {doc.title}
                      <ExternalLink className="w-3 h-3 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  </td>
                  
                  <td className="py-4 px-4 align-middle text-sm text-gray-500">
                    {doc.dateAdded}
                  </td>
                  
                  <td className="py-4 px-4 align-middle">
                    <div className="flex items-center justify-end gap-3">
                      <button 
                        className="text-gray-400 hover:text-[#144B39] transition-colors p-1.5 rounded-md hover:bg-gray-100"
                        title="Télécharger (PDF)"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                      <button 
                        className="text-gray-400 hover:text-red-600 transition-colors p-1.5 rounded-md hover:bg-red-50"
                        title="Retirer des favoris"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              
              {/* Message si tableau vide */}
              {savedDocuments.length === 0 && (
                <tr>
                  <td colSpan={4} className="py-12 text-center text-sm text-gray-500">
                    Aucun texte sauvegardé pour le moment.
                  </td>
                </tr>
              )}
            </tbody>
            
          </table>
        </div>

      </main>
    </AppLayout>
  );
}
