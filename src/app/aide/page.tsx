import React from 'react';
import Link from 'next/link';
import { Header } from '@/components/ui/Header';
import { Footer } from '@/components/ui/Footer';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Search, HelpCircle, FileText, ChevronRight } from 'lucide-react';

export default function AidePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F2]">
      <Header />

      <main className="container mx-auto py-8 px-4 flex-1 max-w-4xl">
        <Breadcrumb items={[{ label: 'Aide à la recherche' }]} />

        <article className="bg-[#FFFFFF] border border-[#DDE1DC] rounded-[3px] p-6 sm:p-8">
          <h1 className="font-serif text-3xl font-bold text-[#173F35] mb-2">
            Guide d’utilisation & Aide à la recherche documentaire
          </h1>
          <p className="font-sans text-xs text-[#66706A] pb-4 mb-6 border-b border-[#DDE1DC]">
            Optimisez vos recherches pour accéder directement à l'article ou à la jurisprudence pertinente.
          </p>

          <div className="space-y-6 text-xs text-[#202522]">
            <section>
              <h2 className="font-serif text-lg font-bold text-[#173F35] mb-2">
                1. Rechercher par numéro d’article précis
              </h2>
              <p className="mb-2">
                Pour retrouver immédiatement un article précis, saisissez son numéro complet ou simplifié :
              </p>
              <div className="bg-[#F8F7F2] p-3 rounded-[2px] border border-[#DDE1DC] space-y-1 font-mono text-[11px]">
                <div>• « 15.8 » ou « Article 15.8 » (Renouvellement du CDD)</div>
                <div>• « 14.1 » (Définition du contrat de travail)</div>
                <div>• « 18.15 » (Licenciement économique)</div>
                <div>• « 25.1 » (Congés payés)</div>
              </div>
            </section>

            <section>
              <h2 className="font-serif text-lg font-bold text-[#173F35] mb-2">
                2. Rechercher par référence officielle de texte
              </h2>
              <p className="mb-2">
                Vous pouvez saisir directement le numéro de loi, d’ordonnance ou de décret :
              </p>
              <div className="bg-[#F8F7F2] p-3 rounded-[2px] border border-[#DDE1DC] space-y-1 font-mono text-[11px]">
                <div>• « Loi 2015-532 » (Code du travail)</div>
                <div>• « Loi 99-477 » (Code de prévoyance sociale)</div>
                <div>• « Décret 2021-912 » (Télétravail)</div>
              </div>
            </section>

            <section>
              <h2 className="font-serif text-lg font-bold text-[#173F35] mb-2">
                3. Naviguer dans les codes à 3 colonnes
              </h2>
              <p>
                Sur ordinateur, la consultation d’un code présente le sommaire arborescent à gauche, l'article sélectionné au centre avec son historique, et le volet d’outils à droite (copie de citation, favoris, impression).
              </p>
            </section>

            <div className="pt-4 border-t border-[#DDE1DC] flex justify-between items-center">
              <span>Une question sur le corpus documentaire ?</span>
              <Link href="/contact" className="btn btn-primary btn-sm">
                Contacter l'équipe éditoriale
              </Link>
            </div>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
