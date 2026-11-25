import React from 'react';
import Link from 'next/link';
import { Header } from '@/components/ui/Header';
import { Footer } from '@/components/ui/Footer';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Building, ShieldCheck, FileText, ChevronRight, AlertTriangle } from 'lucide-react';

export default function EmployeursPage() {
  const steps = [
    {
      title: '1. Recrutement et rédaction du contrat',
      desc: 'Choix entre CDD et CDI. Respect impératif de la mention écrite pour le CDD et limitation à 2 renouvellements (Art. 15.8 du Code du travail).',
      link: '/codes/code-du-travail-2015/articles/article-15-1'
    },
    {
      title: '2. Déclaration et immatriculation CNPS',
      desc: 'Obligation d’immatriculer le travailleur dans les 8 jours calendaires suivant la date d’embauche sous peine de sanctions (Art. 12 du Code de prévoyance sociale).',
      link: '/codes/code-de-prevoyance-sociale-1999/articles/article-12'
    },
    {
      title: '3. Gestion du temps de travail et congés',
      desc: 'Application de la règle des 40 heures hebdomadaires dans le secteur non agricole (Art. 21.1) et décompte de 2,2 jours de congé payé par mois de service effectif (Art. 25.1).',
      link: '/codes/code-du-travail-2015/articles/article-21-1'
    },
    {
      title: '4. Procédure de rupture ou de licenciement',
      desc: 'Motivation écrite obligatoire du préavis (Art. 18.2). En cas de motif économique, obligation absolue de saisine préalable de l’Inspection du Travail (Art. 18.15).',
      link: '/codes/code-du-travail-2015/articles/article-18-15'
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F2]">
      <Header />

      <main className="container mx-auto py-8 px-4 flex-1 max-w-4xl">
        <Breadcrumb items={[{ label: 'Parcours Employeurs et RH' }]} />

        <div className="border-b border-[#DDE1DC] pb-4 mb-6">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#B67D42] uppercase tracking-wider mb-1">
            <Building className="w-4 h-4" />
            <span>Guide pratique d'entreprise</span>
          </div>
          <h1 className="font-serif text-3xl font-bold text-[#173F35] tracking-tight mb-2">
            Espace Employeurs & Gestion des Ressources Humaines
          </h1>
          <p className="font-sans text-xs text-[#66706A]">
            Directives de conformité et sécurisation juridique des opérations RH en République de Côte d’Ivoire.
          </p>
        </div>

        <div className="space-y-4">
          {steps.map((step, idx) => (
            <div key={idx} className="bg-[#FFFFFF] border border-[#DDE1DC] rounded-[3px] p-6 hover:border-[#173F35] transition-colors">
              <h2 className="font-serif text-xl font-bold text-[#173F35] mb-2">
                {step.title}
              </h2>
              <p className="text-xs text-[#202522] leading-relaxed mb-4">
                {step.desc}
              </p>
              <Link href={step.link} className="text-xs text-[#173F35] font-semibold hover:underline flex items-center gap-1">
                <span>Consulter l'article de loi applicable</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
