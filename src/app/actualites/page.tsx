import React from 'react';
import Link from 'next/link';
import { Header } from '@/components/ui/Header';
import { Footer } from '@/components/ui/Footer';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Calendar, ChevronRight, FileText, Scale } from 'lucide-react';

export default function ActualitesPage() {
  const newsItems = [
    {
      id: 'news-1',
      date: '14 novembre 2024',
      type: 'RÉFORME RÉGLEMENTAIRE',
      title: 'Publication du guide d’application du décret sur le télétravail en Côte d’Ivoire',
      summary: 'Précisions administratives relatives à l’avenant au contrat de travail, à la prise en charge de la connexion internet par l’employeur et à la déclaration des accidents survenus en télétravail à la CNPS.',
      link: '/textes/decret-teletravail-2021',
      source: 'Ministère de l’Emploi et de la Protection Sociale'
    },
    {
      id: 'news-2',
      date: '02 octobre 2024',
      type: 'JURISPRUDENCE CASSATION',
      title: 'Rappel de la Cour de Cassation sur la charge de la preuve en matière de rupture de contrat',
      summary: 'L’employeur qui invoque une faute lourde du salarié pour rompre immédiatement le contrat sans préavis ni indemnité supporte la charge exclusive de la preuve matérielle de cette faute.',
      link: '/jurisprudence/arret-cour-cassation-sociale-2022-142',
      source: 'Cour de Cassation de Côte d’Ivoire — Chambre Sociale'
    },
    {
      id: 'news-3',
      date: '15 juillet 2024',
      type: 'PROTECTION SOCIALE',
      title: 'Renforcement du contrôle de l’immatriculation CNPS des travailleurs du secteur privé',
      summary: 'Rappel de l’obligation légale d’immatriculer tout nouveau salarié dans le délai strict de huit jours suivant la prise effective de service, sous peine de pénalités d’astreinte.',
      link: '/codes/code-de-prevoyance-sociale-1999/articles/article-12',
      source: 'Caisse Nationale de Prévoyance Sociale (CNPS)'
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F2]">
      <Header />

      <main className="container mx-auto py-8 px-4 flex-1">
        <Breadcrumb items={[{ label: 'Actualités juridiques' }]} />

        <div className="border-b border-[#DDE1DC] pb-4 mb-6">
          <h1 className="font-serif text-3xl font-bold text-[#173F35] tracking-tight mb-2">
            Actualités et veille législative du droit social
          </h1>
          <p className="font-sans text-xs text-[#66706A]">
            Suivi des réformes, promulgations, publications au Journal Officiel et évolutions jurisprudentielles en Côte d’Ivoire.
          </p>
        </div>

        <div className="space-y-4">
          {newsItems.map((item) => (
            <article key={item.id} className="bg-[#FFFFFF] border border-[#DDE1DC] hover:border-[#173F35] rounded-[3px] p-5 transition-colors">
              <div className="flex items-center gap-3 text-xs text-[#66706A] mb-2">
                <span className="font-semibold text-[#B67D42] uppercase tracking-wider">{item.type}</span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{item.date}</span>
                </span>
                <span>•</span>
                <span>Source : {item.source}</span>
              </div>

              <h2 className="font-serif text-xl font-bold text-[#173F35] mb-2">
                <Link href={item.link} className="hover:underline">
                  {item.title}
                </Link>
              </h2>

              <p className="text-xs text-[#202522] leading-relaxed mb-4">
                {item.summary}
              </p>

              <div className="pt-3 border-t border-[#DDE1DC] flex justify-end">
                <Link href={item.link} className="text-xs text-[#173F35] font-semibold hover:underline flex items-center gap-1">
                  <span>Consulter le texte juridique source</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
