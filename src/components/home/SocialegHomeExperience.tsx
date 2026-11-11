"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type {
  LaravelAnalysis,
  LaravelDomain,
  LaravelLegalDocument,
  LaravelNews,
  LaravelResource,
} from "@/server/laravel/types";
import { formatContentDate } from "@/lib/content-formatters";
import styles from "./SocialegHomeExperience.module.css";

type ShowcaseTopicId = "actualites" | "textes" | "outils" | "analyses";

interface ShowcaseTopic {
  id: ShowcaseTopicId;
  title: string;
  description: string;
}

const showcaseTopics: ShowcaseTopic[] = [
  {
    id: "actualites",
    title: "Actualités sociales",
    description: "Suivez les évolutions législatives, la jurisprudence et les publications officielles en continu.",
  },
  {
    id: "textes",
    title: "Textes & Codes officiels",
    description: "Accédez aux 47 textes légaux ivoiriens : Code du travail 2015, Prévoyance sociale, Décrets et Conventions collectives.",
  },
  {
    id: "outils",
    title: "Simulateurs & Outils",
    description: "Estimez vos indemnités de licenciement (Loi 2015-532) et vos cotisations sociales obligatoires CNPS & CMU.",
  },
  {
    id: "analyses",
    title: "Analyses & Décryptages",
    description: "Lisez les notes de synthèse rédigées par des juristes et experts du droit social ivoirien.",
  },
];

type LatestCategory = "latest" | "textes" | "analyses" | "outils";

interface LatestCardItem {
  id: string;
  category: "textes" | "analyses" | "outils";
  badge: string;
  tag: string;
  title: string;
  subtitle: string;
  summary: string;
  ref: string;
  href: string;
  actionLabel: string;
  domain?: string;
}

function FilterIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 20 20" fill="none" className="shrink-0">
      <path d="M1 6L9 6" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      <circle cx="15" cy="6" r="3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      <path d="M19 14L11 14" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      <path d="M2 14C2 12.3431 3.34315 11 5 11C6.65685 11 8 12.3431 8 14C8 15.6569 6.65685 17 5 17C3.34315 17 2 15.6569 2 14Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export interface SocialegHomeExperienceProps {
  domains?: LaravelDomain[];
  news?: LaravelNews[];
  legalDocuments?: LaravelLegalDocument[];
  analyses?: LaravelAnalysis[];
  resources?: LaravelResource[];
}

