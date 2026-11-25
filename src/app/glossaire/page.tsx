import React from 'react';
import { Header } from '@/components/ui/Header';
import { Footer } from '@/components/ui/Footer';
import { Breadcrumb } from '@/components/ui/Breadcrumb';

export default function GlossairePage() {
  const terms = [
    { term: 'Avenant', def: 'Acte écrit constatant une modification apportée aux clauses d’un contrat de travail ou d’une convention collective préexistante.' },
    { term: 'CDD (Contrat à Durée Déterminée)', def: 'Contrat de travail dont le terme est fixé avec précision à l’avance ou subordonné à un événement futur et certain. En Côte d’Ivoire, sa durée cumulée ne peut excéder 2 ans (Art. 15.8).' },
    { term: 'CDI (Contrat à Durée Indéterminée)', def: 'Contrat de travail de droit commun conclu sans limitation de durée, dont la rupture est subordonnée au respect d’un préavis écrit motivé.' },
    { term: 'CNPS', def: 'Caisse Nationale de Prévoyance Sociale de Côte d’Ivoire. Établissement public gérant la sécurité sociale du secteur privé (prestations familiales, accidents du travail, retraite).' },
    { term: 'Licenciement économique', def: 'Rupture du contrat de travail motivée par des difficultés économiques, suppression ou transformation d’emploi, soumise en Côte d’Ivoire à l’avis préalable obligatoire de l’Inspection du Travail (Art. 18.15).' },
    { term: 'Période d’essai', def: 'Période probatoire permettant à l’employeur d’évaluer les compétences professionnelles du salarié et à ce dernier d’apprécier si les conditions de travail lui conviennent.' },
    { term: 'SMIG', def: 'Salaire Minimum Interprofessionnel Garanti. Seuil légal en deçà duquel aucun salarié ne peut être rémunéré en Côte d’Ivoire.' }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F2]">
      <Header />

      <main className="container mx-auto py-8 px-4 flex-1 max-w-4xl">
        <Breadcrumb items={[{ label: 'Glossaire juridique' }]} />

        <div className="border-b border-[#DDE1DC] pb-4 mb-6">
          <h1 className="font-serif text-3xl font-bold text-[#173F35] tracking-tight mb-2">
            Glossaire du droit social ivoirien
          </h1>
          <p className="font-sans text-xs text-[#66706A]">
            Définitions rigoureuses des notions fondamentales du droit du travail et de la sécurité sociale en Côte d'Ivoire.
          </p>
        </div>

        <div className="space-y-4">
          {terms.map((t, idx) => (
            <div key={idx} className="bg-[#FFFFFF] border border-[#DDE1DC] rounded-[3px] p-4 text-xs font-sans">
              <h2 className="font-serif text-base font-bold text-[#173F35] mb-1">
                {t.term}
              </h2>
              <p className="text-[#202522] leading-relaxed">
                {t.def}
              </p>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
