import React from 'react';
import Link from 'next/link';
import { Header } from '@/components/ui/Header';
import { Footer } from '@/components/ui/Footer';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { LegalService } from '@/server/services/legal-service';
import { BookOpen, ChevronRight, FileText } from 'lucide-react';

export default async function ThematquesPage() {
  const thematics = await LegalService.getThematics();

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F2]">
      <Header />

      <main className="container mx-auto py-8 px-4 flex-1">
        <Breadcrumb items={[{ label: 'Thématiques' }]} />

        <div className="border-b border-[#DDE1DC] pb-4 mb-6">
          <h1 className="font-serif text-3xl font-bold text-[#173F35] tracking-tight mb-2">
            Index et encyclopédie thématique du droit social ivoirien
          </h1>
          <p className="font-sans text-xs text-[#66706A]">
            Dossiers de synthèse structurés par domaines juridiques : définitions, base légale, articles clés et jurisprudence associée.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {thematics.map((t) => (
            <div key={t.slug} className="bg-[#FFFFFF] border border-[#DDE1DC] hover:border-[#173F35] rounded-[3px] p-5 transition-colors flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-semibold text-[#B67D42] uppercase tracking-wider block mb-1">
                  {t.category}
                </span>
                <h2 className="font-serif text-xl font-bold text-[#173F35] mb-2">
                  {t.title}
                </h2>
                <p className="text-xs text-[#202522] leading-relaxed mb-4">
                  {t.description}
                </p>
                <div className="bg-[#F8F7F2] p-2.5 rounded-[2px] border border-[#DDE1DC] text-xs text-[#66706A] mb-4">
                  <strong>Cadre juridique : </strong> {t.legalBasis}
                </div>
              </div>

              <div className="flex justify-between items-center text-xs text-[#66706A] pt-3 border-t border-[#DDE1DC]">
                <span>Mis à jour le {t.updatedAt}</span>
                <Link href={`/recherche?q=${encodeURIComponent(t.title)}`} className="text-[#173F35] font-semibold hover:underline flex items-center gap-1">
                  <span>Rechercher les articles liés</span>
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
