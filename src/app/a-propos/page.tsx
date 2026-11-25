import React from 'react';
import Link from 'next/link';
import { Header } from '@/components/ui/Header';
import { Footer } from '@/components/ui/Footer';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { ShieldCheck, Target, Award, Users } from 'lucide-react';

export default function AProposPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F2]">
      <Header />

      <main className="container mx-auto py-8 px-4 flex-1 max-w-4xl">
        <Breadcrumb items={[{ label: 'À propos de Socialeg' }]} />

        <article className="bg-[#FFFFFF] border border-[#DDE1DC] rounded-[3px] p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#B67D42] uppercase tracking-wider mb-2">
            <ShieldCheck className="w-4 h-4" />
            <span>Infrastructure d'information juridique</span>
          </div>

          <h1 className="font-serif text-3xl font-bold text-[#173F35] mb-4">
            À propos de Socialeg
          </h1>
          <p className="font-serif text-lg text-[#315B4C] mb-6 italic border-b border-[#DDE1DC] pb-4">
            « Le droit social ivoirien, accessible à tous. »
          </p>

          <div className="space-y-6 text-xs text-[#202522] leading-relaxed">
            <section>
              <h2 className="font-serif text-lg font-bold text-[#173F35] mb-2">
                Notre mission
              </h2>
              <p className="text-justify">
                Socialeg est une plateforme numérique indépendante consacrée exclusivement au droit du travail et de la prévoyance sociale de la République de Côte d'Ivoire. Notre objectif est d’offrir à tous les acteurs économiques et sociaux — employeurs, directeurs des ressources humaines, juristes d’entreprise, avocats, syndicalistes, magistrats, salariés et assurés — une source documentaire fiable, consolidée, vérifiable et facilement accessible.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-lg font-bold text-[#173F35] mb-2">
                Indépendance et rigueur institutionnelle
              </h2>
              <p className="text-justify">
                Socialeg n’est ni un service officiel de l’État de Côte d’Ivoire, ni une administration publique. La plateforme applique une méthodologie documentaire scientifique stricte : chaque disposition normatée est rattachée à son texte d'origine paru au Journal Officiel ou émanant des autorités habilitées (Ministère de l'Emploi, CNPS, CNAM, Cour Suprême).
              </p>
            </section>

            <section>
              <h2 className="font-serif text-lg font-bold text-[#173F35] mb-2">
                Les quatre piliers de l'écosystème Socialeg
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3">
                <div className="p-3 bg-[#F8F7F2] border border-[#DDE1DC] rounded-[2px]">
                  <h3 className="font-semibold text-[#173F35] mb-1">Socialeg Droit</h3>
                  <p className="text-[#66706A]">Bibliothèque des codes, lois, conventions et jurisprudence consolidée.</p>
                </div>
                <div className="p-3 bg-[#F8F7F2] border border-[#DDE1DC] rounded-[2px]">
                  <h3 className="font-semibold text-[#173F35] mb-1">Socialeg Éditions</h3>
                  <p className="text-[#66706A]">Veille législative, actualités vérifiées et analyses doctrinales.</p>
                </div>
                <div className="p-3 bg-[#F8F7F2] border border-[#DDE1DC] rounded-[2px]">
                  <h3 className="font-semibold text-[#173F35] mb-1">Socialeg Outils</h3>
                  <p className="text-[#66706A]">Simulateurs et calculateurs réglementaires homologués.</p>
                </div>
                <div className="p-3 bg-[#F8F7F2] border border-[#DDE1DC] rounded-[2px]">
                  <h3 className="font-semibold text-[#173F35] mb-1">Socialeg Services</h3>
                  <p className="text-[#66706A]">Accompagnement et sécurisation contractuelle par des experts habilités.</p>
                </div>
              </div>
            </section>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
