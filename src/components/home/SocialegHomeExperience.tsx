"use client";

import { useState } from "react";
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
  resources = [],
}: SocialegHomeExperienceProps) {
  const [activeTopic, setActiveTopic] = useState<ShowcaseTopicId>("actualites");

  // Selection of primary documents for the Showcase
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
                    <span className="socialeg-explorer__item-title" style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", display: "block" }}>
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

          {/* COLONNE 4 : PRESTATIONS JURIDIQUES EN LIGNE */}
          <section className="socialeg-explorer__column" aria-label="Prestations Juridiques">
            <h2>
              <span>Prestations</span>
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
                <path d="M3 10h12.996M9.734 3.679 15.632 10l-5.898 6.318" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </h2>
            <div className="socialeg-explorer__items">
              <Link className="socialeg-explorer__item" href="/services">
                <span className="socialeg-explorer__item-title">14 Prestations juridiques</span>
              </Link>
              <Link className="socialeg-explorer__item" href="/demande?service=TRAV-01">
                <span className="socialeg-explorer__item-title">Contrats de travail</span>
              </Link>
              <Link className="socialeg-explorer__item" href="/demande?service=TRAV-05">
                <span className="socialeg-explorer__item-title">Certification de décompte</span>
              </Link>
              <Link className="socialeg-explorer__item" href="/demande?service=PREV-01">
                <span className="socialeg-explorer__item-title">Conformité CNPS</span>
              </Link>
            </div>
          </section>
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
                      <div style={{ padding: "2rem", color: "#64748b" }}>
                        Chargement des actualités officielles...
                      </div>
                    )}
                  </div>

                  <div style={{ marginTop: "1rem", paddingTop: "1rem", borderTop: "1px solid #f1f5f9" }}>
                    <Link
                      href="/actualites"
                      style={{ fontSize: "13px", fontWeight: 600, color: "#16a34a", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "6px" }}
                    >
                      Consulter l&apos;ensemble des actualités et réformes ({news.length} publiées) →
                    </Link>
                  </div>
                </div>
              </article>
            )}

            {/* PANNEAU 2 : TEXTES ET CODES OFFICIELS ISSUS DE LA BASE */}
            {activeTopic === "textes" && (
              <article className="socialeg-showcase__panel-wrap">
                <div className="socialeg-showcase__panel socialeg-showcase__panel--domains">
                  <div className="socialeg-showcase__panel-heading">
                    <div>
                      <span>Bibliothèque juridique ({legalDocuments.length || 47} textes vérifiés)</span>
                      <h3>Textes et Codes officiels de Côte d’Ivoire</h3>
                    </div>
                  </div>

                  <div className="socialeg-showcase__domain-grid">
                    {primaryTexts.map((doc, idx) => (
                      <Link
                        key={doc.id}
                        className="socialeg-showcase__domain-card"
                        href={`/textes/${doc.id}`}
                      >
                        <span>0{idx + 1}</span>
                        <h4>{doc.title}</h4>
                        <p>{doc.officialSource || doc.description || "Texte législatif de référence en Côte d’Ivoire."}</p>
                        <strong>Consulter les articles <i aria-hidden="true">→</i></strong>
                      </Link>
                    ))}
                  </div>

                  <div style={{ marginTop: "1.25rem", paddingTop: "1rem", borderTop: "1px solid #f1f5f9" }}>
                    <Link
                      href="/textes"
                      style={{ fontSize: "13px", fontWeight: 600, color: "#16a34a", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "6px" }}
                    >
                      Explorer les {legalDocuments.length || 47} textes, décrets et conventions collectives →
                    </Link>
                  </div>
                </div>
              </article>
            )}

            {/* PANNEAU 3 : OUTILS ET SIMULATEURS */}
            {activeTopic === "outils" && (
              <article className="socialeg-showcase__panel-wrap">
                <div className="socialeg-showcase__panel socialeg-showcase__panel--tools">
                  <div className="socialeg-showcase__panel-heading">
                    <div>
                      <span>Pour les RH, juristes, employeurs &amp; salariés</span>
                      <h3>Simulateurs interactifs aux normes officielles ivoiriennes</h3>
                    </div>
                  </div>

                  <div className="socialeg-showcase__tool-grid">
                    <Link href="/outils#simulateur" className={styles.toolCard}>
                      <span>Loi n° 2015-532 &amp; Décret 2017-210</span>
                      <h4>Simulateur d’Indemnités de Licenciement</h4>
                      <p>
                        Calcul instantané de l’indemnité légale de rupture par tranche (30%, 35%, 40%),
                        préavis conventionnel et congés acquis (2,2 j/m) avec possibilité de charger le cas pratique officiel.
                      </p>
                      <i aria-hidden="true">↗</i>
                    </Link>

                    <Link href="/outils#simulateur-cnps" className={styles.toolCard}>
                      <span>Code de Prévoyance Sociale (Loi 99-477)</span>
                      <h4>Simulateur Cotisations CNPS &amp; CMU</h4>
                      <p>
                        Décomposition des charges patronales (Prestations Familiales 5,75%, Accidents du Travail 2 à 5%, Retraite 7,7%) et retenues salariales (Retraite 6,3%, CMU 1 000 F).
                      </p>
                      <i aria-hidden="true">↗</i>
                    </Link>
                  </div>

                  {resources.length > 0 && (
                    <div style={{ marginTop: "1rem", paddingTop: "0.75rem", borderTop: "1px solid #f1f5f9" }}>
                      <Link
                        href="/ressources"
                        style={{ fontSize: "13px", fontWeight: 600, color: "#16a34a", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "6px" }}
                      >
                        Consulter les guides pratiques et fiches réflexes ({resources.length} fiches) →
                      </Link>
                    </div>
                  )}
                </div>
              </article>
            )}

            {/* PANNEAU 4 : ANALYSES & DÉCRYPTAGES DOCTRINAUX ISSUS DE LA BASE */}
            {activeTopic === "analyses" && (
              <article className="socialeg-showcase__panel-wrap">
                <div className="socialeg-showcase__panel socialeg-showcase__panel--analyses">
                  <div className="socialeg-showcase__panel-heading">
                    <div>
                      <span>Doctrine et jurisprudence ({analyses.length} publications)</span>
                      <h3>Notes d’analyse et cas pratiques de nos experts</h3>
                    </div>
                  </div>

                  <div className="socialeg-showcase__analysis-list">
                    {analyses.length > 0 ? (
                      analyses.slice(0, 3).map((analysis, index) => (
                        <Link
                          key={analysis.id}
                          href={`/analyses/${analysis.id}`}
                        >
                          <span>0{index + 1}</span>
                          <div>
                            <h4>{analysis.title}</h4>
                            <p>{analysis.excerpt || "Note de synthèse et analyse d'impact sur le droit social ivoirien."}</p>
                            <div style={{ display: "flex", gap: "8px", marginTop: "4px", fontSize: "11px", color: "#64748b" }}>
                              {analysis.category?.name && <span>🏷️ {analysis.category.name}</span>}
                              {analysis.readingTimeMinutes && <span>⏱️ {analysis.readingTimeMinutes} min de lecture</span>}
                            </div>
                          </div>
                          <i aria-hidden="true">↗</i>
                        </Link>
                      ))
                    ) : (
                      <div style={{ padding: "2rem", color: "#64748b" }}>
                        Chargement des analyses juridiques...
                      </div>
                    )}
                  </div>

                  <div style={{ marginTop: "1.25rem", paddingTop: "1rem", borderTop: "1px solid #f1f5f9" }}>
                    <Link
                      href="/analyses"
                      style={{ fontSize: "13px", fontWeight: 600, color: "#16a34a", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "6px" }}
                    >
                      Parcourir toutes les analyses doctrinales ({analyses.length} disponibles) →
                    </Link>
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
