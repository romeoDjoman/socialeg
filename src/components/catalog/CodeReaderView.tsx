'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { LegalDocument, DocumentNode, Article } from '@/server/db/types';
import { LegalStatusBadge } from '@/components/ui/LegalStatusBadge';
import { CopyCitationButton } from '@/components/ui/CopyCitationButton';
import {
  Search,
  ChevronLeft,
  ChevronRight,
  Bookmark,
  Printer,
  AlertCircle,
  Clock,
  SlidersHorizontal,
  ChevronDown,
  Calendar,
  FileText
} from 'lucide-react';

interface CodeReaderViewProps {
  document: LegalDocument;
  nodes: DocumentNode[];
  articles: Article[];
  initialArticleSlug?: string;
}

export function CodeReaderView({
  document,
  nodes,
  articles,
  initialArticleSlug
}: CodeReaderViewProps) {
  // Sélection de l'article actif
  const initialIndex = initialArticleSlug
    ? articles.findIndex(a => a.slug === initialArticleSlug)
    : 0;

  const [activeIndex, setActiveIndex] = useState(initialIndex !== -1 ? initialIndex : 0);
  const [filterQuery, setFilterQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'TEXTE' | 'VERSIONS' | 'COMPARE' | 'SOURCES'>('TEXTE');
  const [showRightSidebar, setShowRightSidebar] = useState(true);
  const [bookmarkSaved, setBookmarkSaved] = useState(false);
  const [pointInTimeDate, setPointInTimeDate] = useState('2024-11-25');
  const [showDateModal, setShowDateModal] = useState(false);

  const currentArticle = articles[activeIndex] || articles[0];

  // Navigation articles
  const hasPrev = activeIndex > 0;
  const hasNext = activeIndex < articles.length - 1;

  const goToPrev = () => {
    if (hasPrev) setActiveIndex(activeIndex - 1);
  };

  const goToNext = () => {
    if (hasNext) setActiveIndex(activeIndex + 1);
  };

  // Filtrage du sommaire
  const filteredArticles = filterQuery.trim()
    ? articles.filter(a =>
        a.articleNumber.toLowerCase().includes(filterQuery.toLowerCase()) ||
        a.currentVersion.content.toLowerCase().includes(filterQuery.toLowerCase())
      )
    : articles;

  // Citation officielle normalisée
  const citationText = `République de Côte d'Ivoire, ${document.title}, ${document.officialNumber}, ${currentArticle.articleNumber} (Version consolidée au ${currentArticle.currentVersion.startDate}). Source : ${document.sourcePublicationRef}.`;

  const handleBookmark = () => {
    setBookmarkSaved(true);
    setTimeout(() => setBookmarkSaved(false), 2500);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex flex-col flex-1">
      {/* Barre d'actions du code et onglets */}
      <div className="bg-[#FFFFFF] border-b border-[#DDE1DC] px-4 py-2.5">
        <div className="container mx-auto flex flex-wrap justify-between items-center gap-3">
          <div className="flex items-center gap-1">
            <button
              onClick={() => setActiveTab('TEXTE')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-[2px] transition-colors ${
                activeTab === 'TEXTE'
                  ? 'bg-[#173F35] text-[#FFFFFF]'
                  : 'bg-[#F8F7F2] text-[#202522] hover:bg-[#EDEBE0]'
              }`}
            >
              Texte intégral
            </button>
            <button
              onClick={() => setActiveTab('VERSIONS')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-[2px] transition-colors ${
                activeTab === 'VERSIONS'
                  ? 'bg-[#173F35] text-[#FFFFFF]'
                  : 'bg-[#F8F7F2] text-[#202522] hover:bg-[#EDEBE0]'
              }`}
            >
              Versions & Historique
            </button>
            <button
              onClick={() => setActiveTab('COMPARE')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-[2px] transition-colors ${
                activeTab === 'COMPARE'
                  ? 'bg-[#173F35] text-[#FFFFFF]'
                  : 'bg-[#F8F7F2] text-[#202522] hover:bg-[#EDEBE0]'
              }`}
            >
              Comparer les versions
            </button>
            <button
              onClick={() => setActiveTab('SOURCES')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-[2px] transition-colors ${
                activeTab === 'SOURCES'
                  ? 'bg-[#173F35] text-[#FFFFFF]'
                  : 'bg-[#F8F7F2] text-[#202522] hover:bg-[#EDEBE0]'
              }`}
            >
              Sources & Authenticité
            </button>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <button
              onClick={() => setShowDateModal(!showDateModal)}
              className="flex items-center gap-1.5 text-[#173F35] font-semibold hover:underline bg-[#F8F7F2] px-2.5 py-1.5 rounded-[2px] border border-[#DDE1DC]"
            >
              <Calendar className="w-3.5 h-3.5 text-[#B67D42]" />
              <span>Consulter à une date donnée</span>
            </button>

            <button
              onClick={() => setShowRightSidebar(!showRightSidebar)}
              className="text-[#66706A] hover:text-[#173F35] font-medium"
              title="Basculer le volet latéral d'informations"
            >
              {showRightSidebar ? 'Masquer infos' : 'Afficher infos'}
            </button>
          </div>
        </div>
      </div>

      {/* Modal / Bandeau de consultation à date donnée */}
      {showDateModal && (
        <div className="bg-[#FEF8ED] border-b border-[#F7E2B5] py-2 px-4 text-xs">
          <div className="container mx-auto flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#8A5200]" />
              <span className="font-semibold text-[#8A5200]">
                Mode historique (Point-in-time) :
              </span>
              <span>Visualisation du droit social ivoirien tel qu'applicable au</span>
              <input
                type="date"
                value={pointInTimeDate}
                onChange={(e) => setPointInTimeDate(e.target.value)}
                className="bg-[#FFFFFF] border border-[#DDE1DC] px-2 py-0.5 rounded-[2px] text-xs font-semibold"
              />
            </div>
            <button
              onClick={() => setShowDateModal(false)}
              className="text-xs text-[#8A5200] font-semibold hover:underline"
            >
              Fermer
            </button>
          </div>
        </div>
      )}

      {/* Disposition principale en 3 colonnes */}
      <div className="container mx-auto py-6 px-4 flex-1 flex flex-col md:flex-row gap-6 items-start">
        {/* COLONNE GAUCHE (Sommaire arborescent) */}
        <aside className="w-full md:w-80 shrink-0 bg-[#FFFFFF] border border-[#DDE1DC] rounded-[3px] p-4 sticky top-28 max-h-[80vh] flex flex-col">
          <div className="mb-3">
            <h3 className="font-serif text-sm font-bold text-[#173F35] uppercase tracking-wider mb-2">
              Sommaire du Code
            </h3>
            <div className="relative">
              <input
                type="text"
                value={filterQuery}
                onChange={(e) => setFilterQuery(e.target.value)}
                placeholder="Filtrer les articles (ex: 15.8)..."
                className="w-full pl-8 pr-3 py-1.5 text-xs border border-[#DDE1DC] rounded-[2px] bg-[#F8F7F2] focus:outline-none focus:bg-[#FFFFFF]"
              />
              <Search className="w-3.5 h-3.5 text-[#66706A] absolute left-2.5 top-2" />
            </div>
          </div>

          <div className="overflow-y-auto flex-1 pr-1 space-y-1 text-xs">
            {filteredArticles.map((art, idx) => {
              const isSelected = articles[activeIndex]?.id === art.id;
              return (
                <button
                  key={art.id}
                  onClick={() => {
                    const realIndex = articles.findIndex(a => a.id === art.id);
                    if (realIndex !== -1) setActiveIndex(realIndex);
                  }}
                  className={`w-full text-left px-2.5 py-2 rounded-[2px] flex items-center justify-between transition-colors ${
                    isSelected
                      ? 'bg-[#173F35] text-[#FFFFFF] font-semibold'
                      : 'hover:bg-[#F8F7F2] text-[#202522]'
                  }`}
                >
                  <span className="truncate">{art.articleNumber}</span>
                  <span className={`text-[10px] uppercase ${isSelected ? 'text-[#EDEBE0]' : 'text-[#66706A]'}`}>
                    En vigueur
                  </span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* ZONE CENTRALE (Lecture juridique) */}
        <main className="flex-1 w-full bg-[#FFFFFF] border border-[#DDE1DC] rounded-[3px] p-6 sm:p-8 min-h-[500px] flex flex-col justify-between">
          <div>
            {/* Fil d'ariane contextuel */}
            <div className="text-xs text-[#66706A] font-sans mb-3 flex items-center gap-1.5">
              <span>{document.shortTitle}</span>
              <span>/</span>
              <span>Livre I — Du contrat de travail</span>
              <span>/</span>
              <span className="text-[#173F35] font-semibold">Titre II</span>
            </div>

            {/* En-tête de l'article */}
            <div className="border-b border-[#DDE1DC] pb-4 mb-6">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#173F35]">
                  {currentArticle.articleNumber}
                </h2>
                <LegalStatusBadge status={currentArticle.currentVersion.status} />
              </div>

              <div className="text-xs text-[#66706A] font-sans flex items-center gap-2">
                <span>Version en vigueur depuis le {currentArticle.currentVersion.startDate}</span>
                <span>•</span>
                <span>{document.officialNumber}</span>
                <span>•</span>
                <span className="text-[#13543A] font-semibold">Consolidation officielle Socialeg</span>
              </div>
            </div>

            {/* Contenu normatif en alinéas */}
            <div className="font-serif text-base sm:text-lg text-[#202522] leading-relaxed space-y-4 mb-8">
              {currentArticle.currentVersion.content.split('\n\n').map((paragraph, pIdx) => (
                <p key={pIdx} className="text-justify">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Notes éditoriales clairement séparées du texte officiel */}
            {currentArticle.currentVersion.notes && (
              <div className="bg-[#F8F7F2] border-l-2 border-[#B67D42] p-4 text-xs font-sans text-[#202522] mb-6">
                <div className="font-semibold text-[#173F35] mb-1 flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-[#B67D42]" />
                  <span>Observation juridique & Portée pratique</span>
                </div>
                <p className="text-[#66706A]">
                  {currentArticle.currentVersion.notes}
                </p>
              </div>
            )}
          </div>

          {/* Navigation Précédent / Suivant */}
          <div className="border-t border-[#DDE1DC] pt-4 mt-8 flex justify-between items-center text-xs">
            <button
              onClick={goToPrev}
              disabled={!hasPrev}
              className={`flex items-center gap-1.5 font-semibold px-3 py-1.5 rounded-[2px] border transition-colors ${
                hasPrev
                  ? 'text-[#173F35] border-[#DDE1DC] hover:bg-[#F8F7F2]'
                  : 'text-[#DDE1DC] border-transparent cursor-not-allowed'
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Article précédent</span>
            </button>

            <span className="text-[#66706A]">
              Article {activeIndex + 1} sur {articles.length}
            </span>

            <button
              onClick={goToNext}
              disabled={!hasNext}
              className={`flex items-center gap-1.5 font-semibold px-3 py-1.5 rounded-[2px] border transition-colors ${
                hasNext
                  ? 'text-[#173F35] border-[#DDE1DC] hover:bg-[#F8F7F2]'
                  : 'text-[#DDE1DC] border-transparent cursor-not-allowed'
              }`}
            >
              <span>Article suivant</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </main>

        {/* COLONNE DROITE (Métadonnées et Outils documentaires repliables) */}
        {showRightSidebar && (
          <aside className="w-full md:w-72 shrink-0 space-y-4">
            {/* Bloc Informations Juridiques */}
            <div className="bg-[#FFFFFF] border border-[#DDE1DC] rounded-[3px] p-4 text-xs font-sans">
              <h3 className="font-serif text-sm font-bold text-[#173F35] uppercase tracking-wider mb-3 pb-2 border-b border-[#DDE1DC]">
                Informations du texte
              </h3>

              <div className="space-y-2.5">
                <div>
                  <span className="text-[#66706A] block">Statut juridique :</span>
                  <div className="mt-0.5">
                    <LegalStatusBadge status={currentArticle.currentVersion.status} />
                  </div>
                </div>

                <div>
                  <span className="text-[#66706A] block">Date d'application :</span>
                  <span className="font-semibold text-[#202522]">
                    {currentArticle.currentVersion.startDate}
                  </span>
                </div>

                <div>
                  <span className="text-[#66706A] block">Source officielle :</span>
                  <span className="text-[#202522]">
                    {document.sourcePublicationRef}
                  </span>
                </div>

                <div>
                  <span className="text-[#66706A] block">Autorité émettrice :</span>
                  <span className="text-[#202522]">
                    {document.issuingAuthority}
                  </span>
                </div>

                <div>
                  <span className="text-[#66706A] block">Juridiction :</span>
                  <span className="font-semibold text-[#173F35]">
                    {document.jurisdiction}
                  </span>
                </div>
              </div>
            </div>

            {/* Bloc Actions Documentaires */}
            <div className="bg-[#FFFFFF] border border-[#DDE1DC] rounded-[3px] p-4 text-xs font-sans space-y-2">
              <h3 className="font-serif text-sm font-bold text-[#173F35] uppercase tracking-wider mb-3 pb-2 border-b border-[#DDE1DC]">
                Outils documentaires
              </h3>

              <CopyCitationButton citationText={citationText} className="w-full justify-start" />

              <button
                type="button"
                onClick={handleBookmark}
                className="btn btn-secondary btn-sm w-full justify-start text-xs text-[#173F35] border border-[#DDE1DC]"
              >
                <Bookmark className="w-3.5 h-3.5" />
                <span>{bookmarkSaved ? 'Ajouté aux favoris !' : 'Ajouter aux favoris'}</span>
              </button>

              <button
                type="button"
                onClick={handlePrint}
                className="btn btn-secondary btn-sm w-full justify-start text-xs text-[#173F35] border border-[#DDE1DC]"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Imprimer cet article</span>
              </button>

              <Link
                href={`/contact?sujet=erreur&ref=${encodeURIComponent(currentArticle.articleNumber)}`}
                className="btn btn-secondary btn-sm w-full justify-start text-xs text-[#8A5200] border border-[#DDE1DC] hover:border-[#8A5200]"
              >
                <AlertCircle className="w-3.5 h-3.5 text-[#B67D42]" />
                <span>Signaler une coquille</span>
              </Link>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
