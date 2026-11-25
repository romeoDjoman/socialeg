import React from 'react';
import Link from 'next/link';
import { Header } from '@/components/ui/Header';
import { Footer } from '@/components/ui/Footer';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { LegalService } from '@/server/services/legal-service';
import { Globe, ExternalLink } from 'lucide-react';

export default async function NormesInternationalesPage() {
  const treaties = await LegalService.getInternationalTreaties();

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F2]">
      <Header />

      <main className="container mx-auto py-8 px-4 flex-1">
        <Breadcrumb items={[{ label: 'Normes internationales' }]} />

        <div className="border-b border-[#DDE1DC] pb-4 mb-6">
          <h1 className="font-serif text-3xl font-bold text-[#173F35] tracking-tight mb-2">
            Traités et conventions internationales de l'OIT
          </h1>
          <p className="font-sans text-xs text-[#66706A]">
            Instruments internationaux de l'Organisation Internationale du Travail ratifiés par la République de Côte d'Ivoire et intégrés à l'ordre juridique interne.
          </p>
        </div>

        <div className="space-y-4">
          {treaties.map((tr) => (
            <div key={tr.id} className="bg-[#FFFFFF] border border-[#DDE1DC] hover:border-[#173F35] rounded-[3px] p-5 transition-colors">
              <div className="flex items-center justify-between gap-2 mb-2 text-xs">
                <span className="font-semibold text-[#173F35] flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-[#B67D42]" />
                  <span>{tr.code}</span>
                </span>
                <span className="text-[#13543A] font-semibold bg-[#EAF6F0] px-2 py-0.5 rounded-[2px] border border-[#BAE3D0]">
                  {tr.statusInCI}
                </span>
              </div>

              <h2 className="font-serif text-xl font-bold text-[#173F35] mb-2">
                {tr.title}
              </h2>

              <p className="text-xs text-[#202522] leading-relaxed mb-4">
                {tr.summary}
              </p>

              <div className="flex flex-wrap justify-between items-center text-xs text-[#66706A] pt-3 border-t border-[#DDE1DC] gap-2">
                <div className="flex gap-4">
                  <span>Adoption : {tr.adoptionDate}</span>
                  <span>•</span>
                  <span>Ratification par la Côte d'Ivoire : {tr.ratificationDateCI}</span>
                </div>
                <a
                  href={tr.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#173F35] font-semibold hover:underline flex items-center gap-1"
                >
                  <span>Consulter sur ILO NORMLEX</span>
                  <ExternalLink className="w-3 h-3 text-[#B67D42]" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
