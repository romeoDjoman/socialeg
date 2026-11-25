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

type MenuTabType = "actualites" | "textes" | "analyses" | "fiches" | "outils";

interface TabMetaData {
  title: string;
  description: string;
}

const tabsMetadata: Record<MenuTabType, TabMetaData> = {
  actualites: {
    title: "Actualités & Veille juridique",
    description: "Suivez en continu l'actualité sociale en Côte d'Ivoire : réformes législatives, arrêts de jurisprudence et publications officielles.",
  },
  textes: {
    title: "Textes officiels & Réglementations",
    description: "Consultez les codes, décrets d'application, ordonnances et conventions collectives nationales régissant le droit du travail ivoirien.",
  },
  analyses: {
    title: "Analyses & Décryptages d'experts",
    description: "Notes de synthèse, éclairages doctrinaux et commentaires de jurisprudence rédigés par des juristes pour sécuriser vos décisions RH.",
  },
  fiches: {
    title: "Fiches pratiques & Procédures RH",
    description: "Guides opérationnels, démarches administratives, barèmes et checklists pour gérer efficacement les relations professionnelles.",
  },
  outils: {
    title: "Simulateurs de calcul & Outils métier",
    description: "Estimez rapidement vos indemnités légales de licenciement, congés payés, durées de préavis et cotisations sociales CNPS/CMU.",
  },
};

