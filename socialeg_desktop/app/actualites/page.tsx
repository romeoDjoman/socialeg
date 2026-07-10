import React from 'react';
import Link from 'next/link';
import { Filter, Calendar } from 'lucide-react';
import AppLayout from '@/components/layout/AppLayout';

// Interface pour préparer l'intégration API Laravel
export interface NewsItem {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  categoryColor: {
    bg: string;
    text: string;
    border: string;
  };
  slug: string;
}

export default function ActualitesPage() {
  // Données mockées
  const newsList: NewsItem[] = [
    {
      id: "1",
      title: "Nouvelle réforme du télétravail : Ce que les employeurs doivent savoir",
      excerpt: "Le décret d'application N°2026-102 précise les conditions de mise en place du télétravail dans le secteur privé, notamment concernant la prise en charge des frais professionnels et le droit à la déconnexion.",
      date: "10 Juillet 2026",
      category: "Législation",
      categoryColor: { bg: "bg-blue-50", text: "text-blue-700", border: "border-blue-100" },
      slug: "reforme-teletravail-2026"
    },
    {
      id: "2",
      title: "Revalorisation du SMIG à 85 000 FCFA : Impact sur les cotisations CNPS",
      excerpt: "Suite à l'accord tripartite, le Salaire Minimum Interprofessionnel Garanti passe à 85 000 FCFA. Analyse des conséquences directes sur la masse salariale et les déclarations sociales.",
      date: "05 Juillet 2026",
      category: "Décryptage",
      categoryColor: { bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-100" },
      slug: "revalorisation-smig-85000"
    },
    {
      id: "3",
      title: "Cour de Cassation : Jurisprudence sur le licenciement pour motif économique",
      excerpt: "Dans un arrêt récent, la Cour de Cassation d'Abidjan a redéfini les critères d'appréciation de la difficulté économique justifiant un plan de licenciement collectif.",
      date: "28 Juin 2026",
      category: "Jurisprudence",
      categoryColor: { bg: "bg-purple-50", text: "text-purple-700", border: "border-purple-100" },
      slug: "jurisprudence-licenciement-eco"
    },
    {
      id: "4",
      title: "Déclaration fiscale annuelle : La plateforme e-impôts mise à jour",
      excerpt: "Alerte aux DRH et DAF : le module de télédéclaration de l'état 301 a subi une refonte majeure. Voici le guide pas-à-pas pour éviter les pénalités de retard.",
      date: "15 Juin 2026",
      category: "Flash Info",
      categoryColor: { bg: "bg-rose-50", text: "text-rose-700", border: "border-rose-100" },
      slug: "plateforme-e-impots-maj"
    }
  ];

  // --- 1. Colonne de Gauche : Filtres ---
  const FiltersSidebar = (
    <aside className="w-64 h-full flex flex-col border-r border-gray-200 bg-[#F9FAFB] overflow-y-auto shrink-0 hidden md:flex">
      <div className="p-6">
        <div className="flex items-center gap-2 mb-6">
          <Filter className="w-4 h-4 text-gray-500" />
          <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider">Filtres</h3>
        </div>

        {/* Filtre Catégories */}
        <div className="mb-8">
          <h4 className="text-xs font-semibold text-gray-500 mb-3">Catégories</h4>
          <div className="space-y-3">
            {['Législation', 'Jurisprudence', 'Flash Info', 'Décryptage'].map((cat) => (
              <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                <input 
                  type="checkbox" 
                  className="w-4 h-4 rounded border-gray-300 text-[#144B39] focus:ring-[#144B39] focus:ring-offset-0 bg-white" 
                />
                <span className="text-sm text-gray-700 group-hover:text-gray-900 transition-colors">{cat}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Filtre Années */}
        <div className="mb-8">
          <h4 className="text-xs font-semibold text-gray-500 mb-3">Année</h4>
          <div className="space-y-3">
            {['2026', '2025', '2024'].map((year) => (
              <label key={year} className="flex items-center gap-3 cursor-pointer group">
                <input 
                  type="checkbox" 
                  className="w-4 h-4 rounded border-gray-300 text-[#144B39] focus:ring-[#144B39] focus:ring-offset-0 bg-white" 
                />
                <span className="text-sm text-gray-700 group-hover:text-gray-900 transition-colors">{year}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Bouton d'action */}
        <button className="w-full py-2 px-4 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors shadow-sm">
          Appliquer les filtres
        </button>
      </div>
    </aside>
  );

  return (
    <AppLayout 
      bgClass="bg-white" 
      secondarySidebar={FiltersSidebar}
      rightSidebar={null}
      maxWidthClass="max-w-none" // Largeur contrôlée dans le main
    >
      {/* --- 2. Colonne Centrale : Le flux d'informations --- */}
      <main className="w-full max-w-4xl mx-auto py-12 px-6 md:px-10">
        
        <div className="mb-10">
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-2">
            Actualités & Réformes
          </h1>
          <p className="text-lg text-gray-500">
            Toute la veille juridique et sociale ivoirienne.
          </p>
        </div>

        {/* Liste des articles */}
        <div className="border-t border-gray-200 mt-6 pt-2">
          {newsList.map((news) => (
            <Link 
              href={`/actualites/${news.slug}`}
              key={news.id}
              className="group block py-6 border-b border-gray-200 last:border-b-0 px-4 -mx-4 rounded-lg hover:bg-gray-50 transition-colors"
            >
              {/* Top: Date & Badge */}
              <div className="flex items-center gap-4 mb-2">
                <div className="flex items-center gap-1.5 text-xs text-gray-500 font-medium">
                  <Calendar className="w-3.5 h-3.5" />
                  {news.date}
                </div>
                <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-md border ${news.categoryColor.bg} ${news.categoryColor.text} ${news.categoryColor.border}`}>
                  {news.category}
                </span>
              </div>

              {/* Center: Titre */}
              <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-[#144B39] transition-colors leading-snug">
                {news.title}
              </h3>

              {/* Bottom: Extrait */}
              <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed">
                {news.excerpt}
              </p>
            </Link>
          ))}
        </div>
        
        {/* Pagination minimaliste */}
        <div className="mt-10 pt-6 border-t border-gray-100 flex items-center justify-between">
          <button className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-400 cursor-not-allowed bg-gray-50">
            Précédent
          </button>
          <span className="text-sm text-gray-500">Page 1 sur 12</span>
          <button className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
            Suivant
          </button>
        </div>

      </main>
    </AppLayout>
  );
}
