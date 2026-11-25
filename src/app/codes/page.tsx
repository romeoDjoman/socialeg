import React from 'react';
import Link from 'next/link';
import { Header } from '@/components/ui/Header';
import { Footer } from '@/components/ui/Footer';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { LegalStatusBadge } from '@/components/ui/LegalStatusBadge';
import { BookOpen, ChevronRight, FileCheck, Calendar, ShieldCheck } from 'lucide-react';
import { LegalService } from '@/server/services/legal-service';

export default async function CodesIndexPage() {
  const codes = await LegalService.getDocuments('CODE');

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F2]">
      <Header />

      <main className="container mx-auto py-8 px-4 flex-1">
        <Breadcrumb items={[{ label: 'Codes juridiques' }]} />

        <div className="border-b border-[#DDE1DC] pb-5 mb-8">
          <h1 className="font-serif text-3xl font-bold text-[#173F35] tracking-tight mb-2">
            Bibliothèque des codes juridiques
          </h1>
          <p className="font-sans text-sm text-[#66706A] max-w-3xl">
            Retrouvez les corpus fondamentaux du droit social ivoirien dans leur version consolidée officielle, avec arborescence intégrale, historique des modifications et recherche d’articles.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {codes.map((code) => (
            <div
              key={code.id}
              className="bg-[#FFFFFF] border-2 border-[#DDE1DC] hover:border-[#173F35] transition-all rounded-[3px] p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-semibold text-[#B67D42] uppercase tracking-wider">
                    {code.officialNumber}
                  </span>
                  <LegalStatusBadge status={code.status} />
                </div>

                <h2 className="font-serif text-2xl font-bold text-[#173F35] mb-2">
                  <Link href={`/codes/${code.slug}`} className="hover:underline">
                    {code.title}
                  </Link>
                </h2>

                <p className="text-xs text-[#202522] leading-relaxed mb-4">
                  {code.description}
                </p>

                <div className="bg-[#F8F7F2] p-3 rounded-[2px] text-xs text-[#66706A] space-y-1 mb-6 border border-[#DDE1DC]">
                  <div className="flex justify-between">
                    <span>Date d'adoption :</span>
                    <span className="font-medium text-[#202522]">{code.adoptionDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Entrée en vigueur :</span>
                    <span className="font-medium text-[#13543A]">{code.effectiveDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Publication source :</span>
                    <span className="font-medium text-[#202522]">{code.sourcePublicationRef}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-[#DDE1DC]">
                <span className="text-xs text-[#66706A] flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#13543A]" />
                  <span>Vérifié par juriste Socialeg</span>
                </span>
                <Link
                  href={`/codes/${code.slug}`}
                  className="btn btn-primary btn-sm flex items-center gap-1.5"
                >
                  <span>Consulter le code</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