export function SocialegHomeExperience({
  domains = [],
  news = [],
  legalDocuments = [],
  analyses = [],
}: SocialegHomeExperienceProps) {
  const [activeTopic, setActiveTopic] = useState<ShowcaseTopicId>("actualites");
  const [latestTab, setLatestTab] = useState<LatestCategory>("latest");
  const [showFilterPills, setShowFilterPills] = useState(false);
  const [selectedDomain, setSelectedDomain] = useState<string>("all");

  // Alerte Flash Info (priorité aux actualités marquées FLASH INFO)
  const flashNews = useMemo(() => {
    const flash = news.find(
      (n) =>
        n.category?.toUpperCase().includes("FLASH") ||
        n.title?.toUpperCase().includes("FLASH") ||
        n.id === 5
    );
    return (
      flash ||
      news[0] || {
        id: 5,
        title: "Code du Travail et PME : Éviter les lourdes sanctions prud'homales",
        excerpt: "Un non-respect des règles de licenciement ou du SMIG peut coûter jusqu'à 36 mois de salaire.",
      }
    );
  }, [news]);

  // Documents primaires pour le Showcase interactif
  const primaryTexts = [
    legalDocuments.find((doc) => doc.id === 5) || {
      id: 5,
      title: "Code du Travail Ivoirien (2015)",
      officialSource: "Loi n° 2015-532 du 20 juillet 2015",
      description: "Code régissant les relations individuelles et collectives de travail en République de Côte d’Ivoire.",
    },
    legalDocuments.find((doc) => doc.id === 45) || {
      id: 45,
      title: "Code de Prévoyance Sociale",
      officialSource: "Loi n° 99-477 du 2 août 1999",
      description: "Règles relatives au régime général de sécurité sociale, pensions de retraite, prestations familiales et AT/MP.",
    },
    legalDocuments.find((doc) => doc.id === 6) || {
      id: 6,
      title: "Convention Collective Interprofessionnelle",
      officialSource: "Convention du 19 juillet 1977",
      description: "Barèmes des préavis conventionnels, classifications professionnelles et indemnités de licenciement.",
    },
    legalDocuments.find((doc) => doc.id === 42 || doc.id === 39) || {
      id: 39,
      title: "Décret n° 2017-210 (Indemnité de Licenciement)",
      officialSource: "Décret n° 2017-210 du 30 mars 2017",
      description: "Modalités de calcul par tranches d'ancienneté (30%, 35%, 40%) et de départ à la retraite.",
    },
  ];

  // Catalogue des cartes de la section Latest (mix équilibré et dynamique)
  const allLatestCards = useMemo<LatestCardItem[]>(() => {
    return [
      {
        id: "doc-code-travail",
        category: "textes",
        domain: "travail",
        badge: "LOI 2015-532",
        tag: "Code officiel",
        title: "Code du Travail Ivoirien",
        subtitle: "Loi n° 2015-532 régissant les contrats et conditions de travail",
        summary: "400 articles codifiés fixant le cadre des relations individuelles et collectives en Côte d'Ivoire.",
        ref: "Journal Officiel",
        href: "/textes/5",
        actionLabel: "Consulter le code",
      },
      {
        id: "tool-indemnites",
        category: "outils",
        domain: "procedure",
        badge: "SIMULATEUR",
        tag: "Calcul officiel",
        title: "Simulateur d'Indemnités de Licenciement",
        subtitle: "Barèmes légaux 30%, 35%, 40% et préavis conventionnel",
        summary: "Estimez avec précision vos indemnités légales et congés payés selon le Code du travail ivoirien.",
        ref: "Art. 18 & Décret 2017",
        href: "/outils#simulateur",
        actionLabel: "Lancer le calcul",
      },
      {
        id: "analysis-cdd",
        category: "analyses",
        domain: "travail",
        badge: "DOCTRINE",
        tag: "Contrats de travail",
        title: "Réforme du Code du Travail : Ce qui change pour les CDD",
        subtitle: "Analyse approfondie des nouvelles conditions de renouvellement",
        summary: "Limites légales de durée, cas d'interdiction et requalification prud'homale immédiate en CDI.",
        ref: "Note d'expert",
        href: "/analyses/1",
        actionLabel: "Lire l'analyse",
      },
      {
        id: "doc-prevoyance",
        category: "textes",
        domain: "prevoyance",
        badge: "LOI 99-477",
        tag: "Sécurité sociale",
        title: "Code de Prévoyance Sociale (CNPS)",
        subtitle: "Pensions de retraite, prestations familiales et risques professionnels",
        summary: "Régime général de la CNPS, obligations déclaratives et taux de cotisations patronales obligatoires.",
        ref: "Régime Général",
        href: "/textes/45",
        actionLabel: "Consulter la loi",
      },
      {
        id: "tool-cnps",
        category: "outils",
        domain: "prevoyance",
        badge: "SIMULATEUR",
        tag: "RH & Paie",
        title: "Simulateur Cotisations CNPS & CMU",
        subtitle: "Calcul des retenues salariales et charges patronales ivoiriennes",
        summary: "Application des plafonds officiels (70 000 FCFA prestations familiales, 1 647 315 FCFA retraite).",
        ref: "Barème CNPS 2026",
        href: "/outils#simulateur-cnps",
        actionLabel: "Calculer cotisations",
      },
      {
        id: "analysis-harcelement",
        category: "analyses",
        domain: "procedure",
        badge: "JURISPRUDENCE",
        tag: "Protection salariés",
        title: "Harcèlement au Travail : Les Nouveaux Recours",
        subtitle: "Jurisprudence récente et sanctions encourues par l'employeur",
        summary: "Charge de la preuve, protection des témoins et réparation intégrale du préjudice subi en entreprise.",
        ref: "Cour d'Appel d'Abidjan",
        href: "/analyses/5",
        actionLabel: "Lire l'analyse",
      },
      {
        id: "doc-decret-2017",
        category: "textes",
        domain: "procedure",
        badge: "DÉCRET 2017",
        tag: "Rupture contractuelle",
        title: "Décret Fixant l'Indemnité de Licenciement",
        subtitle: "Barème officiel progressif par tranches d'ancienneté",
        summary: "Modalités d'application du Décret n° 2017-210 du 30 mars 2017 en cas de licenciement et de retraite.",
        ref: "Décret n° 2017-210",
        href: "/textes/39",
        actionLabel: "Consulter le décret",
      },
      {
        id: "doc-convention-coll",
        category: "textes",
        domain: "travail",
        badge: "CONVENTION",
        tag: "CCN 1977",
        title: "Convention Collective Interprofessionnelle",
        subtitle: "Grilles de préavis conventionnel et classifications professionnelles",
        summary: "Accords paritaires régissant les entreprises du secteur privé en République de Côte d'Ivoire.",
        ref: "Accord National",
        href: "/textes/6",
        actionLabel: "Consulter la convention",
      },
      {
        id: "tool-modele-cdi",
        category: "outils",
        domain: "travail",
        badge: "MODÈLE TYPE",
        tag: "Contrat RH",
        title: "Modèle de Contrat de Travail CDI",
        subtitle: "Trame juridique conforme avec clause de période d'essai",
        summary: "Clauses types personnalisables incluant obligations de loyauté, rémunération et préavis légal.",
        ref: "Code du Travail CI",
        href: "/modeles",
        actionLabel: "Accéder au modèle",
      },
    ];
  }, []);

  // Filtrage combiné par onglet (Latest, Textes, Analyses, Outils) et par Domaine
  const filteredLatestCards = useMemo(() => {
    let list = allLatestCards;

    if (latestTab !== "latest") {
      list = list.filter((item) => item.category === latestTab);
    }

    if (selectedDomain !== "all") {
      list = list.filter((item) => item.domain === selectedDomain);
    }

    // En mode Latest, afficher les 6 premières cartes phares
    return latestTab === "latest" && selectedDomain === "all" ? list.slice(0, 6) : list;
  }, [allLatestCards, latestTab, selectedDomain]);

  return (
    <div className={styles.wrapper}>
      {/* 1. SOCIALEG EXPLORER (4 COLONNES AVEC EFFET DIMMING SUR HOVER) */}
      <section className="socialeg-explorer" aria-labelledby="socialeg-explorer-title">
        <h2 id="socialeg-explorer-title" className="sr-only">
          Explorer Socialeg
        </h2>
        <div className="socialeg-explorer__grid">
          {/* COLONNE 1 : DOMAINES JURIDIQUES ISSUS DE LA BDD */}
          <section className="socialeg-explorer__column" aria-label="Domaines juridiques">
            <h2>
              <span>Domaines</span>
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
                <path d="M3 10h12.996M9.734 3.679 15.632 10l-5.898 6.318" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </h2>
            <div className="socialeg-explorer__items">
              {domains.length > 0 ? (
                domains.map((domain) => (
                  <Link
                    key={domain.id}
                    className="socialeg-explorer__item"
                    href={`/textes?domain=${domain.slugId}`}
                    title={domain.description || domain.name}
                  >
                    <span className="socialeg-explorer__item-title">{domain.name}</span>
                  </Link>
                ))
              ) : (
                <>
                  <Link className="socialeg-explorer__item" href="/textes?domain=travail">
                    <span className="socialeg-explorer__item-title">Travail</span>
                  </Link>
                  <Link className="socialeg-explorer__item" href="/textes?domain=prevoyance">
                    <span className="socialeg-explorer__item-title">Prévoyance</span>
                  </Link>
                </>
              )}
              <Link className="socialeg-explorer__item" href="/textes">
                <span className="socialeg-explorer__item-title">Hygiène &amp; Sécurité</span>
              </Link>
              <Link className="socialeg-explorer__item" href="/textes">
                <span className="socialeg-explorer__item-title">Relations collectives</span>
              </Link>
            </div>
          </section>

          {/* COLONNE 2 : ANALYSES & DOCTRINES ISSUES DE LA BDD */}
          <section className="socialeg-explorer__column" aria-label="Analyses & Décryptages">
            <h2>
              <span>Analyses</span>
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
                <path d="M3 10h12.996M9.734 3.679 15.632 10l-5.898 6.318" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </h2>
            <div className="socialeg-explorer__items">
              {analyses.length > 0 ? (
                analyses.slice(0, 4).map((analysis) => (
                  <Link
                    key={analysis.id}
                    className="socialeg-explorer__item"
                    href={`/analyses/${analysis.id}`}
                    title={analysis.title}
                  >
                    <span
                      className="socialeg-explorer__item-title"
                      style={{
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                        display: "block",
                      }}
                    >
                      {analysis.title}
                    </span>
                  </Link>
                ))
              ) : (
                <>
                  <Link className="socialeg-explorer__item" href="/analyses">
                    <span className="socialeg-explorer__item-title">Harcèlement au Travail</span>
                  </Link>
                  <Link className="socialeg-explorer__item" href="/analyses">
                    <span className="socialeg-explorer__item-title">Licenciement Économique</span>
                  </Link>
                  <Link className="socialeg-explorer__item" href="/analyses">
                    <span className="socialeg-explorer__item-title">Réforme CDD ivoiriens</span>
                  </Link>
                  <Link className="socialeg-explorer__item" href="/analyses">
                    <span className="socialeg-explorer__item-title">Conventions Portuaires</span>
                  </Link>
                </>
              )}
            </div>
          </section>

          {/* COLONNE 3 : OUTILS & SIMULATEURS */}
          <section className="socialeg-explorer__column" aria-label="Outils & Simulateurs">
            <h2>
              <span>Outils</span>
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
                <path d="M3 10h12.996M9.734 3.679 15.632 10l-5.898 6.318" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </h2>
            <div className="socialeg-explorer__items">
              <Link className="socialeg-explorer__item" href="/outils#simulateur">
                <span className="socialeg-explorer__item-title">Indemnités Licenciement</span>
              </Link>
              <Link className="socialeg-explorer__item" href="/outils#simulateur-cnps">
                <span className="socialeg-explorer__item-title">Cotisations CNPS &amp; CMU</span>
              </Link>
              <Link className="socialeg-explorer__item" href="/outils">
                <span className="socialeg-explorer__item-title">Congés payés (2,2 j/m)</span>
              </Link>
              <Link className="socialeg-explorer__item" href="/outils">
                <span className="socialeg-explorer__item-title">Durées de préavis</span>
              </Link>
            </div>
          </section>

          {/* COLONNE 4 : MODÈLES & TRAMES RH */}
          <section className="socialeg-explorer__column" aria-label="Modèles & Trames RH">
            <h2>
              <span>Modèles</span>
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
                <path d="M3 10h12.996M9.734 3.679 15.632 10l-5.898 6.318" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </h2>
            <div className="socialeg-explorer__items">
              <Link className="socialeg-explorer__item" href="/modeles">
                <span className="socialeg-explorer__item-title">Trame CDI Ivoirien</span>
              </Link>
              <Link className="socialeg-explorer__item" href="/modeles">
                <span className="socialeg-explorer__item-title">Modèle CDD terme précis</span>
              </Link>
              <Link className="socialeg-explorer__item" href="/modeles">
                <span className="socialeg-explorer__item-title">Lettre de licenciement</span>
              </Link>
              <Link className="socialeg-explorer__item" href="/modeles">
                <span className="socialeg-explorer__item-title">Règlement intérieur</span>
              </Link>
            </div>
          </section>
        </div>
      </section>

      {/* NOUVELLES SECTIONS LATEST & FLASH (INSPIRÉES EXACTEMENT DE MOBBIN DISCOVER SITES) */}
      <section className={styles.latestContainer} aria-label="Dernières parutions & Flash info">
        {/* BANDEAU FLASH INFO */}
        <div className={styles.flashBanner}>
          <div className={styles.flashContent}>
            <span className={styles.flashBadge}>FLASH</span>
            <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {flashNews.title} —{" "}
              <Link href={`/actualites/${flashNews.id}`} className={styles.flashLink}>
                Consulter la note officielle
              </Link>
            </span>
          </div>

          <Link href="/actualites" className={styles.flashAllLink}>
            <span>Toutes les actualités</span>
            <svg width="14" height="14" viewBox="0 0 20 20" fill="none">
              <path
                d="M4 10h12M11 5l5 5-5 5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>

        {/* BARRE DE FILTRES ET ONGLETS (LATEST, TEXTES, ANALYSES, OUTILS) */}
        <div className={styles.filterBar}>
          <nav aria-label="Catégories des dernières parutions" className={styles.tabs}>
            <button
              type="button"
              onClick={() => setLatestTab("latest")}
              className={`${styles.tabButton} ${latestTab === "latest" ? styles.tabButtonActive : ""}`}
            >
              Latest
            </button>
            <button
              type="button"
              onClick={() => setLatestTab("textes")}
              className={`${styles.tabButton} ${latestTab === "textes" ? styles.tabButtonActive : ""}`}
            >
              Textes récents
            </button>
            <button
              type="button"
              onClick={() => setLatestTab("analyses")}
              className={`${styles.tabButton} ${latestTab === "analyses" ? styles.tabButtonActive : ""}`}
            >
              Analyses &amp; Décryptages
            </button>
            <button
              type="button"
              onClick={() => setLatestTab("outils")}
              className={`${styles.tabButton} ${latestTab === "outils" ? styles.tabButtonActive : ""}`}
            >
              Outils &amp; Simulateurs
            </button>
          </nav>

          <button
            type="button"
            onClick={() => setShowFilterPills((prev) => !prev)}
            className={styles.filterTrigger}
            aria-expanded={showFilterPills}
          >
            <FilterIcon />
            <span>Filtrer</span>
          </button>
        </div>

        {/* TIROIR DE FILTRES THÉMATIQUES OPTIONNEL */}
        {showFilterPills && (
          <div className={styles.filterPills} role="group" aria-label="Filtrer par grand domaine">
            <button
              type="button"
              className={`${styles.filterPill} ${selectedDomain === "all" ? styles.filterPillActive : ""}`}
              onClick={() => setSelectedDomain("all")}
            >
              Tous les domaines
            </button>
            <button
              type="button"
              className={`${styles.filterPill} ${selectedDomain === "travail" ? styles.filterPillActive : ""}`}
              onClick={() => setSelectedDomain("travail")}
            >
              Droit du Travail
            </button>
            <button
              type="button"
              className={`${styles.filterPill} ${selectedDomain === "prevoyance" ? styles.filterPillActive : ""}`}
              onClick={() => setSelectedDomain("prevoyance")}
            >
              Prévoyance &amp; CNPS
            </button>
            <button
              type="button"
              className={`${styles.filterPill} ${selectedDomain === "procedure" ? styles.filterPillActive : ""}`}
              onClick={() => setSelectedDomain("procedure")}
            >
              Procédures &amp; Rupture
            </button>
          </div>
        )}

        {/* GRILLE DES CARTES LATEST */}
        <div className={styles.cardsGrid}>
          {filteredLatestCards.map((item) => (
            <article key={item.id} className={styles.card}>
              <Link href={item.href} className="absolute inset-0 z-10" aria-label={item.title}>
                <span className="sr-only">{item.title}</span>
              </Link>

              {/* Cadre de prévisualisation visuelle type Mobbin */}
              <div className={styles.previewFrame}>
                <div className={styles.previewTop}>
                  <span className={styles.previewBadge}>{item.badge}</span>
                  <span className={styles.previewTag}>{item.tag}</span>
                </div>

                <div className={styles.previewContent}>
                  <h3 className={styles.previewTitle}>{item.title}</h3>
                  <p className={styles.previewSummary}>{item.summary}</p>
                </div>

                <div className={styles.previewBottom}>
                  <span className={styles.actionLink}>
                    <span>{item.actionLabel}</span>
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 20 20"
                      fill="none"
                      className={styles.actionArrow}
                    >
                      <path
                        d="M3 10h13M10.5 4.5 16 10l-5.5 5.5"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span className={styles.previewRef}>{item.ref}</span>
                </div>
              </div>

              {/* Titre et sous-titre sous la carte */}
              <div className={styles.cardMeta}>
                <h4 className={styles.metaTitle}>{item.title}</h4>
                <p className={styles.metaSubtitle}>{item.subtitle}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 2. SOCIALEG SHOWCASE / BIBLIOTHÈQUE INTERACTIVE AVEC DONNÉES PERTINENTES */}
      <section className="socialeg-showcase" aria-labelledby="socialeg-showcase-title">
        <div className="socialeg-showcase__grid">
          {/* SIDEBAR AVEC SÉLECTION DES ONGLETS */}
          <div className="socialeg-showcase__sidebar">
            <div className="socialeg-showcase__intro">
              <h2 id="socialeg-showcase-title">Le droit social, organisé pour passer à l’action.</h2>
              <p className="socialeg-showcase__intro-mobile">
                Actualités, textes officiels, simulateurs interactifs et prestations expertes au même endroit.
              </p>
            </div>

            <ul className="socialeg-showcase__topics">
              {showcaseTopics.map((topic) => (
                <li
                  key={topic.id}
                  data-socialeg-showcase-topic-item={topic.id}
                  data-active={activeTopic === topic.id}
                >
                  <button
                    type="button"
                    onClick={() => setActiveTopic(topic.id)}
                    aria-expanded={activeTopic === topic.id}
                    data-socialeg-showcase-topic-button={topic.id}
                  >
                    {topic.title}
                  </button>
                  <div
                    className="socialeg-showcase__topic-description"
                    aria-hidden={activeTopic !== topic.id}
                  >
                    <p>{topic.description}</p>
                  </div>
                </li>
              ))}
            </ul>

            <p className="socialeg-showcase__intro-desktop">
              Actualités, textes officiels, simulateurs interactifs et prestations expertes au même endroit.
            </p>
          </div>

          {/* PANNEAUX DE CONTENUS INTERACTIFS */}
          <div className="socialeg-showcase__panels">
            {/* PANNEAU 1 : ACTUALITÉS EN CONTINU ISSUES DE LA BASE */}
            {activeTopic === "actualites" && (
              <article className="socialeg-showcase__panel-wrap">
                <div className="socialeg-showcase__panel socialeg-showcase__panel--news">
                  <div className="socialeg-showcase__panel-heading">
                    <div>
                      <span>Veille réglementaire ivoirienne</span>
                      <h3>Les dernières actualités du droit social</h3>
                    </div>
                    <span className="socialeg-showcase__live-dot">En direct</span>
                  </div>

                  <div className="socialeg-showcase__news-feed" role="feed">
                    {news.length > 0 ? (
                      news.slice(0, 3).map((item) => (
                        <Link
                          key={item.id}
                          className="socialeg-showcase__news-card"
                          href={`/actualites/${item.id}`}
                        >
                          <div className="socialeg-showcase__news-meta">
                            <span>{item.category || "Actualité"}</span>
                            <time>{formatContentDate(item.publishDate) || "Récemment"}</time>
                          </div>
                          <h4>{item.title}</h4>
                          <p>{item.excerpt || "Consultez les détails et implications pratiques de cette publication officielle."}</p>
                        </Link>
                      ))
                    ) : (
                      <p className="socialeg-showcase__empty">Aucune actualité disponible pour le moment.</p>
                    )}
                  </div>

                  <div className="socialeg-showcase__panel-footer">
                    <Link href="/actualites">Consulter le fil complet des actualités →</Link>
                  </div>
                </div>
              </article>
            )}

            {/* PANNEAU 2 : TEXTES OFFICIELS ISSUS DE LA BASE */}
            {activeTopic === "textes" && (
              <article className="socialeg-showcase__panel-wrap">
                <div className="socialeg-showcase__panel socialeg-showcase__panel--texts">
                  <div className="socialeg-showcase__panel-heading">
                    <div>
                      <span>Corpus juridique ivoirien</span>
                      <h3>Les textes fondamentaux du droit social</h3>
                    </div>
                    <Link href="/textes" className="socialeg-showcase__view-all">
                      Voir les {legalDocuments.length || 47} textes
                    </Link>
                  </div>

                  <div className="socialeg-showcase__texts-grid">
                    {primaryTexts.map((doc) => (
                      <Link key={doc.id} className="socialeg-showcase__text-card" href={`/textes/${doc.id}`}>
                        <span className="socialeg-showcase__doc-badge">{doc.officialSource || "République de Côte d'Ivoire"}</span>
                        <h4>{doc.title}</h4>
                        <p>{doc.description}</p>
                        <span className="socialeg-showcase__card-action">Lire le texte intégral →</span>
                      </Link>
                    ))}
                  </div>

                  <div className="socialeg-showcase__panel-footer">
                    <Link href="/textes">Explorer l’ensemble des codes, lois et conventions →</Link>
                  </div>
                </div>
              </article>
            )}

            {/* PANNEAU 3 : OUTILS PRATIQUES & SIMULATEURS */}
            {activeTopic === "outils" && (
              <article className="socialeg-showcase__panel-wrap">
                <div className="socialeg-showcase__panel socialeg-showcase__panel--tools">
                  <div className="socialeg-showcase__panel-heading">
                    <div>
                      <span>Outils de décision &amp; simulation</span>
                      <h3>Simulateurs et Repères de Calcul RH</h3>
                    </div>
                  </div>

                  <div className="socialeg-showcase__tools-list">
                    <Link href="/outils#simulateur" className={styles.toolCard}>
                      <span>Loi n° 2015-532 • Décret 2017-210</span>
                      <h4>Simulateur d&apos;Indemnités de Licenciement</h4>
                      <p>
                        Calculez vos indemnités légales par tranche (30%, 35%, 40%), vos indemnités compensatrices de préavis et de congés payés.
                      </p>
                      <i>→</i>
                    </Link>

                    <Link href="/outils#simulateur-cnps" className={styles.toolCard}>
                      <span>Régime Général &amp; CMU</span>
                      <h4>Simulateur des Cotisations Sociales CNPS</h4>
                      <p>
                        Estimez les charges patronales et retenues salariales pour les pensions de retraite et prestations familiales selon les plafonds légaux.
                      </p>
                      <i>→</i>
                    </Link>

                    <Link href="/outils" className={styles.toolCard}>
                      <span>Code du Travail — Art. 25.1</span>
                      <h4>Calculateur des Droits aux Congés Payés</h4>
                      <p>
                        Base de 2,2 jours ouvrables par mois effectif, avec majoration d&apos;ancienneté pour les salariés et mères de famille.
                      </p>
                      <i>→</i>
                    </Link>
                  </div>

                  <div className="socialeg-showcase__panel-footer">
                    <Link href="/outils">Accéder à tous les simulateurs et barèmes →</Link>
                  </div>
                </div>
              </article>
            )}

            {/* PANNEAU 4 : ANALYSES & DOCTRINE */}
            {activeTopic === "analyses" && (
              <article className="socialeg-showcase__panel-wrap">
                <div className="socialeg-showcase__panel socialeg-showcase__panel--analyses">
                  <div className="socialeg-showcase__panel-heading">
                    <div>
                      <span>Doctrine &amp; Pratique professionnelle</span>
                      <h3>Dernières analyses des juristes</h3>
                    </div>
                  </div>

                  <div className="socialeg-showcase__analyses-grid">
                    {analyses.length > 0 ? (
                      analyses.slice(0, 4).map((item) => (
                        <Link key={item.id} className="socialeg-showcase__analysis-card" href={`/analyses/${item.id}`}>
                          <span className="socialeg-showcase__analysis-tag">{item.category?.name || "Droit du travail"}</span>
                          <h4>{item.title}</h4>
                          <p>{item.excerpt || "Synthèse des points clés et des recommandations pratiques rédigée par nos experts."}</p>
                          <span className="socialeg-showcase__card-action">Lire l’analyse complète →</span>
                        </Link>
                      ))
                    ) : (
                      <p className="socialeg-showcase__empty">Aucune analyse disponible pour le moment.</p>
                    )}
                  </div>

                  <div className="socialeg-showcase__panel-footer">
                    <Link href="/analyses">Consulter toutes les publications de doctrine →</Link>
                  </div>
                </div>
              </article>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
