"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import styles from "./SocialegLegalSections.module.css";
import type { LaravelLegalDocument } from "@/server/laravel/types";

function SearchIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}

function LegalCodexIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" />
      <path d="M6 6h10" />
      <path d="M6 10h10" />
      <path d="M6 14h6" />
    </svg>
  );
}

function ScaleEmblemIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
      <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
      <path d="M7 21h10" />
      <path d="M12 3v18" />
      <path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" />
    </svg>
  );
}

function HelpQuestionIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  );
}

function ArrowUpRightIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 15L15 5M15 5H7M15 5V13" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 10h12M11 5l5 5-5 5" />
    </svg>
  );
}

/**
 * 1. MOTEUR DE RECHERCHE JURIDIQUE UNIFIÉ (Design exclusif Socialeg)
 */
export function SocialegSmartSearchHero() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const handleSearch = (searchTerm?: string) => {
    const q = (searchTerm ?? query).trim();
    if (q) {
      router.push(`/recherche?query=${encodeURIComponent(q)}`);
    }
  };

  const handleTagClick = (tag: string) => {
    setQuery(tag);
    handleSearch(tag);
  };

  return (
    <section className={styles.searchConsole} aria-label="Recherche juridique intelligente">
      <div className={styles.searchConsoleHeader}>
        <div className={styles.searchEyebrow}>
          <span className={styles.searchEyebrowDot} />
          MOTEUR DE RECHERCHE &amp; JURISPRUDENCE
        </div>
        <h2 className={styles.searchConsoleTitle}>
          Explorez le corpus officiel du droit social ivoirien
        </h2>
        <p className={styles.searchConsoleSubtitle}>
          Accédez instantanément aux 47 textes codifiés, aux décrets d&apos;application, aux barèmes CNPS et aux modèles RH.
        </p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSearch();
        }}
        className={styles.searchBarWrapper}
      >
        <div className={styles.searchInputPrefix}>
          <SearchIcon />
        </div>
        <label htmlFor="socialeg-main-search" className="sr-only">
          Rechercher un texte ou un article
        </label>
        <input
          id="socialeg-main-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Rechercher une loi, un décret, un article ou un mot-clé (ex. : licenciement, SMIG, CNPS, maternité...)"
          className={styles.searchBarInput}
        />
        <button type="submit" className={styles.searchBarBtn} aria-label="Lancer la recherche">
          <span>Rechercher</span>
          <ArrowRightIcon />
        </button>
      </form>

      {/* SUGGESTIONS DE REQUÊTES POPULAIRES CLICABLES */}
      <div className={styles.searchSuggestions}>
        <span className={styles.searchSuggestionsLabel}>Recherches fréquentes :</span>
        <div className={styles.suggestionChips}>
          <button type="button" onClick={() => handleTagClick("Loi 2015-532")} className={styles.suggestionChip}>
            Loi 2015-532 (Code du Travail)
          </button>
          <button type="button" onClick={() => handleTagClick("Indemnité de licenciement")} className={styles.suggestionChip}>
            Indemnités de rupture
          </button>
          <button type="button" onClick={() => handleTagClick("SMIG 75 000")} className={styles.suggestionChip}>
            SMIG à 75 000 FCFA
          </button>
          <button type="button" onClick={() => handleTagClick("Cotisations CNPS")} className={styles.suggestionChip}>
            Plafonds CNPS &amp; CMU
          </button>
          <button type="button" onClick={() => handleTagClick("Période d'essai")} className={styles.suggestionChip}>
            Durée de période d&apos;essai
          </button>
        </div>
        <Link href="/recherche" className={styles.advancedSearchLink}>
          Recherche avancée multicritères →
        </Link>
      </div>
    </section>
  );
}

/**
 * 2. SECTION CORPUS OFFICIEL & TEXTES FONDATEURS (Design exclusif Socialeg)
 */
export interface SocialegCorpusSectionProps {
  legalDocuments?: LaravelLegalDocument[];
}

