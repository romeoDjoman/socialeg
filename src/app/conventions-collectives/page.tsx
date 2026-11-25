import React from 'react';
import Link from 'next/link';
import { Header } from '@/components/ui/Header';
import { Footer } from '@/components/ui/Footer';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { LegalStatusBadge } from '@/components/ui/LegalStatusBadge';
import { LegalService } from '@/server/services/legal-service';
import { Users, ChevronRight, FileCheck } from 'lucide-react';

export default async function ConventionsCollectivesPage() {
  const conventions = await LegalService.getDocuments('CONVENTION_COLLECTIVE');

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F2]">
      <Header />

      <main className="container mx-auto py-8 px-4 flex-1">
        <Breadcrumb items={[{ label: 'Conventions collectives' }]} />

        <div className="border-b border-[#DDE1DC] pb-4 mb-6">
          <h1 className="font-serif text-3xl font-bold text-[#173F35] tracking-tight mb-2">
            Conventions et accords collectifs de Côte d’Ivoire
          </h1>
          <p className="font-sans text-xs text-[#66706A]">
            Consultez les conventions interprofessionnelles et conventions collectives de branches applicables aux secteurs d’activité en Côte d’Ivoire.
          </p>
        </div>

        <div className="space-y-4">
          {conventions.map((conv) => (
            <div key={conv.id} className="bg-[#FFFFFF] border border-[#DDE1DC] hover:border-[#173F35] rounded-[3px] p-5 transition-colors">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-xs font-semibold text-[#B67D42]">{conv.officialNumber}</span>
                <LegalStatusBadge status={conv.status} />
              </div>
              <h2 className="font-serif text-xl font-bold text-[#173F35] mb-2">
                <Link href={`/textes/${conv.slug}`} className="hover:underline">
                  {conv.title}
                </Link>
              </h2>
              <p className="text-xs text-[#202522] leading-relaxed mb-4">
                {conv.description}
              </p>
              <div className="flex justify-between items-center text-xs text-[#66706A] pt-3 border-t border-[#DDE1DC]">
                <span>Source : {conv.sourcePublicationRef}</span>
                <Link href={`/textes/${conv.slug}`} className="text-[#173F35] font-semibold hover:underline flex items-center gap-1">
                  <span>Consulter la convention</span>
                  <ChevronRight className="w-3.5 h-3.5" />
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
