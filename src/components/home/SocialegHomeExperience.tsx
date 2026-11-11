"use client";

import { useState } from "react";
import Link from "next/link";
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

export function SocialegHomeExperience() {
  const [activeTopic, setActiveTopic] = useState<ShowcaseTopicId>("actualites");

  return (
    <div className={styles.wrapper}>
      {/* 1. SOCIALEG EXPLORER (4 COLONNES AVEC EFFET DIMMING SUR HOVER) */}
      <section className="socialeg-explorer" aria-labelledby="socialeg-explorer-title">
        <h2 id="socialeg-explorer-title" className="sr-only">
          Explorer Socialeg
        </h2>
        <div className="socialeg-explorer__grid">
          {/* COLONNE DOMAINES */}
          <section className="socialeg-explorer__column" aria-label="Domaines juridiques">
            <h2>
              <span>Domaines</span>
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
                <path d="M3 10h12.996M9.734 3.679 15.632 10l-5.898 6.318" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </h2>
            <div className="socialeg-explorer__items">
              <Link className="socialeg-explorer__item" href="/textes">
                <span className="socialeg-explorer__item-title">Droit du travail</span>
              </Link>
              <Link className="socialeg-explorer__item" href="/textes">
                <span className="socialeg-explorer__item-title">Prévoyance Sociale (CNPS)</span>
              </Link>
              <Link className="socialeg-explorer__item" href="/textes">
                <span className="socialeg-explorer__item-title">Hygiène &amp; Sécurité</span>
              </Link>
              <Link className="socialeg-explorer__item" href="/textes">
                <span className="socialeg-explorer__item-title">Relations collectives</span>
              </Link>
            </div>
          </section>

          {/* COLONNE ANALYSES */}
          <section className="socialeg-explorer__column" aria-label="Analyses & Décryptages">
            <h2>
              <span>Analyses</span>
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
                <path d="M3 10h12.996M9.734 3.679 15.632 10l-5.898 6.318" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </h2>
            <div className="socialeg-explorer__items">
              <Link className="socialeg-explorer__item" href="/analyses">
                <span className="socialeg-explorer__item-title">Décryptages réformes</span>
              </Link>
              <Link className="socialeg-explorer__item" href="/analyses">
                <span className="socialeg-explorer__item-title">Jurisprudence sociale</span>
              </Link>
              <Link className="socialeg-explorer__item" href="/analyses">
                <span className="socialeg-explorer__item-title">Rupture du contrat</span>
              </Link>
              <Link className="socialeg-explorer__item" href="/analyses">
                <span className="socialeg-explorer__item-title">Obligations patronales</span>
              </Link>
            </div>
          </section>

          {/* COLONNE OUTILS */}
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

          {/* COLONNE PRESTATIONS */}
          <section className="socialeg-explorer__column" aria-label="Prestations Juridiques">
            <h2>
              <span>Prestations</span>
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
                <path d="M3 10h12.996M9.734 3.679 15.632 10l-5.898 6.318" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </h2>
            <div className="socialeg-explorer__items">
              <Link className="socialeg-explorer__item" href="/services">
                <span className="socialeg-explorer__item-title">14 Services juridiques</span>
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

      {/* 2. SOCIALEG SHOWCASE / BIBLIOTHÈQUE INTERACTIVE */}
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
            {activeTopic === "actualites" && (
              <article className="socialeg-showcase__panel-wrap">
                <div className="socialeg-showcase__panel socialeg-showcase__panel--news">
                  <div className="socialeg-showcase__panel-heading">
                    <div>
                      <span>Veille réglementaire ivoirienne</span>
                      <h3>Les dernières actualités du droit social</h3>
                    </div>
                    <span className="socialeg-showcase__live-dot">En continu</span>
                  </div>

                  <div className="socialeg-showcase__news-feed" role="feed">
                    <Link className="socialeg-showcase__news-card" href="/actualites">
                      <div className="socialeg-showcase__news-meta">
                        <span>Réforme Travail</span>
                        <time>Novembre 2026</time>
                      </div>
                      <h4>Décret n° 2024-902 relatif aux obligations générales des employeurs</h4>
                      <p>
                        Précisions sur les affichages obligatoires, la tenue du registre d’employeur et les nouvelles modalités de déclaration des effectifs.
                      </p>
                    </Link>

                    <Link className="socialeg-showcase__news-card" href="/actualites">
                      <div className="socialeg-showcase__news-meta">
                        <span>Prévoyance CNPS</span>
                        <time>Octobre 2026</time>
                      </div>
                      <h4>Campagne de fiabilisation des immatriculations CMU et déclarations CNPS</h4>
                      <p>
                        Rappel sur l’assiette de cotisation, les plafonds de 70 000 FCFA pour les prestations familiales et la retenue de 6,3% pour la retraite.
                      </p>
                    </Link>

                    <Link className="socialeg-showcase__news-card" href="/actualites">
                      <div className="socialeg-showcase__news-meta">
                        <span>Jurisprudence</span>
                        <time>Septembre 2026</time>
                      </div>
                      <h4>Cour d’Appel d’Abidjan : Décompte des congés payés et préavis pour rupture abusive</h4>
                      <p>
                        Application stricte du ratio de 2,2 jours par mois effectif et encadrement des dommages-intérêts dans la limite de 20 mois.
                      </p>
                    </Link>
                  </div>
                </div>
              </article>
            )}

            {activeTopic === "textes" && (
              <article className="socialeg-showcase__panel-wrap">
                <div className="socialeg-showcase__panel socialeg-showcase__panel--domains">
                  <div className="socialeg-showcase__panel-heading">
                    <div>
                      <span>Bibliothèque juridique</span>
                      <h3>Textes et Codes officiels de Côte d’Ivoire</h3>
                    </div>
                  </div>

                  <div className="socialeg-showcase__domain-grid">
                    <Link className="socialeg-showcase__domain-card" href="/textes/5">
                      <span>01</span>
                      <h4>Code du Travail Ivoirien</h4>
                      <p>Loi n° 2015-532 du 20 juillet 2015 portant Code du travail en République de Côte d’Ivoire.</p>
                      <strong>Consulter les articles <i aria-hidden="true">→</i></strong>
                    </Link>

                    <Link className="socialeg-showcase__domain-card" href="/textes/45">
                      <span>02</span>
                      <h4>Code de Prévoyance Sociale</h4>
                      <p>Loi n° 99-477 régissant la CNPS, la retraite des travailleurs, les prestations familiales et accidents.</p>
                      <strong>Consulter les articles <i aria-hidden="true">→</i></strong>
                    </Link>

                    <Link className="socialeg-showcase__domain-card" href="/textes/6">
                      <span>03</span>
                      <h4>Convention Collective Interprofessionnelle</h4>
                      <p>Convention du 19 juillet 1977 fixant les barèmes de préavis, classifications et indemnités conventionnelles.</p>
                      <strong>Consulter les articles <i aria-hidden="true">→</i></strong>
                    </Link>

                    <Link className="socialeg-showcase__domain-card" href="/textes/39">
                      <span>04</span>
                      <h4>Décrets d’application (96-200 / 96-201 / 2017-210)</h4>
                      <p>Règles précises de calcul de l’indemnité de licenciement par tranche (30%, 35%, 40%) et départ retraite.</p>
                      <strong>Consulter les articles <i aria-hidden="true">→</i></strong>
                    </Link>
                  </div>
                </div>
              </article>
            )}

            {activeTopic === "outils" && (
              <article className="socialeg-showcase__panel-wrap">
                <div className="socialeg-showcase__panel socialeg-showcase__panel--tools">
                  <div className="socialeg-showcase__panel-heading">
                    <div>
                      <span>Pour les RH, juristes &amp; salariés</span>
                      <h3>Simulateurs interactifs aux normes officielles</h3>
                    </div>
                  </div>

                  <div className="socialeg-showcase__tool-grid">
                    <Link href="/outils#simulateur" className={styles.toolCard}>
                      <span>Loi 2015-532 &amp; Décrets</span>
                      <h4>Simulateur d’Indemnités de Rupture</h4>
                      <p>
                        Calcul instantané de l’indemnité légale de licenciement (tranches 30%, 35%, 40%),
                        préavis conventionnel, congés acquis (2,2 j/m) et cas pratique certifiable.
                      </p>
                      <i aria-hidden="true">↗</i>
                    </Link>

                    <Link href="/outils#simulateur-cnps" className={styles.toolCard}>
                      <span>Code de Prévoyance Sociale</span>
                      <h4>Simulateur Cotisations CNPS &amp; CMU</h4>
                      <p>
                        Décomposition des charges patronales (PF 5,75%, AT/MP 2 à 5%, Retraite 7,7%) et retenues salariales (Retraite 6,3%, CMU 1 000 F).
                      </p>
                      <i aria-hidden="true">↗</i>
                    </Link>
                  </div>
                </div>
              </article>
            )}

            {activeTopic === "analyses" && (
              <article className="socialeg-showcase__panel-wrap">
                <div className="socialeg-showcase__panel socialeg-showcase__panel--analyses">
                  <div className="socialeg-showcase__panel-heading">
                    <div>
                      <span>Regards d’experts</span>
                      <h3>Notes d’analyse et cas pratiques</h3>
                    </div>
                  </div>

                  <div className="socialeg-showcase__analysis-list">
                    <Link href="/analyses">
                      <span>01</span>
                      <div>
                        <h4>Guide pratique du licenciement en Côte d’Ivoire</h4>
                        <p>Procédure disciplinaire, entretien préalable, notification et sécurisation du décompte final.</p>
                      </div>
                      <i aria-hidden="true">↗</i>
                    </Link>

                    <Link href="/analyses">
                      <span>02</span>
                      <div>
                        <h4>Rupture conventionnelle : conditions et homologation</h4>
                        <p>Le formalisme nécessaire pour que l’indemnité transactionnelle ne soit pas requalifiée.</p>
                      </div>
                      <i aria-hidden="true">↗</i>
                    </Link>

                    <Link href="/analyses">
                      <span>03</span>
                      <div>
                        <h4>Contrôle CNPS : les 10 erreurs de déclaration les plus fréquentes</h4>
                        <p>Vérification des assiettes déplafonnées et régularisation des primes non déclarées.</p>
                      </div>
                      <i aria-hidden="true">↗</i>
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

