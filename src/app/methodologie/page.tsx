import React from 'react';
import { Header } from '@/components/ui/Header';
import { Footer } from '@/components/ui/Footer';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { CheckCircle2, AlertOctagon, GitCompare, History } from 'lucide-react';

export default function MethodologiePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F2]">
      <Header />

      <main className="container mx-auto py-8 px-4 flex-1 max-w-4xl">
        <Breadcrumb items={[{ label: 'Méthodologie documentaire' }]} />

        <article className="bg-[#FFFFFF] border border-[#DDE1DC] rounded-[3px] p-6 sm:p-8">
          <h1 className="font-serif text-3xl font-bold text-[#173F35] mb-4">
            Méthodologie de consolidation et rigueur juridique
          </h1>
          <p className="font-sans text-xs text-[#66706A] pb-4 mb-6 border-b border-[#DDE1DC]">
            Découvrez comment Socialeg garantit l'exactitude des versions, la neutralité éditoriale et la traçabilité des modifications.
          </p>

          <div className="space-y-6 text-xs text-[#202522] leading-relaxed">
            <section>
              <h2 className="font-serif text-lg font-bold text-[#173F35] mb-2 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#13543A]" />
                <span>1. Principe de non-altération du texte authentique</span>
              </h2>
              <p className="text-justify">
                Le texte normatif présenté sur Socialeg reproduit scrupuleusement la teneur des lois, ordonnances et décrets publiés au Journal Officiel de la République de Côte d'Ivoire (JORCI). Les coquilles matérielles manifestes ou hésitations typographiques font l'objet d'une mention éditoriale distincte, sans jamais modifier le corps du texte officiel sans texte rectificatif officiel.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-lg font-bold text-[#173F35] mb-2 flex items-center gap-2">
                <History className="w-4 h-4 text-[#B67D42]" />
                <span>2. Versionnement temporel strict (Point-in-Time)</span>
              </h2>
              <p className="text-justify">
                Chaque article dispose de son cycle de vie calendaire : date de promulgation, date de publication au JORCI, date d'entrée en vigueur et, le cas échéant, date d'abrogation ou de modification. Aucune version historique n'est jamais écrasée. L'utilisateur peut ainsi consulter l'état exact du droit ivoirien tel qu'il s'appliquait au jour précis d'un litige.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-lg font-bold text-[#173F35] mb-2 flex items-center gap-2">
                <GitCompare className="w-4 h-4 text-[#173F35]" />
                <span>3. Distinction entre consolidation officielle et éditoriale</span>
              </h2>
              <p className="text-justify">
                Socialeg distingue formellement une consolidation issue directement d'un code officiel republié par l'État de Côte d'Ivoire, d'une consolidation technique réalisée par nos juristes suite à l'adoption d'un texte modificatif. Chaque modification renvoie systématiquement au numéro du texte qui en est la cause.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-lg font-bold text-[#173F35] mb-2 flex items-center gap-2">
                <AlertOctagon className="w-4 h-4 text-[#8A5200]" />
                <span>4. Étanchéité vis-à-vis des juridictions étrangères</span>
              </h2>
              <p className="text-justify">
                Socialeg n'intègre aucun article du Code du travail français ou étranger. Seul le droit positif applicable sur le territoire de la République de Côte d'Ivoire est recevable au sein du corpus documentaire.
              </p>
            </section>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
