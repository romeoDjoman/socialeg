import React from 'react';
import Link from 'next/link';
import { ChevronRight, Calculator, FileText, CheckSquare, Lock, Settings, Briefcase, FileSignature } from 'lucide-react';
import AppLayout from '@/components/layout/AppLayout';

// Interface pour préparer l'intégration API Laravel
export interface PracticalGuide {
  id: string;
  title: string;
  description: string;
  category: 'Calculateur' | 'Modèle' | 'Checklist';
  icon: React.ElementType;
  isPro: boolean;
  slug: string;
}

export default function GuidePratiquePage() {
  // Données mockées
  const guides: PracticalGuide[] = [
    {
      id: "g1",
      title: "Calcul d'Indemnités de Licenciement",
      description: "Estimez rapidement les droits de départ en fonction de l'ancienneté et du motif.",
      category: "Calculateur",
      icon: Calculator,
      isPro: true,
      slug: "calcul-indemnites-licenciement"
    },
    {
      id: "g2",
      title: "Générateur de CDD Standard",
      description: "Créez un contrat à durée déterminée conforme au Code du Travail ivoirien.",
      category: "Modèle",
      icon: FileSignature,
      isPro: true,
      slug: "generateur-cdd"
    },
    {
      id: "g3",
      title: "Checklist : Procédure de Sanction",
      description: "Toutes les étapes légales pour mener à bien un avertissement ou une mise à pied.",
      category: "Checklist",
      icon: CheckSquare,
      isPro: false,
      slug: "checklist-sanction-disciplinaire"
    },
    {
      id: "g4",
      title: "Calculateur d'Heures Supplémentaires",
      description: "Appliquez les bonnes majorations selon le barème officiel (15%, 50%, 75%, 100%).",
      category: "Calculateur",
      icon: Settings,
      isPro: true,
      slug: "calcul-heures-supplementaires"
    },
    {
      id: "g5",
      title: "Règlement Intérieur (Modèle Vierge)",
      description: "Trame complète pour rédiger le règlement intérieur de votre entreprise.",
      category: "Modèle",
      icon: FileText,
      isPro: true,
      slug: "modele-reglement-interieur"
    },
    {
      id: "g6",
      title: "Checklist : Onboarding RH",
      description: "Les documents légaux obligatoires à collecter lors de l'arrivée d'un salarié.",
      category: "Checklist",
      icon: Briefcase,
      isPro: false,
      slug: "checklist-onboarding-rh"
    }
  ];

  return (
    <AppLayout bgClass="bg-[#F9FAFB]">
      <main className="w-full max-w-6xl mx-auto py-12 px-6 md:px-8">
        
        {/* 1. En-tête & Filtres */}
        <div className="mb-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
            <span className="hover:text-gray-900 transition-colors cursor-pointer">Modules</span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-gray-900 font-medium">Guide Pratique</span>
          </nav>

          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
            Guide Pratique & Calculateurs
          </h1>
          <p className="text-lg text-gray-500 mt-3 max-w-3xl">
            Automatisez vos calculs RH et générez vos contrats en quelques clics.
          </p>
          
          {/* Tabs plats (Flat Design) */}
          <div className="flex flex-wrap gap-x-8 gap-y-4 mt-10 border-b border-gray-200">
            <button className="pb-3 border-b-2 border-[#144B39] text-gray-900 font-medium text-sm transition-colors">
              Tous
            </button>
            <button className="pb-3 border-b-2 border-transparent text-gray-500 hover:text-gray-900 hover:border-gray-300 text-sm font-medium transition-colors">
              Calculateurs
            </button>
            <button className="pb-3 border-b-2 border-transparent text-gray-500 hover:text-gray-900 hover:border-gray-300 text-sm font-medium transition-colors">
              Modèles de contrats
            </button>
            <button className="pb-3 border-b-2 border-transparent text-gray-500 hover:text-gray-900 hover:border-gray-300 text-sm font-medium transition-colors">
              Checklists RH
            </button>
          </div>
        </div>

        {/* 2. La Grille des Guides (Flat Grid) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {guides.map((guide) => {
            const Icon = guide.icon;
            return (
              <Link
                href={`/outils/${guide.slug}`}
                key={guide.id}
                className="group relative bg-white border border-gray-200 rounded-xl p-6 flex flex-col hover:bg-gray-50 hover:border-gray-300 transition-colors"
              >
                {/* Icônes Haut */}
                <div className="flex items-start justify-between mb-4">
                  <div className="bg-gray-100 rounded-lg p-2.5 w-fit group-hover:bg-gray-200/60 transition-colors">
                    <Icon className="w-5 h-5 text-gray-700" />
                  </div>
                  
                  {guide.isPro && (
                    <div title="Contenu PRO réservé aux abonnés" className="flex items-center justify-center p-1.5">
                      <Lock className="w-4 h-4 text-amber-500" />
                    </div>
                  )}
                </div>

                {/* Contenu Centre/Bas */}
                <h3 className="text-lg font-bold text-gray-900 mt-2 mb-1.5 group-hover:text-[#144B39] transition-colors leading-snug">
                  {guide.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {guide.description}
                </p>
                
                {/* Badge visuel facultatif pour renforcer l'appartenance */}
                <div className="mt-6 pt-4 border-t border-gray-100">
                  <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">
                    {guide.category}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

      </main>
    </AppLayout>
  );
}
