import React from 'react';
import Link from 'next/link';
import { Header } from '@/components/ui/Header';
import { Footer } from '@/components/ui/Footer';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { LegalSearchBar } from '@/components/ui/LegalSearchBar';
import { LegalStatusBadge } from '@/components/ui/LegalStatusBadge';
import { LegalService } from '@/server/services/legal-service';
import { DocumentType, LegalStatus } from '@/server/db/types';
import { Search, Filter, Calendar, BookOpen, ExternalLink, SlidersHorizontal } from 'lucide-react';

export default async function SearchResultsPage({
  searchParams
}: {
  searchParams: Promise<{ q?: string; type?: string; status?: string; page?: string }>;
}) {
  const { q = '', type = 'ALL', status = 'ALL', page = '1' } = await searchParams;
  const pageNum = parseInt(page, 10) || 1;

  const searchData = await LegalService.search(
    q,
    {
      docType: type as DocumentType | 'ALL',
      status: status as LegalStatus | 'ALL'
    },
    pageNum,
    15
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F2]">
      <Header />

      <main className="container mx-auto py-8 px-4 flex-1">
        <Breadcrumb items={[{ label: 'Recherche documentaire' }]} />

        {/* Barre de recherche supérieure */}
        <div className="bg-[#FFFFFF] border border-[#DDE1DC] rounded-[3px] p-6 mb-8">
          <h1 className="font-serif text-2xl font-bold text-[#173F35] mb-4">
            Recherche dans le fonds documentaire ivoirien
          </h1>
          <LegalSearchBar initialQuery={q} initialType={type} />
        </div>

        {/* Résultats et Filtres */}
        <div className="flex flex-col md:flex-row gap-8 items-start">
          {/* Volet Filtres à gauche */}
          <aside className="w-full md:w-64 shrink-0 bg-[#FFFFFF] border border-[#DDE1DC] rounded-[3px] p-4 text-xs font-sans">
            <div className="flex items-center gap-2 font-serif text-sm font-bold text-[#173F35] uppercase tracking-wider mb-4 pb-2 border-b border-[#DDE1DC]">
              <Filter className="w-4 h-4 text-[#B67D42]" />
              <span>Filtrer les résultats</span>
            </div>

            <div className="space-y-4">
              <div>
                <span className="font-semibold text-[#202522] block mb-2">Nature du document</span>
                <ul className="space-y-1.5 text-[#66706A]">
                  <li>
                    <Link
                      href={`/recherche?q=${encodeURIComponent(q)}&type=ALL`}
                      className={`hover:text-[#173F35] ${type === 'ALL' ? 'font-bold text-[#173F35]' : ''}`}
                    >
                      Tous les types ({searchData.total})
                    </Link>
                  </li>
                  <li>
                    <Link
                      href={`/recherche?q=${encodeURIComponent(q)}&type=CODE`}
                      className={`hover:text-[#173F35] ${type === 'CODE' ? 'font-bold text-[#173F35]' : ''}`}
                    >
                      Codes juridiques
                    </Link>
                  </li>
                  <li>
                    <Link
                      href={`/recherche?q=${encodeURIComponent(q)}&type=LOI`}
                      className={`hover:text-[#173F35] ${type === 'LOI' ? 'font-bold text-[#173F35]' : ''}`}
                    >
                      Lois & décrets
                    </Link>
                  </li>
                  <li>
                    <Link
                      href={`/recherche?q=${encodeURIComponent(q)}&type=CONVENTION_COLLECTIVE`}
                      className={`hover:text-[#173F35] ${type === 'CONVENTION_COLLECTIVE' ? 'font-bold text-[#173F35]' : ''}`}
                    >
                      Conventions collectives
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="pt-3 border-t border-[#DDE1DC]">
                <span className="font-semibold text-[#202522] block mb-2">Statut de vigueur</span>
                <ul className="space-y-1.5 text-[#66706A]">
                  <li>
                    <Link
                      href={`/recherche?q=${encodeURIComponent(q)}&type=${type}&status=ALL`}
                      className={`hover:text-[#173F35] ${status === 'ALL' ? 'font-bold text-[#173F35]' : ''}`}
                    >
                      Tous les statuts
                    </Link>
                  </li>
                  <li>
                    <Link
                      href={`/recherche?q=${encodeURIComponent(q)}&type=${type}&status=EN_VIGUEUR`}
                      className={`hover:text-[#173F35] ${status === 'EN_VIGUEUR' ? 'font-bold text-[#13543A]' : ''}`}
                    >
                      En vigueur uniquement
                    </Link>
                  </li>
                  <li>
                    <Link
                      href={`/recherche?q=${encodeURIComponent(q)}&type=${type}&status=MODIFIE`}
                      className={`hover:text-[#173F35] ${status === 'MODIFIE' ? 'font-bold text-[#8A5200]' : ''}`}
                    >
                      Textes modifiés
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </aside>

          {/* Liste des résultats documentaires */}
          <div className="flex-1 w-full space-y-4">
            <div className="flex justify-between items-center text-xs text-[#66706A] pb-2 border-b border-[#DDE1DC]">
              <span>
                {searchData.total} résultat{searchData.total > 1 ? 's' : ''} trouvé{searchData.total > 1 ? 's' : ''} pour « <strong className="text-[#202522]">{q}</strong> »
              </span>
              <span>Tri par pertinence</span>
            </div>

            {searchData.results.length === 0 ? (
              <div className="bg-[#FFFFFF] border border-[#DDE1DC] rounded-[3px] p-8 text-center text-xs text-[#66706A]">
                <p className="font-semibold text-[#202522] text-sm mb-2">
                  Aucun document ne correspond exactement à votre recherche.
                </p>
                <p className="mb-4">
                  Vérifiez l’orthographe ou essayez un mot-clé plus générique (ex: « licenciement », « CDD », « 40 heures »).
                </p>
                <Link href="/codes/code-du-travail-2015" className="btn btn-secondary btn-sm inline-flex">
                  Consulter le Code du travail
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {searchData.results.map((res) => (
                  <article
                    key={res.id}
                    className="bg-[#FFFFFF] border border-[#DDE1DC] hover:border-[#173F35] transition-colors rounded-[3px] p-4 text-xs font-sans"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-[#B67D42] uppercase tracking-wider text-[11px]">
                          {res.type === 'ARTICLE' ? 'Article de loi' : res.type === 'DECISION' ? 'Jurisprudence' : 'Texte officiel'}
                        </span>
                        <span>•</span>
                        <span className="text-[#66706A]">{res.reference}</span>
                      </div>
                      <LegalStatusBadge status={res.status} />
                    </div>

                    <h2 className="font-serif text-lg font-bold text-[#173F35] mb-1.5">
                      <Link href={res.url} className="hover:underline">
                        {res.title}
                      </Link>
                    </h2>

                    <p className="text-[#202522] leading-relaxed mb-3 bg-[#F8F7F2] p-2.5 rounded-[2px] border border-[#DDE1DC]">
                      {res.snippet}
                    </p>

                    <div className="flex flex-wrap items-center justify-between text-[11px] text-[#66706A] pt-2 border-t border-[#DDE1DC]">
                      <div>
                        <span>Source : </span>
                        <span className="text-[#202522]">{res.source}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span>Date : {res.date}</span>
                        <Link href={res.url} className="text-[#173F35] font-semibold hover:underline flex items-center gap-0.5">
                          <span>Accéder au texte</span>
                          <ExternalLink className="w-3 h-3" />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
