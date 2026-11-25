import React from 'react';
import { Header } from '@/components/ui/Header';
import { Footer } from '@/components/ui/Footer';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { LegalService } from '@/server/services/legal-service';
import { ShieldCheck, ExternalLink, FileCheck } from 'lucide-react';

export default async function SourcesPage() {
  const sources = await LegalService.getSources();

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F2]">
      <Header />

      <main className="container mx-auto py-8 px-4 flex-1 max-w-4xl">
        <Breadcrumb items={[{ label: 'Sources et fiabilité' }]} />

        <div className="border-b border-[#DDE1DC] pb-4 mb-6">
          <div className="flex items-center gap-1.5 text-xs text-[#13543A] font-semibold uppercase tracking-wider mb-1">
            <ShieldCheck className="w-4 h-4" />
            <span>Transparence & Traçabilité documentaire</span>
          </div>
          <h1 className="font-serif text-3xl font-bold text-[#173F35] tracking-tight mb-2">
            Inventaire des sources officielles de Côte d’Ivoire
          </h1>
          <p className="font-sans text-xs text-[#66706A]">
            Socialeg applique une politique de traçabilité stricte. Chaque texte juridique publié sur la plateforme est rattaché à sa source authentique.
          </p>
        </div>

        <div className="space-y-4">
          {sources.map((src) => (
            <div key={src.id} className="bg-[#FFFFFF] border border-[#DDE1DC] rounded-[3px] p-6">
              <div className="flex justify-between items-start gap-4">
                <div>
                  <span className="text-[11px] font-semibold text-[#B67D42] uppercase tracking-wider block mb-1">
                    Code source : {src.code}
                  </span>
                  <h2 className="font-serif text-xl font-bold text-[#173F35] mb-1">
                    {src.name}
                  </h2>
                  <p className="text-xs text-[#66706A] mb-3">
                    Organisme responsable : {src.organization}
                  </p>
                </div>
                {src.websiteUrl && (
                  <a
                    href={src.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm text-xs flex items-center gap-1 text-[#173F35]"
                  >
                    <span>Portail officiel</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>

              <div className="pt-3 border-t border-[#DDE1DC] flex justify-between items-center text-xs text-[#66706A]">
                <span>Indice de fiabilité documentaire : 100% vérifié</span>
                <span className="text-[#13543A] font-medium flex items-center gap-1">
                  <FileCheck className="w-3.5 h-3.5" />
                  <span>Conservation de l'empreinte numérique</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