export function SocialegCorpusSection({ legalDocuments = [] }: SocialegCorpusSectionProps) {
  const router = useRouter();
  const [chronoQuery, setChronoQuery] = useState("");

  const handleChronoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (chronoQuery.trim()) {
      router.push(`/textes?q=${encodeURIComponent(chronoQuery.trim())}`);
    } else {
      router.push("/textes");
    }
  };

  const defaultKeyTexts = [
    {
      badge: "CODE OFFICIEL",
      ref: "Loi n° 2015-532",
      title: "Code du Travail Ivoirien",
      desc: "Cadre légal des relations individuelles et collectives de travail en République de Côte d'Ivoire.",
      date: "Promulguée le 20 juillet 2015",
      status: "En vigueur",
      href: "/textes/1",
    },
    {
      badge: "DÉCRET D'APPLICATION",
      ref: "Décret n° 2017-210",
      title: "Barème des Indemnités de Licenciement",
      desc: "Fixation des pourcentages légaux de rupture (30%, 35%, 40%) et assiette salariale de calcul.",
      date: "Promulgué le 30 mars 2017",
      status: "En vigueur",
      href: "/textes/2",
    },
    {
      badge: "ACCORD PARITAIRE",
      ref: "CCN de 1977",
      title: "Convention Collective Interprofessionnelle",
      desc: "Accords nationaux applicables à l'ensemble des entreprises et salariés du secteur privé.",
      date: "En vigueur depuis le 20 juillet 1977",
      status: "En vigueur",
      href: "/textes/3",
    },
    {
      badge: "DÉCRET SALARIAL",
      ref: "Décret n° 2023-125",
      title: "Revalorisation du SMIG à 75 000 FCFA",
      desc: "Minimum légal garanti obligatoire et contrôle strict de conformité sur les bulletins de paie.",
      date: "Promulgué le 22 février 2023",
      status: "En vigueur",
      href: "/textes",
    },
  ];

  const textsToShow =
    legalDocuments.length > 0
      ? legalDocuments.slice(0, 4).map((doc, idx) => ({
          badge: doc.type?.toUpperCase() || defaultKeyTexts[idx]?.badge || "TEXTE OFFICIEL",
          ref: doc.type || defaultKeyTexts[idx]?.ref || "Texte légal",
          title: doc.title,
          desc: doc.description || defaultKeyTexts[idx]?.desc || "Publication officielle codifiée de référence.",
          date: doc.officialSource || defaultKeyTexts[idx]?.date || "Journal Officiel de Côte d'Ivoire",
          status: "En vigueur",
          href: `/textes/${doc.id}`,
        }))
      : defaultKeyTexts;

  return (
    <section className={styles.corpusSection} aria-labelledby="corpus-heading">
      <div className={styles.corpusHeader}>
        <div>
          <span className={styles.corpusBadge}>SOURCES JURIDIQUES HOMOLOGUÉES</span>
          <h2 id="corpus-heading" className={styles.corpusTitle}>
            Textes officiels &amp; Journal Officiel de Côte d&apos;Ivoire
          </h2>
        </div>
        <Link href="/textes" className={styles.corpusViewAllLink}>
          <span>Consulter les 47 textes du recueil</span>
          <ArrowRightIcon />
        </Link>
      </div>

      <div className={styles.corpusLayout}>
        {/* GRILLE 2X2 DES TEXTES MAJEURS */}
        <div className={styles.corpusGrid}>
          {textsToShow.map((item, idx) => (
            <Link key={idx} href={item.href} className={styles.corpusCard}>
              <div className={styles.corpusCardTop}>
                <span className={styles.corpusCardBadge}>{item.badge}</span>
                <span className={styles.corpusCardStatus}>
                  <span className={styles.statusDot} />
                  {item.status}
                </span>
              </div>

              <div className={styles.corpusCardBody}>
                <div className={styles.corpusCardIcon}>
                  <LegalCodexIcon />
                </div>
                <div>
                  <h3 className={styles.corpusCardRef}>{item.ref}</h3>
                  <h4 className={styles.corpusCardDocTitle}>{item.title}</h4>
                  <p className={styles.corpusCardDesc}>{item.desc}</p>
                </div>
              </div>

              <div className={styles.corpusCardFooter}>
                <span className={styles.corpusCardDate}>{item.date}</span>
                <span className={styles.corpusCardAction}>
                  Accéder au texte →
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* PANNEAU VEILLE PAR MILLÉSIME & DATE */}
        <div className={styles.chronoPanel}>
          <div className={styles.chronoPanelHeader}>
            <div className={styles.chronoIcon}>
              <ScaleEmblemIcon />
            </div>
            <div>
              <h3 className={styles.chronoTitle}>Recherche par millésime &amp; parution</h3>
              <p className={styles.chronoDesc}>
                Retrouvez un texte officiel par son année ou référence de Journal Officiel.
              </p>
            </div>
          </div>

          <form onSubmit={handleChronoSubmit} className={styles.chronoForm}>
            <label htmlFor="chrono-search-input" className={styles.chronoLabel}>
              Année ou date de parution :
            </label>
            <div className={styles.chronoInputRow}>
              <input
                id="chrono-search-input"
                type="text"
                value={chronoQuery}
                onChange={(e) => setChronoQuery(e.target.value)}
                placeholder="Ex. : 2023, 2017 ou 20/07/2015"
                className={styles.chronoInput}
              />
              <button
                type="button"
                className={styles.chronoQuickBtn}
                title="Date du jour"
                aria-label="Insérer la date du jour"
                onClick={() => setChronoQuery("2025")}
              >
                <CalendarIcon />
              </button>
              <button type="submit" className={styles.chronoSubmitBtn} aria-label="Filtrer par millésime">
                <SearchIcon />
              </button>
            </div>
          </form>

          <div className={styles.chronoShortcuts}>
            <span className={styles.chronoShortcutsTitle}>Grands jalons législatifs :</span>
            <div className={styles.chronoButtons}>
              <button type="button" onClick={() => setChronoQuery("2023")} className={styles.chronoBtn}>
                2023 (SMIG)
              </button>
              <button type="button" onClick={() => setChronoQuery("2017")} className={styles.chronoBtn}>
                2017 (Licenciement)
              </button>
              <button type="button" onClick={() => setChronoQuery("2015")} className={styles.chronoBtn}>
                2015 (Code Travail)
              </button>
              <button type="button" onClick={() => setChronoQuery("1977")} className={styles.chronoBtn}>
                1977 (Convention)
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * 3. SECTION CONSEIL, ASSISTANCE & RESSOURCES MÉTIER (Design exclusif Socialeg)
 */
export function SocialegHelpSection() {
  return (
    <section className={styles.assistanceSection} aria-labelledby="assistance-heading">
      <div className={styles.assistanceHeader}>
        <span className={styles.assistanceBadge}>ORIENTATION &amp; ACCOMPAGNEMENT</span>
        <h2 id="assistance-heading" className={styles.assistanceTitle}>
          Espace assistance &amp; guides pratiques du droit social
        </h2>
        <p className={styles.assistanceDesc}>
          Pour vous accompagner dans vos démarches RH, la rédaction de contrats ou la résolution de différends,
          consultez nos simulateurs, notre base de connaissances et nos services d&apos;experts qualifiés.
        </p>
      </div>

      <div className={styles.assistanceGrid}>
        <Link href="/contact" className={styles.assistanceCard}>
          <div className={styles.assistanceCardIcon}>
            <HelpQuestionIcon />
          </div>
          <div className={styles.assistanceCardContent}>
            <h3 className={styles.assistanceCardTitle}>
              Assistance &amp; Conseils Personnalisés
            </h3>
            <p className={styles.assistanceCardDesc}>
              Une question complexe ou un litige prud&apos;homal ? Sollicitez un juriste spécialisé en droit social ivoirien.
            </p>
            <span className={styles.assistanceCardLink}>
              Poser une question à un juriste <ArrowRightIcon />
            </span>
          </div>
        </Link>

        <Link href="/faq" className={styles.assistanceCard}>
          <div className={styles.assistanceCardIcon}>
            <LegalCodexIcon />
          </div>
          <div className={styles.assistanceCardContent}>
            <h3 className={styles.assistanceCardTitle}>
              Foire aux Questions &amp; Barèmes RH
            </h3>
            <p className={styles.assistanceCardDesc}>
              Consultez les réponses officielles sur les préavis, motifs de rupture, congés et obligations déclaratives CNPS.
            </p>
            <span className={styles.assistanceCardLink}>
              Consulter la base de réponses <ArrowUpRightIcon />
            </span>
          </div>
        </Link>

        <Link href="/outils#simulateur" className={styles.assistanceCard}>
          <div className={styles.assistanceCardIcon}>
            <ScaleEmblemIcon />
          </div>
          <div className={styles.assistanceCardContent}>
            <h3 className={styles.assistanceCardTitle}>
              Simulateurs Homologués &amp; Calculettes
            </h3>
            <p className={styles.assistanceCardDesc}>
              Estimez immédiatement vos indemnités légales de licenciement, congés payés et cotisations sociales.
            </p>
            <span className={styles.assistanceCardLink}>
              Lancer les simulateurs <ArrowUpRightIcon />
            </span>
          </div>
        </Link>

        <Link href="/employeurs" className={styles.assistanceCard}>
          <div className={styles.assistanceCardIcon}>
            <LegalCodexIcon />
          </div>
          <div className={styles.assistanceCardContent}>
            <h3 className={styles.assistanceCardTitle}>
              Espaces Métier : Employeurs &amp; Salariés
            </h3>
            <p className={styles.assistanceCardDesc}>
              Parcours sur mesure avec gestion des contrats types (CDI, CDD), calendrier social et dossiers confidentiels.
            </p>
            <span className={styles.assistanceCardLink}>
              Accéder aux parcours dédiés <ArrowRightIcon />
            </span>
          </div>
        </Link>
      </div>
    </section>
  );
}

/**
 * 4. BANDEAU DE VEILLE JURIDIQUE & ALERTES RÉGLEMENTAIRES (Design exclusif Socialeg)
 */
export function SocialegWatchBanner() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
    }
  };

  return (
    <section className={styles.watchBanner} aria-label="Veille juridique et alertes officielles">
      <div className={styles.watchInfo}>
        <div className={styles.watchPill}>
          <span className={styles.watchPillFlash}>⚡</span>
          VEILLE RÉGLEMENTAIRE &amp; DÉCRETS OFFICIELS
        </div>
        <h2 className={styles.watchTitle}>
          Restez informé des réformes du droit social ivoirien
        </h2>
        <p className={styles.watchDesc}>
          Recevez directement par email les nouvelles parutions du Journal Officiel, les arrêts majeurs de jurisprudence
          et les barèmes de cotisations sociales CNPS &amp; CMU.
        </p>
        <Link href="/legal/confidentialite" className={styles.watchPrivacyLink}>
          Sécurité &amp; confidentialité de vos données garanties →
        </Link>
      </div>

      <div className={styles.watchFormContainer}>
        {subscribed ? (
          <div className={styles.watchSuccessBox}>
            <span className={styles.watchSuccessCheck}>✓</span>
            <div>
              <strong>Votre inscription est confirmée !</strong>
              <p>Vous recevrez la prochaine lettre de veille juridique et sociale Socialeg.</p>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className={styles.watchForm}>
            <label htmlFor="watch-email-input" className="sr-only">
              Votre adresse email professionnelle
            </label>
            <input
              id="watch-email-input"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Votre adresse email (ex. : drh@entreprise.ci)"
              className={styles.watchInput}
            />
            <button type="submit" className={styles.watchBtn}>
              S&apos;abonner aux alertes
            </button>
          </form>
        )}

        <div className={styles.watchGuarantee}>
          <span>✓ Gratuit et sans engagement</span>
          <span>•</span>
          <span>Désinscription en 1 clic</span>
          <span>•</span>
          <span>Données hébergées en conformité</span>
        </div>
      </div>
    </section>
  );
}