interface GridCardItem {
  id: string;
  category: "actualites" | "textes" | "analyses" | "fiches" | "outils";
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
  resources = [],
}: SocialegHomeExperienceProps) {
  const [activeTab, setActiveTab] = useState<MenuTabType>("actualites");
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

  // Cartes d'Actualités Juridiques & Sociales
  const actualitesCards = useMemo<GridCardItem[]>(() => {
    if (news.length > 0) {
      return news.map((item) => {
        const catLower = item.category?.toLowerCase() || "";
        const domain =
          catLower.includes("prevoyance") || catLower.includes("cnps")
            ? "prevoyance"
            : catLower.includes("rupture") || catLower.includes("licenciement")
            ? "procedure"
            : "travail";

        return {
          id: `news-${item.id}`,
          category: "actualites",
          domain,
          badge: item.category?.toUpperCase() || "ACTUALITÉ",
          tag: formatContentDate(item.publishDate) || "Droit Social ivoirien",
          title: item.title,
          subtitle: item.excerpt || "Point d'actualité juridique et réglementaire",
          summary:
            item.excerpt ||
            "Retrouvez les détails et implications de cette publication officielle pour les entreprises et salariés.",
          ref: formatContentDate(item.publishDate) || "Journal Officiel",
          href: `/actualites/${item.id}`,
          actionLabel: "Lire l'actualité",
        };
      });
    }

    return [
      {
        id: "news-flash-pme",
        category: "actualites",
        domain: "procedure",
        badge: "FLASH INFO",
        tag: "10 nov. 2025",
        title: "Code du Travail et PME : Éviter les lourdes sanctions",
        subtitle: "Rappels sur le formalisme strict de la rupture contractuelle",
        summary:
          "Un non-respect des règles de licenciement ou du SMIG peut coûter jusqu'à 36 mois de salaire devant le tribunal.",
        ref: "Alerte Juridique",
        href: "/actualites/5",
        actionLabel: "Lire l'actualité",
      },
      {
        id: "news-reforme-smig",
        category: "actualites",
        domain: "travail",
        badge: "RÉFORME 2024",
        tag: "15 oct. 2025",
        title: "Revalorisation du SMIG à 75 000 FCFA : Contrôles renforcés",
        subtitle: "Obligations d'application immédiate dans toutes les branches",
        summary:
          "L'Inspection du Travail intensifie les vérifications sur les bulletins de paie et les grilles salariales minimales.",
        ref: "Décret Ministériel",
        href: "/actualites",
        actionLabel: "Lire l'actualité",
      },
      {
        id: "news-cnps-rsti",
        category: "actualites",
        domain: "prevoyance",
        badge: "CNPS & SÉCURITÉ SOCIALE",
        tag: "02 oct. 2025",
        title: "Régime des Travailleurs Indépendants : Campagne d'affiliation",
        subtitle: "Nouvelles facilités déclaratives en ligne pour dirigeants et consultants",
        summary:
          "La CNPS ouvre le portail RSTI simplifié pour la couverture maladie et la retraite complémentaire des non-salariés.",
        ref: "Circulaire CNPS",
        href: "/actualites",
        actionLabel: "Lire l'actualité",
      },
      {
        id: "news-jurisprudence-cdd",
        category: "actualites",
        domain: "travail",
        badge: "JURISPRUDENCE",
        tag: "20 sept. 2025",
        title: "Cour d'Appel d'Abidjan : Requalification de CDD successifs",
        subtitle: "Rappel strict de la durée maximale de 2 ans pour les emplois permanents",
        summary:
          "Tout contrat à durée déterminée poursuivi au-delà du terme légal sans écrit se transforme automatiquement en CDI.",
        ref: "Arrêt n° 241/2025",
        href: "/actualites",
        actionLabel: "Lire l'actualité",
      },
      {
        id: "news-cmu-obligatoire",
        category: "actualites",
        domain: "prevoyance",
        badge: "COUVERTURE MALADIE",
        tag: "05 sept. 2025",
        title: "CMU Obligatoire en Entreprise : Attestation exigée aux contrôles",
        subtitle: "Prélèvement de 1 000 FCFA/mois par salarié et preuve d'enrôlement",
        summary:
          "Les employeurs doivent vérifier le numéro d'immatriculation CNAM de chaque collaborateur pour être en conformité.",
        ref: "Décret n° 2023-741",
        href: "/actualites",
        actionLabel: "Lire l'actualité",
      },
      {
        id: "news-teletravail",
        category: "actualites",
        domain: "travail",
        badge: "ORGANISATION DU TRAVAIL",
        tag: "18 août 2025",
        title: "Télétravail et Droit à la Déconnexion en Côte d'Ivoire",
        subtitle: "Cadre légal et clauses indispensables à insérer dans le contrat",
        summary:
          "Guide sur la prise en charge des frais professionnels, la sécurité des données et le temps de repos légal.",
        ref: "Recommandation Patronale",
        href: "/actualites",
        actionLabel: "Lire l'actualité",
      },
    ];
  }, [news]);

  // Cartes de Textes Officiels
  const textesCards = useMemo<GridCardItem[]>(() => {
    if (legalDocuments.length > 0) {
      return legalDocuments.slice(0, 6).map((doc) => {
        const titleLower = doc.title.toLowerCase();
        const domain =
          titleLower.includes("prevoyance") || titleLower.includes("cnps") || titleLower.includes("securite")
            ? "prevoyance"
            : titleLower.includes("licenciement") || titleLower.includes("rupture") || titleLower.includes("decret")
            ? "procedure"
            : "travail";

        return {
          id: `text-${doc.id}`,
          category: "textes",
          domain,
          badge: doc.type?.toUpperCase() || (doc.id === 5 ? "LOI 2015-532" : "TEXTE OFFICIEL"),
          tag: doc.officialSource || "Droit positif",
          title: doc.title,
          subtitle: doc.officialSource || "Texte en vigueur en République de Côte d'Ivoire",
          summary:
            doc.description ||
            "Texte réglementaire fixant les droits et devoirs des employeurs et salariés ivoiriens.",
          ref: doc.officialSource || "Journal Officiel",
          href: `/textes/${doc.id}`,
          actionLabel: "Consulter le texte",
        };
      });
    }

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
        id: "doc-decret-heures",
        category: "textes",
        domain: "travail",
        badge: "DÉCRET",
        tag: "Durée du travail",
        title: "Régime des Heures Supplémentaires",
        subtitle: "Majoration de 15% à 100% selon les tranches horaires",
        summary: "Décret fixant la durée légale à 40 heures hebdomadaires et les barèmes des heures additionnelles.",
        ref: "Art. 21.2 Code Travail",
        href: "/textes",
        actionLabel: "Consulter le texte",
      },
      {
        id: "doc-rsti",
        category: "textes",
        domain: "prevoyance",
        badge: "RÉGIME SPÉCIAL",
        tag: "Indépendants",
        title: "Régime Social des Travailleurs Indépendants (RSTI)",
        subtitle: "Couverture retraite et prévoyance des entrepreneurs",
        summary: "Réglementation de l'affiliation obligatoire des travailleurs non-salariés auprès de la CNPS.",
        ref: "Ordonnance 2019-636",
        href: "/textes",
        actionLabel: "Consulter le texte",
      },
    ];
  }, [legalDocuments]);

  // Cartes d'Analyses Juridiques
  const analysesCards = useMemo<GridCardItem[]>(() => {
    if (analyses.length > 0) {
      return analyses.slice(0, 6).map((item) => ({
        id: `analysis-${item.id}`,
        category: "analyses",
        domain:
          item.category?.name?.toLowerCase().includes("rupture") || item.category?.name?.toLowerCase().includes("licenciement")
            ? "procedure"
            : item.category?.name?.toLowerCase().includes("prevoyance") || item.category?.name?.toLowerCase().includes("cnps")
            ? "prevoyance"
            : "travail",
        badge: item.category?.name?.toUpperCase() || "DOCTRINE",
        tag: item.category?.name || "Analyse juridique",
        title: item.title,
        subtitle: item.excerpt || "Étude approfondie et recommandations pratiques pour RH et juristes",
        summary: item.excerpt || "Consultez la synthèse des points clés rédigée par nos experts en droit social.",
        ref: "Socialeg Doctrine",
        href: `/analyses/${item.id}`,
        actionLabel: "Lire l'analyse",
      }));
    }

    return [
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
        id: "analysis-eco",
        category: "analyses",
        domain: "procedure",
        badge: "PROCÉDURE",
        tag: "Inspection du travail",
        title: "Licenciement pour Motif Économique : La Procédure Stricte",
        subtitle: "Étapes obligatoires, information préalable et critères d'ordre",
        summary: "Consultation des délégués du personnel, visa de l'inspection du travail et calcul des indemnités.",
        ref: "Guide pratique",
        href: "/analyses/9",
        actionLabel: "Lire l'analyse",
      },
      {
        id: "analysis-portuaire",
        category: "analyses",
        domain: "travail",
        badge: "CONVENTION SECTEUR",
        tag: "Dockers & Manutention",
        title: "Conventions Collectives dans le Secteur Portuaire",
        subtitle: "Régime d'embauche, travail de nuit et rémunération spécifique",
        summary: "Règles applicables aux personnels des plateformes logistiques et portuaires d'Abidjan et San-Pédro.",
        ref: "Secteur Maritime",
        href: "/analyses/6",
        actionLabel: "Lire l'analyse",
      },
      {
        id: "analysis-jeunes",
        category: "analyses",
        domain: "travail",
        badge: "FISCALITÉ RH",
        tag: "Incitations à l'emploi",
        title: "L'Emploi des Jeunes : Incitations Fiscales aux Entreprises",
        subtitle: "Exonérations de charges patronales et conventions de stage",
        summary: "Dispositifs légaux en faveur de l'insertion des primo-demandeurs d'emploi en Côte d'Ivoire.",
        ref: "Régime Fiscal & Social",
        href: "/analyses/8",
        actionLabel: "Lire l'analyse",
      },
    ];
  }, [analyses]);

  // Cartes de Fiches Pratiques RH
  const fichesCards = useMemo<GridCardItem[]>(() => {
    if (resources.length > 0) {
      return resources.slice(0, 6).map((res) => ({
        id: `fiche-${res.id}`,
        category: "fiches",
        domain:
          res.title?.toLowerCase().includes("accident") || res.title?.toLowerCase().includes("cnps")
            ? "prevoyance"
            : "travail",
        badge: "FICHE PRATIQUE",
        tag: "Guide expert RH",
        title: res.title,
        subtitle: "Guide méthodologique et démarches pratiques pour RH et salariés",
        summary:
          res.description ||
          "Fiche pratique détaillant la réglementation applicable, les pièces à fournir et les délais légaux.",
        ref: "Pratique RH",
        href: `/outils/${res.id}`,
        actionLabel: "Consulter la fiche",
      }));
    }
    return [
      {
        id: "fiche-accident",
        category: "fiches",
        domain: "prevoyance",
        badge: "FICHE PRATIQUE",
        tag: "Accident & Maladie",
        title: "Déclaration d'Accident du Travail CNPS",
        subtitle: "Procédure d'urgence et déclaration dans les 48 heures",
        summary: "Délai de déclaration, formulaires obligatoires et prise en charge intégrale des soins médicaux par la CNPS.",
        ref: "Régime AT/MP",
        href: "/outils",
        actionLabel: "Consulter la fiche",
      },
      {
        id: "fiche-indemnites-journalieres",
        category: "fiches",
        domain: "prevoyance",
        badge: "FICHE PRATIQUE",
        tag: "Indemnités",
        title: "Calcul des Indemnités Journalières d'Accident",
        subtitle: "Maintien de salaire et quote-part de la CNPS",
        summary: "Règles de calcul pendant la période d'incapacité temporaire de travail selon le Code de Prévoyance Sociale.",
        ref: "Art. 73 Prévoyance",
        href: "/outils",
        actionLabel: "Consulter la fiche",
      },
      {
        id: "fiche-obligations-employeur",
        category: "fiches",
        domain: "travail",
        badge: "FICHE PRATIQUE",
        tag: "Obligations RH",
        title: "Obligations de l'Employeur en Cas d'Accident",
        subtitle: "Mesures conservatoires, premiers secours et registre obligatoire",
        summary: "Prise en charge des premiers soins, transport médicalisé et tenue du registre d'hygiène et sécurité.",
        ref: "Inspection du Travail",
        href: "/outils",
        actionLabel: "Consulter la fiche",
      },
      {
        id: "fiche-jours-feries",
        category: "fiches",
        domain: "travail",
        badge: "FICHE PRATIQUE",
        tag: "Temps de travail",
        title: "Régime Légal des Jours Fériés en Côte d'Ivoire",
        subtitle: "Distinction des jours chômés payés et chômés simples",
        summary: "Règles de rémunération, majorations applicables en cas de travail effectif et repos compensateur.",
        ref: "Code du Travail CI",
        href: "/outils",
        actionLabel: "Consulter la fiche",
      },
    ];
  }, [resources]);

  // Cartes d'Outils & Simulateurs
  const outilsCards = useMemo<GridCardItem[]>(() => {
    return [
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
      {
        id: "tool-conges",
        category: "outils",
        domain: "travail",
        badge: "CALCULATEUR",
        tag: "Congés payés",
        title: "Calculateur des Droits aux Congés Payés",
        subtitle: "Base de 2,2 jours ouvrables par mois effectif",
        summary: "Calcul précis des droits acquis avec majoration d'ancienneté pour les salariés et mères de famille.",
        ref: "Art. 25.1 Code Travail",
        href: "/outils",
        actionLabel: "Estimer les congés",
      },
    ];
  }, []);

  // Sélection de la liste active de cartes selon l'onglet
  const currentTabCards = useMemo(() => {
    let list: GridCardItem[] = [];
    if (activeTab === "actualites") list = actualitesCards;
    else if (activeTab === "textes") list = textesCards;
    else if (activeTab === "analyses") list = analysesCards;
    else if (activeTab === "fiches") list = fichesCards;
    else if (activeTab === "outils") list = outilsCards;

    if (selectedDomain !== "all") {
      list = list.filter((item) => item.domain === selectedDomain);
    }
    return list;
  }, [activeTab, actualitesCards, textesCards, analysesCards, fichesCards, outilsCards, selectedDomain]);

  return (
    <div className={styles.wrapper}>
      {/* 1. SECTION LES ACTUALITÉS SOCIALEG & VEILLE */}
      <section className={styles.latestContainer} aria-labelledby="actualites-heading">
        <h2 id="actualites-heading" className={styles.sectionHeadingTitle}>
          Actualités Sociales &amp; Veille Juridique
        </h2>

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

        {/* BARRE D'ONGLETS : ACTUALITÉ, TEXTES OFFICIELS, ANALYSES, FICHES PRATIQUES, OUTILS & SIMULATEURS */}
        <div className={styles.filterBar}>
          <nav aria-label="Catégories des publications" className={styles.tabs}>
            <button
              type="button"
              onClick={() => setActiveTab("actualites")}
              className={`${styles.tabButton} ${activeTab === "actualites" ? styles.tabButtonActive : ""}`}
            >
              Actualité
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("textes")}
              className={`${styles.tabButton} ${activeTab === "textes" ? styles.tabButtonActive : ""}`}
            >
              Textes officiels
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("analyses")}
              className={`${styles.tabButton} ${activeTab === "analyses" ? styles.tabButtonActive : ""}`}
            >
              Analyses
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("fiches")}
              className={`${styles.tabButton} ${activeTab === "fiches" ? styles.tabButtonActive : ""}`}
            >
              Fiches Pratiques
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("outils")}
              className={`${styles.tabButton} ${activeTab === "outils" ? styles.tabButtonActive : ""}`}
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

        {/* TIROIR DE FILTRES THÉMATIQUES OPTIONNEL (POUR LES GRILLES DE CONTENU) */}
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

        {/* EN-TÊTE D'ONGLET UNIFIÉ AVEC TITRE ET DESCRIPTION UX/UI */}
        <div className={styles.tabIntro}>
          <div className={styles.tabIntroContent}>
            <h3 className={styles.tabIntroTitle}>{tabsMetadata[activeTab].title}</h3>
            <p className={styles.tabIntroDescription}>{tabsMetadata[activeTab].description}</p>
          </div>
          <span className={styles.tabCountPill}>
            {currentTabCards.length} {currentTabCards.length > 1 ? "publications" : "publication"}
          </span>
        </div>

        {/* GRILLE UNIFIÉE DE CARTES DU STYLE MOBBIN */}
        <div className={styles.cardsGrid}>
          {currentTabCards.map((item) => (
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
    </div>
  );
}

/**
 * SECTION EXPLORER PAR THÉMATIQUE (INSPIRÉE DE LÉGIFRANCE)
 * Section à fond dédié (pleine largeur) avec conteneur simple comme dans le footer
 */
export function SocialegThematicExplorer({
  domains,
  analyses,
}: {
  domains: LaravelDomain[];
  analyses: LaravelAnalysis[];
}) {
  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <section className={styles.explorerSection} aria-labelledby="socialeg-explorer-title">
      <div className={styles.explorerContainer}>
        <div className={styles.explorerTopRow}>
          <div className={styles.explorerHeader}>
            <h2 id="socialeg-explorer-title" className={styles.explorerTitle}>
              Explorer par thématique
            </h2>
            <p className={styles.explorerDesc}>
              Pour vous accompagner dans vos démarches, recherches juridiques ou gestion RH au quotidien, accédez directement aux textes officiels, analyses d&apos;experts, simulateurs et modèles types du droit social ivoirien.
            </p>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className={styles.backToTopBtn}
            aria-label="Retourner en haut de page"
          >
            <span className={styles.backToTopArrow} aria-hidden="true">↑</span>
            <span className={styles.backToTopText}>Haut<br />de page</span>
          </button>
        </div>

        <div className={styles.explorerGrid}>
          {/* COLONNE 1 : DOMAINES JURIDIQUES ISSUS DE LA BDD */}
          <div className={styles.explorerCol}>
            <h3 className={styles.explorerColTitle}>Domaines</h3>
            <ul className={styles.explorerList}>
              {domains.length > 0 ? (
                domains.slice(0, 4).map((domain) => (
                  <li key={domain.id}>
                    <Link
                      className={styles.explorerLink}
                      href={`/textes?domain=${domain.slugId}`}
                      title={domain.description || domain.name}
                    >
                      <span className={styles.explorerLinkText}>{domain.name}</span>
                      <span className={styles.explorerArrow} aria-hidden="true">→</span>
                    </Link>
                  </li>
                ))
              ) : (
                <>
                  <li>
                    <Link className={styles.explorerLink} href="/textes?domain=travail">
                      <span className={styles.explorerLinkText}>Travail</span>
                      <span className={styles.explorerArrow} aria-hidden="true">→</span>
                    </Link>
                  </li>
                  <li>
                    <Link className={styles.explorerLink} href="/textes?domain=prevoyance">
                      <span className={styles.explorerLinkText}>Prévoyance</span>
                      <span className={styles.explorerArrow} aria-hidden="true">→</span>
                    </Link>
                  </li>
                </>
              )}
              <li>
                <Link className={styles.explorerLink} href="/textes?domain=hygiene-securite">
                  <span className={styles.explorerLinkText}>Hygiène &amp; Sécurité</span>
                  <span className={styles.explorerArrow} aria-hidden="true">→</span>
                </Link>
              </li>
              <li>
                <Link className={styles.explorerLink} href="/textes?domain=relations-collectives">
                  <span className={styles.explorerLinkText}>Relations collectives</span>
                  <span className={styles.explorerArrow} aria-hidden="true">→</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* COLONNE 2 : ANALYSES & DOCTRINES ISSUES DE LA BDD */}
          <div className={styles.explorerCol}>
            <h3 className={styles.explorerColTitle}>Analyses</h3>
            <ul className={styles.explorerList}>
              {analyses.length > 0 ? (
                analyses.slice(0, 4).map((analysis) => (
                  <li key={analysis.id}>
                    <Link
                      className={styles.explorerLink}
                      href={`/analyses/${analysis.id}`}
                      title={analysis.title}
                    >
                      <span className={styles.explorerLinkText}>{analysis.title}</span>
                      <span className={styles.explorerArrow} aria-hidden="true">→</span>
                    </Link>
                  </li>
                ))
              ) : (
                <>
                  <li>
                    <Link className={styles.explorerLink} href="/analyses">
                      <span className={styles.explorerLinkText}>Harcèlement au Travail</span>
                      <span className={styles.explorerArrow} aria-hidden="true">→</span>
                    </Link>
                  </li>
                  <li>
                    <Link className={styles.explorerLink} href="/analyses">
                      <span className={styles.explorerLinkText}>Licenciement Économique</span>
                      <span className={styles.explorerArrow} aria-hidden="true">→</span>
                    </Link>
                  </li>
                  <li>
                    <Link className={styles.explorerLink} href="/analyses">
                      <span className={styles.explorerLinkText}>Réforme CDD ivoiriens</span>
                      <span className={styles.explorerArrow} aria-hidden="true">→</span>
                    </Link>
                  </li>
                  <li>
                    <Link className={styles.explorerLink} href="/analyses">
                      <span className={styles.explorerLinkText}>Conventions Portuaires</span>
                      <span className={styles.explorerArrow} aria-hidden="true">→</span>
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </div>

          {/* COLONNE 3 : OUTILS & SIMULATEURS */}
          <div className={styles.explorerCol}>
            <h3 className={styles.explorerColTitle}>Outils</h3>
            <ul className={styles.explorerList}>
              <li>
                <Link className={styles.explorerLink} href="/outils#simulateur">
                  <span className={styles.explorerLinkText}>Indemnités Licenciement</span>
                  <span className={styles.explorerArrow} aria-hidden="true">→</span>
                </Link>
              </li>
              <li>
                <Link className={styles.explorerLink} href="/outils#simulateur-cnps">
                  <span className={styles.explorerLinkText}>Cotisations CNPS &amp; CMU</span>
                  <span className={styles.explorerArrow} aria-hidden="true">→</span>
                </Link>
              </li>
              <li>
                <Link className={styles.explorerLink} href="/outils">
                  <span className={styles.explorerLinkText}>Congés payés (2,2 j/m)</span>
                  <span className={styles.explorerArrow} aria-hidden="true">→</span>
                </Link>
              </li>
              <li>
                <Link className={styles.explorerLink} href="/outils">
                  <span className={styles.explorerLinkText}>Durées de préavis</span>
                  <span className={styles.explorerArrow} aria-hidden="true">→</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* COLONNE 4 : MODÈLES & TRAMES RH */}
          <div className={styles.explorerCol}>
            <h3 className={styles.explorerColTitle}>Modèles</h3>
            <ul className={styles.explorerList}>
              <li>
                <Link className={styles.explorerLink} href="/modeles">
                  <span className={styles.explorerLinkText}>Trame CDI Ivoirien</span>
                  <span className={styles.explorerArrow} aria-hidden="true">→</span>
                </Link>
              </li>
              <li>
                <Link className={styles.explorerLink} href="/modeles">
                  <span className={styles.explorerLinkText}>Modèle CDD terme précis</span>
                  <span className={styles.explorerArrow} aria-hidden="true">→</span>
                </Link>
              </li>
              <li>
                <Link className={styles.explorerLink} href="/modeles">
                  <span className={styles.explorerLinkText}>Lettre de licenciement</span>
                  <span className={styles.explorerArrow} aria-hidden="true">→</span>
                </Link>
              </li>
              <li>
                <Link className={styles.explorerLink} href="/modeles">
                  <span className={styles.explorerLinkText}>Règlement intérieur</span>
                  <span className={styles.explorerArrow} aria-hidden="true">→</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
