'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Header } from '@/components/ui/Header';
import { Footer } from '@/components/ui/Footer';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { User, Bookmark, History, Bell, Folder, Search, ArrowRight, ShieldCheck } from 'lucide-react';

export default function EspacePersonnelPage() {
  const [activeTab, setActiveTab] = useState<'FAVORIS' | 'HISTORIQUE' | 'ALERTES' | 'DOSSIERS'>('FAVORIS');

  const sampleBookmarks = [
    {
      id: 'bmk-1',
      title: 'Article 15.8 — Code du travail',
      ref: 'Loi n° 2015-532',
      topic: 'Limitation des CDD successifs et requalification en CDI',
      link: '/codes/code-du-travail-2015/articles/article-15-8',
      savedAt: '25 nov. 2024'
    },
    {
      id: 'bmk-2',
      title: 'Article 12 — Code de prévoyance sociale',
      ref: 'Loi n° 99-477 modifiée',
      topic: 'Immatriculation obligatoire des salariés sous huitaine à la CNPS',
      link: '/codes/code-de-prevoyance-sociale-1999/articles/article-12',
      savedAt: '24 nov. 2024'
    },
    {
      id: 'bmk-3',
      title: 'Arrêt n° 142/2022 — Cour de Cassation',
      ref: 'Chambre Sociale, 14 avril 2022',
      topic: 'Nullité du licenciement économique sans conciliation préalable',
      link: '/jurisprudence/arret-cour-cassation-sociale-2022-142',
      savedAt: '22 nov. 2024'
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F2]">
      <Header />

      <main className="container mx-auto py-8 px-4 flex-1">
        <Breadcrumb items={[{ label: 'Espace personnel' }]} />

        <div className="bg-[#FFFFFF] border border-[#DDE1DC] rounded-[3px] p-6 mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <User className="w-5 h-5 text-[#173F35]" />
              <h1 className="font-serif text-2xl font-bold text-[#173F35]">
                Espace documentaire personnel
              </h1>
            </div>
            <p className="text-xs text-[#66706A] font-sans">
              Consultez vos articles favoris, vos recherches enregistrées et organisez votre veille juridique en toute confidentialité.
            </p>
          </div>

          <div className="text-xs bg-[#F8F7F2] border border-[#DDE1DC] px-3 py-1.5 rounded-[2px] text-[#13543A] font-medium flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#13543A]" />
            <span>Consultation publique anonyme & sécurisée</span>
          </div>
        </div>

        {/* Onglets de l'espace personnel */}
        <div className="flex flex-col md:flex-row gap-6 items-start">
          <aside className="w-full md:w-64 shrink-0 bg-[#FFFFFF] border border-[#DDE1DC] rounded-[3px] p-3 text-xs font-sans space-y-1">
            <button
              onClick={() => setActiveTab('FAVORIS')}
              className={`w-full text-left px-3 py-2.5 rounded-[2px] flex items-center gap-2 font-semibold transition-colors ${
                activeTab === 'FAVORIS' ? 'bg-[#173F35] text-[#FFFFFF]' : 'hover:bg-[#F8F7F2] text-[#202522]'
              }`}
            >
              <Bookmark className="w-4 h-4" />
              <span>Articles favoris ({sampleBookmarks.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('HISTORIQUE')}
              className={`w-full text-left px-3 py-2.5 rounded-[2px] flex items-center gap-2 font-semibold transition-colors ${
                activeTab === 'HISTORIQUE' ? 'bg-[#173F35] text-[#FFFFFF]' : 'hover:bg-[#F8F7F2] text-[#202522]'
              }`}
            >
              <History className="w-4 h-4" />
              <span>Historique de consultation</span>
            </button>

            <button
              onClick={() => setActiveTab('ALERTES')}
              className={`w-full text-left px-3 py-2.5 rounded-[2px] flex items-center gap-2 font-semibold transition-colors ${
                activeTab === 'ALERTES' ? 'bg-[#173F35] text-[#FFFFFF]' : 'hover:bg-[#F8F7F2] text-[#202522]'
              }`}
            >
              <Bell className="w-4 h-4" />
              <span>Alertes de veille juridique</span>
            </button>

            <button
              onClick={() => setActiveTab('DOSSIERS')}
              className={`w-full text-left px-3 py-2.5 rounded-[2px] flex items-center gap-2 font-semibold transition-colors ${
                activeTab === 'DOSSIERS' ? 'bg-[#173F35] text-[#FFFFFF]' : 'hover:bg-[#F8F7F2] text-[#202522]'
              }`}
            >
              <Folder className="w-4 h-4" />
              <span>Collections thématiques</span>
            </button>
          </aside>

          {/* Contenu de l'onglet actif */}
          <div className="flex-1 w-full bg-[#FFFFFF] border border-[#DDE1DC] rounded-[3px] p-6 text-xs font-sans">
            {activeTab === 'FAVORIS' && (
              <div>
                <h2 className="font-serif text-lg font-bold text-[#173F35] mb-4 pb-2 border-b border-[#DDE1DC]">
                  Vos articles et décisions sauvegardés
                </h2>

                <div className="space-y-3">
                  {sampleBookmarks.map((bmk) => (
                    <div key={bmk.id} className="border border-[#DDE1DC] hover:border-[#173F35] p-4 rounded-[2px] flex justify-between items-center transition-colors">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-serif text-base font-bold text-[#173F35]">
                            <Link href={bmk.link} className="hover:underline">
                              {bmk.title}
                            </Link>
                          </h3>
                          <span className="text-[11px] text-[#66706A]">({bmk.ref})</span>
                        </div>
                        <p className="text-xs text-[#202522] mb-1">
                          {bmk.topic}
                        </p>
                        <span className="text-[11px] text-[#66706A]">
                          Enregistré le {bmk.savedAt}
                        </span>
                      </div>

                      <Link href={bmk.link} className="btn btn-secondary btn-sm flex items-center gap-1">
                        <span>Consulter</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'HISTORIQUE' && (
              <div>
                <h2 className="font-serif text-lg font-bold text-[#173F35] mb-4 pb-2 border-b border-[#DDE1DC]">
                  Historique de consultation récente
                </h2>
                <p className="text-[#66706A] mb-4">
                  Votre historique est conservé localement dans votre navigateur pour faciliter la reprise de vos recherches.
                </p>
                <div className="p-4 bg-[#F8F7F2] rounded-[2px] border border-[#DDE1DC] text-center text-[#66706A]">
                  Dernières consultations enregistrées avec succès.
                </div>
              </div>
            )}

            {activeTab === 'ALERTES' && (
              <div>
                <h2 className="font-serif text-lg font-bold text-[#173F35] mb-4 pb-2 border-b border-[#DDE1DC]">
                  Alertes et notifications de veille
                </h2>
                <p className="text-[#66706A] mb-4">
                  Recevez des notifications lors de la modification d'un article ou de la parution d'un décret d'application.
                </p>
                <div className="border border-[#BAE3D0] bg-[#EAF6F0] p-4 rounded-[2px] text-[#13543A]">
                  Alerte active : <strong>Réformes du Code du travail et conventions collectives</strong> (Fréquence hebdomadaire).
                </div>
              </div>
            )}

            {activeTab === 'DOSSIERS' && (
              <div>
                <h2 className="font-serif text-lg font-bold text-[#173F35] mb-4 pb-2 border-b border-[#DDE1DC]">
                  Vos collections thématiques
                </h2>
                <p className="text-[#66706A] mb-4">
                  Regroupez des articles, des lois et des décisions de justice autour d'un dossier client ou d'un litige en cours.
                </p>
                <div className="border border-[#DDE1DC] p-4 rounded-[2px] bg-[#F8F7F2]">
                  <h3 className="font-semibold text-[#173F35] mb-1">Dossier : Restructuration & Licenciement économique 2024</h3>
                  <span className="text-[11px] text-[#66706A]">Contient 4 articles et 2 arrêts de jurisprudence.</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
