import React from 'react';
import Link from 'next/link';
import { Header } from '@/components/ui/Header';
import { Footer } from '@/components/ui/Footer';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Users, ShieldCheck, ChevronRight } from 'lucide-react';

export default function SalariesPage() {
  const rights = [
    {
      title: 'Mon contrat de travail et sa nature',
      desc: 'Un CDD sans écrit est automatiquement réputé conclu à durée indéterminée (Art. 15.1). Deux renouvellements consécutifs ou 2 ans cumulés entraînent sa requalification automatique en CDI (Art. 15.8).',
      link: '/codes/code-du-travail-2015/articles/article-15-8'
    },
    {
      title: 'Mon droit aux congés payés',
      desc: 'Vous bénéficiez de 2,2 jours ouvrables de congé par mois de travail effectif, acquis après 12 mois de présence chez le même employeur (Art. 25.1).',
      link: '/codes/code-du-travail-2015/articles/article-25-1'
    },
    {
      title: 'Protection de la maternité et indemnités CNPS',
      desc: 'La salariée a droit à 14 semaines consécutives de congé de maternité avec indemnités journalières versées par la CNPS, sous réserve de 3 mois de cotisations préalables (Art. 35 du Code de prévoyance sociale).',
      link: '/codes/code-de-prevoyance-sociale-1999/articles/article-35'
    },
    {
      title: 'Rupture de contrat et préavis',
      desc: 'En cas de licenciement ou de démission, un préavis écrit est obligatoire. Vous avez droit à 2 jours par semaine payés pour rechercher un emploi pendant le préavis (Art. 18.2).',
      link: '/codes/code-du-travail-2015/articles/article-18-2'
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F2]">
      <Header />

      <main className="container mx-auto py-8 px-4 flex-1 max-w-4xl">
        <Breadcrumb items={[{ label: 'Parcours Salariés et Assurés' }]} />

        <div className="border-b border-[#DDE1DC] pb-4 mb-6">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#173F35] uppercase tracking-wider mb-1">
            <Users className="w-4 h-4" />
            <span>Guide des droits du travailleur</span>
          </div>
          <h1 className="font-serif text-3xl font-bold text-[#173F35] tracking-tight mb-2">
            Espace Salariés & Assurés Sociaux
          </h1>
          <p className="font-sans text-xs text-[#66706A]">
            Informations juridiques claires pour connaître, comprendre et faire valoir vos droits en Côte d’Ivoire.
          </p>
        </div>

        <div className="space-y-4">
          {rights.map((r, idx) => (
            <div key={idx} className="bg-[#FFFFFF] border border-[#DDE1DC] rounded-[3px] p-6 hover:border-[#173F35] transition-colors">
              <h2 className="font-serif text-xl font-bold text-[#173F35] mb-2">
                {r.title}
              </h2>
              <p className="text-xs text-[#202522] leading-relaxed mb-4">
                {r.desc}
              </p>
              <Link href={r.link} className="text-xs text-[#173F35] font-semibold hover:underline flex items-center gap-1">
                <span>Consulter la règle officielle</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
