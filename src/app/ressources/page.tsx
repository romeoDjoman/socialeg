import React from 'react';
import Link from 'next/link';
import { Header } from '@/components/ui/Header';
import { Footer } from '@/components/ui/Footer';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { FileText, Download, CheckSquare, BookOpen, AlertCircle } from 'lucide-react';

export default function RessourcesPage() {
  const categories = [
    {
      title: 'Modèles de documents contractuels',
      items: [
        { label: 'Modèle de contrat à durée indéterminée (CDI) — Droit ivoirien', ref: 'Art. 16.1 Code du travail' },
        { label: 'Modèle de contrat à durée déterminée (CDD) avec terme précis', ref: 'Art. 15.1 & 15.8' },
        { label: 'Lettre de notification de fin de période d’essai', ref: 'Art. 14.5' },
        { label: 'Avenant de mise en place du télétravail', ref: 'Décret n° 2021-912' }
      ]
    },
    {
      title: 'Procédures et formalités administratives',
      items: [
        { label: 'Formulaire de déclaration d’embauche sous huitaine (CNPS)', ref: 'Art. 12 Code Prévoyance Sociale' },
        { label: 'Guide de la procédure préalable de licenciement économique', ref: 'Art. 18.15 Code du travail' },
        { label: 'Protocole de conciliation devant l’Inspection du Travail', ref: 'Livre VI Code du travail' }
      ]
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F2]">
      <Header />

      <main className="container mx-auto py-8 px-4 flex-1">
        <Breadcrumb items={[{ label: 'Ressources pratiques' }]} />

        <div className="border-b border-[#DDE1DC] pb-4 mb-6">
          <h1 className="font-serif text-3xl font-bold text-[#173F35] tracking-tight mb-2">
            Ressources et formulaires juridiques
          </h1>
          <p className="font-sans text-xs text-[#66706A]">
            Modèles de lettres, formulaires officiels et fiches de procédures conformes à la législation ivoirienne.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map((cat, idx) => (
            <div key={idx} className="bg-[#FFFFFF] border border-[#DDE1DC] rounded-[3px] p-6">
              <h2 className="font-serif text-lg font-bold text-[#173F35] mb-4 pb-2 border-b border-[#DDE1DC]">
                {cat.title}
              </h2>
              <ul className="space-y-3 text-xs">
                {cat.items.map((item, i) => (
                  <li key={i} className="flex items-start justify-between p-2.5 rounded-[2px] bg-[#F8F7F2] border border-[#DDE1DC]">
                    <div>
                      <span className="font-semibold text-[#202522] block">{item.label}</span>
                      <span className="text-[11px] text-[#66706A]">Référence : {item.ref}</span>
                    </div>
                    <span className="text-[11px] text-[#173F35] font-semibold bg-[#FFFFFF] px-2 py-0.5 rounded-[2px] border border-[#DDE1DC]">
                      Document type
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
