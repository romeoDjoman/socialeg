import React from 'react';
import { notFound } from 'next/navigation';
import { Header } from '@/components/ui/Header';
import { Footer } from '@/components/ui/Footer';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { CopyCitationButton } from '@/components/ui/CopyCitationButton';
import { LegalService } from '@/server/services/legal-service';
import { Scale, FileText, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default async function JurisprudenceDetailPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const decision = await LegalService.getCourtDecisionBySlug(slug);

  if (!decision) {
    notFound();
  }

  const citationText = `${decision.jurisdiction}, ${decision.decisionNumber} du ${decision.decisionDate}, Affaire : ${decision.litigationNature}. Source : ${decision.source}.`;

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F2]">
      <Header />

      <main className="container mx-auto py-8 px-4 flex-1 max-w-4xl">
        <Breadcrumb
          items={[
            { label: 'Jurisprudence sociale', href: '/jurisprudence' },
            { label: decision.decisionNumber }
          ]}
        />

        <article className="bg-[#FFFFFF] border border-[#DDE1DC] rounded-[3px] p-6 sm:p-8 mt-4">
          <div className="flex items-center gap-2 text-xs text-[#B67D42] font-semibold uppercase tracking-wider mb-2">
            <Scale className="w-4 h-4" />
            <span>{decision.jurisdiction}</span>
          </div>

          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#173F35] mb-2 leading-tight">
            {decision.decisionNumber} — {decision.litigationNature}
          </h1>

          <div className="text-xs text-[#66706A] pb-4 mb-6 border-b border-[#DDE1DC] flex flex-wrap items-center justify-between gap-3">
            <span>Date de la décision : {decision.decisionDate}</span>
            <CopyCitationButton citationText={citationText} />
          </div>

          {/* Section Résumé */}
          <section className="mb-6 bg-[#F8F7F2] p-4 rounded-[2px] border border-[#DDE1DC]">
            <h2 className="font-serif text-sm font-bold text-[#173F35] uppercase tracking-wider mb-2">
              Résumé éditorial de la décision
            </h2>
            <p className="text-xs text-[#202522] leading-relaxed">
              {decision.summary}
            </p>
          </section>

          {/* Faits */}
          <section className="mb-6">
            <h2 className="font-serif text-base font-bold text-[#173F35] mb-2">
              1. Faits et procédure
            </h2>
            <p className="text-xs text-[#202522] leading-relaxed text-justify">
              {decision.facts}
            </p>
          </section>

          {/* Question juridique */}
          <section className="mb-6">
            <h2 className="font-serif text-base font-bold text-[#173F35] mb-2">
              2. Problème de droit
            </h2>
            <p className="text-xs text-[#202522] leading-relaxed text-justify italic">
              « {decision.legalQuestions} »
            </p>
          </section>

          {/* Dispositif */}
          <section className="mb-6 bg-[#FFFFFF] border-l-2 border-[#173F35] pl-4 py-1">
            <h2 className="font-serif text-base font-bold text-[#173F35] mb-2">
              3. Solution retenue par la juridiction (Dispositif)
            </h2>
            <p className="text-xs text-[#202522] leading-relaxed text-justify font-medium">
              {decision.ruling}
            </p>
          </section>

          {/* Textes applicables */}
          <section className="pt-4 border-t border-[#DDE1DC] text-xs text-[#66706A] flex justify-between items-center">
            <span>Source officielle : {decision.source}</span>
            <Link href="/jurisprudence" className="text-[#173F35] font-semibold hover:underline flex items-center gap-1">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Retour à la jurisprudence</span>
            </Link>
          </section>
        </article>
      </main>

      <Footer />
    </div>
  );
}
