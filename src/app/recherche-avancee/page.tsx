'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Header } from '@/components/ui/Header';
import { Footer } from '@/components/ui/Footer';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Search, Filter, SlidersHorizontal, BookOpen } from 'lucide-react';

export default function RechercheAvanceePage() {
  const router = useRouter();
  const [form, setForm] = useState({
    exactPhrase: '',
    articleNumber: '',
    docType: 'ALL',
    status: 'ALL',
    startDate: '',
    endDate: '',
    jurisdiction: 'ALL'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();

    let queryParts = [];
    if (form.articleNumber) queryParts.push(form.articleNumber);
    if (form.exactPhrase) queryParts.push(form.exactPhrase);

    const q = queryParts.join(' ').trim();
    if (q) params.set('q', q);
    if (form.docType !== 'ALL') params.set('type', form.docType);
    if (form.status !== 'ALL') params.set('status', form.status);

    router.push(`/recherche?${params.toString()}`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F2]">
      <Header />

      <main className="container mx-auto py-8 px-4 flex-1 max-w-3xl">
        <Breadcrumb items={[{ label: 'Recherche avancée' }]} />

        <div className="bg-[#FFFFFF] border border-[#DDE1DC] rounded-[3px] p-6 sm:p-8 mt-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#B67D42] uppercase tracking-wider mb-2">
            <SlidersHorizontal className="w-4 h-4" />
            <span>Moteur documentaire multi-critères</span>
          </div>

          <h1 className="font-serif text-2xl font-bold text-[#173F35] mb-2">
            Recherche juridique avancée
          </h1>
          <p className="font-sans text-xs text-[#66706A] pb-4 mb-6 border-b border-[#DDE1DC]">
            Combinez plusieurs critères juridiques pour cibler précisément un article de loi, une convention ou une décision judiciaire ivoirienne.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4 text-xs font-sans">
            <div>
              <label className="font-semibold text-[#202522] block mb-1">Numéro d’article précis</label>
              <input
                type="text"
                placeholder="Ex : Article 15.8, Art. 14.1, 18.15"
                value={form.articleNumber}
                onChange={(e) => setForm({ ...form, articleNumber: e.target.value })}
                className="w-full px-3 py-2 border border-[#DDE1DC] rounded-[2px] bg-[#F8F7F2] focus:bg-[#FFFFFF] focus:outline-none"
              />
            </div>

            <div>
              <label className="font-semibold text-[#202522] block mb-1">Mots-clés ou expression exacte</label>
              <input
                type="text"
                placeholder="Ex : « licenciement pour motif économique », « requalification en CDI »"
                value={form.exactPhrase}
                onChange={(e) => setForm({ ...form, exactPhrase: e.target.value })}
                className="w-full px-3 py-2 border border-[#DDE1DC] rounded-[2px] bg-[#F8F7F2] focus:bg-[#FFFFFF] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="font-semibold text-[#202522] block mb-1">Nature du corpus</label>
                <select
                  value={form.docType}
                  onChange={(e) => setForm({ ...form, docType: e.target.value })}
                  className="w-full px-3 py-2 border border-[#DDE1DC] rounded-[2px] bg-[#F8F7F2] focus:bg-[#FFFFFF] focus:outline-none"
                >
                  <option value="ALL">Tous les types de documents</option>
                  <option value="CODE">Codes (Travail, Prévoyance sociale)</option>
                  <option value="LOI">Lois et ordonnances</option>
                  <option value="DECRET">Décrets d'application</option>
                  <option value="CONVENTION_COLLECTIVE">Conventions collectives</option>
                  <option value="JURISPRUDENCE">Jurisprudence sociale</option>
                </select>
              </div>

              <div>
                <label className="font-semibold text-[#202522] block mb-1">Statut juridique</label>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                  className="w-full px-3 py-2 border border-[#DDE1DC] rounded-[2px] bg-[#F8F7F2] focus:bg-[#FFFFFF] focus:outline-none"
                >
                  <option value="ALL">Tous les statuts</option>
                  <option value="EN_VIGUEUR">En vigueur uniquement</option>
                  <option value="MODIFIE">Textes modifiés</option>
                  <option value="ABROGE">Textes abrogés</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary w-full py-2.5 flex items-center justify-center gap-2 mt-4"
            >
              <Search className="w-4 h-4" />
              <span>Lancer la recherche ciblée</span>
            </button>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
}
