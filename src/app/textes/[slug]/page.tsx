import React from 'react';
import { notFound } from 'next/navigation';
import { Header } from '@/components/ui/Header';
import { Footer } from '@/components/ui/Footer';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { LegalStatusBadge } from '@/components/ui/LegalStatusBadge';
import { CopyCitationButton } from '@/components/ui/CopyCitationButton';
import { LegalService } from '@/server/services/legal-service';
import { ShieldCheck, Calendar, FileText, ArrowLeft, Printer } from 'lucide-react';
import Link from 'next/link';

export default async function TextDetailPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doc = await LegalService.getDocumentBySlug(slug);

  if (!doc) {
    notFound();
  }

  const citationText = `République de Côte d'Ivoire, ${doc.title}, ${doc.officialNumber}. Publication officielle : ${doc.sourcePublicationRef}.`;

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F2]">
      <Header />

      <main className="container mx-auto py-8 px-4 flex-1 max-w-4xl">
        <Breadcrumb
          items={[
            { label: 'Lois et règlements', href: '/lois-reglements' },
            { label: doc.shortTitle || doc.officialNumber }
          ]}
        />

        <article className="bg-[#FFFFFF] border border-[#DDE1DC] rounded-[3px] p-6 sm:p-8 mt-4">
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="text-xs font-semibold text-[#B67D42] uppercase tracking-wider">
              {doc.officialNumber}
            </span>
            <LegalStatusBadge status={doc.status} />
          </div>

          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#173F35] mb-2 leading-tight">
            {doc.title}
          </h1>

          <div className="text-xs text-[#66706A] pb-4 mb-6 border-b border-[#DDE1DC] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span>Date d'adoption : {doc.adoptionDate}</span>
              <span>•</span>
              <span className="text-[#13543A] font-semibold">Entrée en vigueur : {doc.effectiveDate}</span>
            </div>
            <CopyCitationButton citationText={citationText} />
          </div>

          {/* Métadonnées et sources */}
          <div className="bg-[#F8F7F2] border border-[#DDE1DC] rounded-[2px] p-4 text-xs font-sans space-y-2 mb-8">
            <div className="flex justify-between">
              <span className="text-[#66706A]">Autorité émettrice :</span>
              <span className="font-semibold text-[#202522]">{doc.issuingAuthority}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#66706A]">Publication officielle source :</span>
              <span className="font-medium text-[#202522]">{doc.sourcePublicationRef}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#66706A]">Dernière vérification éditoriale :</span>
              <span className="text-[#13543A] font-medium">{doc.lastVerifiedAt} par {doc.verifiedBy}</span>
            </div>
          </div>

          {/* Description et portée */}
          <section className="mb-8">
            <h2 className="font-serif text-lg font-bold text-[#173F35] mb-3">
              Présentation et objet du texte
            </h2>
            <div className="font-serif text-base text-[#202522] leading-relaxed text-justify space-y-4">
              <p>{doc.description}</p>
            </div>
          </section>

          {/* Actions de pied de fiche */}
          <div className="pt-6 border-t border-[#DDE1DC] flex justify-between items-center text-xs">
            <Link href="/lois-reglements" className="text-[#173F35] font-semibold hover:underline flex items-center gap-1">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Retour à la liste des textes</span>
            </Link>
            <span className="text-[#66706A] flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#13543A]" />
              <span>Texte certifié authentique Socialeg</span>
            </span>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
