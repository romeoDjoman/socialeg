'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';

interface LegalSearchBarProps {
  initialQuery?: string;
  initialType?: string;
  isCompact?: boolean;
}

export function LegalSearchBar({
  initialQuery = '',
  initialType = 'ALL',
  isCompact = false
}: LegalSearchBarProps) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);
  const [docType, setDocType] = useState(initialType);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    const params = new URLSearchParams();
    params.set('q', query.trim());
    if (docType && docType !== 'ALL') {
      params.set('type', docType);
    }

    router.push(`/recherche?${params.toString()}`);
  };

  const handleExampleClick = (example: string) => {
    setQuery(example);
    router.push(`/recherche?q=${encodeURIComponent(example)}`);
  };

  if (isCompact) {
    return (
      <form onSubmit={handleSubmit} className="flex w-full max-w-lg items-center border border-[#DDE1DC] rounded-[2px] bg-[#FFFFFF] overflow-hidden">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Rechercher un texte, un article (ex: L. 14), une notion..."
          className="flex-1 px-3 py-1.5 text-xs text-[#202522] focus:outline-none"
        />
        <button
          type="submit"
          className="bg-[#173F35] text-[#FFFFFF] px-3 py-2 text-xs font-semibold hover:bg-[#12322a] transition-colors flex items-center gap-1"
        >
          <Search className="w-3.5 h-3.5" />
        </button>
      </form>
    );
  }

  return (
    <div className="w-full max-w-3xl mx-auto">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col sm:flex-row items-stretch border-2 border-[#173F35] rounded-[3px] bg-[#FFFFFF] shadow-sm overflow-hidden"
      >
        {/* Sélecteur de type de corpus */}
        <div className="border-b sm:border-b-0 sm:border-r border-[#DDE1DC] bg-[#F8F7F2] sm:w-48">
          <select
            value={docType}
            onChange={(e) => setDocType(e.target.value)}
            className="w-full h-full px-3 py-3 text-xs font-semibold text-[#173F35] bg-transparent focus:outline-none cursor-pointer"
            aria-label="Sélectionner le type de corpus"
          >
            <option value="ALL">Tous les documents</option>
            <option value="CODE">Codes juridiques</option>
            <option value="LOI">Lois & décrets</option>
            <option value="JURISPRUDENCE">Jurisprudence</option>
            <option value="CONVENTION_COLLECTIVE">Conventions collectives</option>
          </select>
        </div>

        {/* Champ de recherche plein texte */}
        <div className="flex-1 relative flex items-center">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Mot-clé, article (ex: 15.8), référence de loi (ex: 2015-532)..."
            className="w-full px-4 py-3 text-sm text-[#202522] placeholder-[#66706A] focus:outline-none font-sans"
            required
          />
        </div>

        {/* Bouton de recherche vert institutionnel */}
        <button
          type="submit"
          className="bg-[#173F35] hover:bg-[#12322a] text-[#FFFFFF] font-sans font-semibold text-sm px-7 py-3 transition-colors flex items-center justify-center gap-2 cursor-pointer"
        >
          <Search className="w-4 h-4 text-[#F8F7F2]" />
          <span>Rechercher</span>
        </button>
      </form>

      {/* Liens d'aide et recherche avancée */}
      <div className="mt-2.5 flex flex-wrap justify-between items-center text-xs text-[#66706A]">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="font-semibold text-[#202522]">Exemples :</span>
          <button
            type="button"
            onClick={() => handleExampleClick('Licenciement économique')}
            className="text-[#173F35] hover:underline bg-[#EDEBE0] px-2 py-0.5 rounded-[2px]"
          >
            Licenciement économique
          </button>
          <button
            type="button"
            onClick={() => handleExampleClick('Congé de maternité')}
            className="text-[#173F35] hover:underline bg-[#EDEBE0] px-2 py-0.5 rounded-[2px]"
          >
            Congé de maternité
          </button>
          <button
            type="button"
            onClick={() => handleExampleClick('Cotisations sociales')}
            className="text-[#173F35] hover:underline bg-[#EDEBE0] px-2 py-0.5 rounded-[2px]"
          >
            Cotisations sociales
          </button>
          <button
            type="button"
            onClick={() => handleExampleClick('Contrat à durée déterminée')}
            className="text-[#173F35] hover:underline bg-[#EDEBE0] px-2 py-0.5 rounded-[2px]"
          >
            Contrat à durée déterminée
          </button>
        </div>

        <div className="flex items-center gap-4 mt-2 sm:mt-0 font-medium">
          <a href="/recherche-avancee" className="text-[#173F35] hover:underline">
            → Recherche avancée
          </a>
          <a href="/aide" className="text-[#66706A] hover:text-[#173F35] hover:underline">
            Aide à la recherche
          </a>
        </div>
      </div>
    </div>
  );
}
