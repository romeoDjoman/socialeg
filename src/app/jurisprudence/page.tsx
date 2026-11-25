import React from 'react';
import Link from 'next/link';
import { Header } from '@/components/ui/Header';
import { Footer } from '@/components/ui/Footer';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { LegalService } from '@/server/services/legal-service';
import { Scale, ChevronRight, BookOpen } from 'lucide-react';

export default async function JurisprudencePage() {
  const decisions = await LegalService.getJurisprudence();

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F2]">
      <Header />

      <main className="container mx-auto py-8 px-4 flex-1">
        <Breadcrumb items={[{ label: 'Jurisprudence sociale' }]} />

        <div className="border-b border-[#DDE1DC] pb-4 mb-6">
          <h1 className="font-serif text-3xl font-bold text-[#173F35] tracking-tight mb-2">
            Jurisprudence sociale de Côte d’Ivoire
          </h1>
          <p className="font-sans text-xs text-[#66706A]">
            Sélection de décisions de justice authentiques rendues par la Cour de Cassation (Chambre Sociale) et les Tribunaux du Travail ivoiriens, avec résumé des faits, question de droit et dispositif.
          </p>
        </div>

        <div className="space-y-4">
          {decisions.map((dec) => (
            <article key={dec.id} className="bg-[#FFFFFF] border border-[#DDE1DC] hover:border-[#173F35] rounded-[3px] p-5 transition-colors">
              <div className="flex items-center justify-between gap-2 mb-2 text-xs">
                <div className="flex items-center gap-2">
                  <Scale className="w-4 h-4 text-[#B67D42]" />
                  <span className="font-semibold text-[#173F35]">{dec.jurisdiction}</span>
                  <span>•</span>
                  <span className="text-[#66706A]">{dec.decisionNumber}</span>
                </div>
                <span className="text-[#66706A]">Décision du {dec.decisionDate}</span>
              </div>

              <h2 className="font-serif text-lg font-bold text-[#173F35] mb-2">
                <Link href={`/jurisprudence/${dec.slug}`} className="hover:underline">
                  {dec.litigationNature}
                </Link>
              </h2>

              <p className="text-xs text-[#202522] leading-relaxed mb-3 bg-[#F8F7F2] p-3 rounded-[2px] border border-[#DDE1DC]">
                <strong>Résumé éditorial :</strong> {dec.summary}
              </p>

              <div className="flex flex-wrap gap-1.5 mb-3">
                {dec.keywords.map((kw, i) => (
                  <span key={i} className="text-[10px] bg-[#EDEBE0] text-[#173F35] px-2 py-0.5 rounded-[2px]">
                    {kw}
                  </span>
                ))}
              </div>

              <div className="flex justify-between items-center text-xs text-[#66706A] pt-3 border-t border-[#DDE1DC]">
                <span>Source : {dec.source}</span>
                <Link href={`/jurisprudence/${dec.slug}`} className="text-[#173F35] font-semibold hover:underline flex items-center gap-1">
                  <span>Lire la décision complète</span>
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
