"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import styles from "./LegifranceHomeSections.module.css";
import type { LaravelLegalDocument } from "@/server/laravel/types";

// Icône de sceau et document officiel (reproduction fidèle du cachet Légifrance Image 1)
function OfficialSealIcon() {
  return (
    <svg
      width="34"
      height="38"
      viewBox="0 0 34 38"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={styles.sealIcon}
      aria-hidden="true"
    >
      {/* Feuille de document */}
      <rect x="2" y="2" width="22" height="30" rx="2" stroke="#000091" strokeWidth="1.75" fill="#ffffff" />
      {/* Lignes de texte officiel */}
      <line x1="6" y1="8" x2="16" y2="8" stroke="#000091" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="6" y1="12" x2="20" y2="12" stroke="#000091" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="6" y1="16" x2="18" y2="16" stroke="#000091" strokeWidth="1.5" strokeLinecap="round" />
      {/* Rosace / Sceau officiel */}
      <circle cx="21" cy="27" r="5.5" fill="#ffffff" stroke="#000091" strokeWidth="1.75" />
      <circle cx="21" cy="27" r="3" fill="#e0e7ff" />
      {/* Rubans du sceau */}
      <path d="M19 32.5L18 36L21 34.5L24 36L23 32.5" stroke="#000091" strokeWidth="1.5" strokeLinejoin="round" fill="#ffffff" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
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
 * 1. BLOC RECHERCHER SUR SOCIALEG (Légifrance Image 1)
 */
export function LegifranceSearchHero() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/recherche?query=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <section className={styles.searchHeroSection} aria-label="Recherche sur Socialeg">
      <h2 className={styles.searchHeroTitle}>Rechercher sur Socialeg</h2>

      <form onSubmit={handleSearch} className={styles.searchHeroForm}>
        <label htmlFor="search-hero-input" className="sr-only">
          Rechercher sur Socialeg
        </label>
        <input
          id="search-hero-input"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Exemple : Loi 2015-532, indemnité de licenciement, CNPS, CDD, congés payés..."
          className={styles.searchHeroInput}
        />
        <button type="submit" className={styles.searchHeroBtn} aria-label="Lancer la recherche">
          <SearchIcon />
          <span>Rechercher</span>
        </button>
      </form>

      <div>
        <Link href="/recherche" className={styles.searchHeroLink}>
          <span>→ Passer en recherche avancée</span>
        </Link>
      </div>
    </section>
  );
}

/**
 * 2. SECTION JOURNAL OFFICIEL & TEXTES DE RÉFÉRENCE (Légifrance Image 1)
 */
export interface LegifranceJorfSectionProps {
  legalDocuments?: LaravelLegalDocument[];
}

export function LegifranceJorfSection({ legalDocuments = [] }: LegifranceJorfSectionProps) {
  const router = useRouter();
  const [dateQuery, setDateQuery] = useState("");
  const [isPeriod, setIsPeriod] = useState(false);

  const handleDateSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (dateQuery.trim()) {
      router.push(`/textes?q=${encodeURIComponent(dateQuery.trim())}`);
    } else {
      router.push("/textes");
    }
  };

  // 4 textes officiels de référence (style JORF)
  const defaultJorfItems = [
    {
      ref: "Loi n° 2015-532",
      title: "Code du Travail ivoirien",
      date: "du 20 juillet 2015",
      href: "/textes/1",
    },
    {
      ref: "Décret n° 2017-210",
      title: "Indemnité légale de licenciement",
      date: "du 30 mars 2017",
      href: "/textes/2",
    },
    {
      ref: "Convention Collective",
      title: "Interprofessionnelle de Côte d'Ivoire",
      date: "du 20 juillet 1977",
      href: "/textes/3",
    },
    {
      ref: "Décret SMIG n° 2023-125",
      title: "Revalorisation du SMIG à 75 000 FCFA",
      date: "du 22 février 2023",
      href: "/textes",
    },
  ];

  const jorfItems =
    legalDocuments.length > 0
      ? legalDocuments.slice(0, 4).map((doc, idx) => ({
          ref: doc.type || defaultJorfItems[idx]?.ref || "Texte officiel",
          title: doc.title,
          date: doc.officialSource || defaultJorfItems[idx]?.date || "Journal Officiel CI",
          href: `/textes/${doc.id}`,
        }))
      : defaultJorfItems;

  return (
    <section className={styles.jorfSection} aria-labelledby="jorf-heading">
      <h2 id="jorf-heading" className={styles.jorfSectionTitle}>
        Le Journal officiel de Côte d&apos;Ivoire &amp; Textes de référence (JORCI)
      </h2>

      <div className={styles.jorfGrid}>
        {/* Grille 2x2 des 4 textes officiels récents */}
        <div className={styles.jorfCardsGrid}>
          {jorfItems.map((item, idx) => (
            <Link key={idx} href={item.href} className={styles.jorfCard}>
              <div className={styles.jorfCardIcon}>
                <OfficialSealIcon />
              </div>
              <div className={styles.jorfCardContent}>
                <span className={styles.jorfCardRef}>{item.ref}</span>
                <span className={styles.jorfCardDate}>{item.date}</span>
                <span className={styles.jorfCardDesc}>{item.title}</span>
              </div>
            </Link>
          ))}
        </div>

        {/* Panneau latéral de recherche par date */}
        <div className={styles.jorfDateBox}>
          <h3 className={styles.jorfDateTitle}>
            Rechercher un Journal officiel par date de publication
          </h3>
          <span className={styles.jorfDateLabel}>À la date du</span>
          <span className={styles.jorfDateHelper}>JJ/MM/AAAA ou MM/AAAA ou AAAA</span>

          <form onSubmit={handleDateSearch} className={styles.jorfDateFormRow}>
            <input
              type="text"
              value={dateQuery}
              onChange={(e) => setDateQuery(e.target.value)}
              placeholder="Ex : 2015 ou 20/07/2015"
              className={styles.jorfDateInput}
              aria-label="Date de publication"
            />
            <button
              type="button"
              className={styles.jorfDateCalendarBtn}
              title="Sélectionner une date"
              aria-label="Sélectionner une date"
              onClick={() => {
                const today = new Date().toISOString().split("T")[0];
                setDateQuery(today);
              }}
            >
              <CalendarIcon />
            </button>
            <button
              type="submit"
              className={styles.jorfDateSubmitBtn}
              aria-label="Rechercher par date"
            >
              <SearchIcon />
            </button>
          </form>

          <label className={styles.jorfPeriodCheckbox}>
            <input
              type="checkbox"
              checked={isPeriod}
              onChange={(e) => setIsPeriod(e.target.checked)}
            />
            <span>Rechercher sur une période</span>
          </label>
        </div>
      </div>
    </section>
  );
}

/**
 * 3. SECTION L'AIDE SOCIALEG (Légifrance Image 2)
 */
export function LegifranceHelpSection() {
  return (
    <section className={styles.helpSection} aria-labelledby="help-heading">
      <h2 id="help-heading" className={styles.helpSectionTitle}>
        L&apos;aide Socialeg
      </h2>

      <p className={styles.helpSectionDesc}>
        Pour vous accompagner dans l&apos;utilisation de Socialeg, consultez nos ressources
        d&apos;aide, simulateurs et fiches pratiques. Pour une question sur vos droits ou vos
        démarches administratives et professionnelles, accédez à nos services d&apos;accompagnement dédié.
      </p>

      <div className={styles.helpLinksGrid}>
        <Link href="/contact" className={styles.helpLink}>
          <span>Une question, une suggestion ou un problème sur Socialeg ?</span>
          <ArrowRightIcon />
        </Link>

        <Link href="/faq" className={styles.helpLink}>
          <span>Une question sur vos droits ou une démarche à réaliser ?</span>
          <ArrowUpRightIcon />
        </Link>

        <Link href="/outils" className={styles.helpLink}>
          <span>Voir les simulateurs officiels et fiches pratiques</span>
          <ArrowUpRightIcon />
        </Link>

        <Link href="/employeurs" className={styles.helpLink}>
          <span>Guide des cas d&apos;usage Employeurs &amp; Salariés</span>
          <ArrowRightIcon />
        </Link>
      </div>
    </section>
  );
}

/**
 * 4. BANDEAU ABONNEZ-VOUS AU JOURNAL OFFICIEL (Légifrance Image 2)
 */
export function LegifranceSubscribeBanner() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
    }
  };

  return (
    <section className={styles.subscribeBanner} aria-label="Abonnement au Journal officiel">
      <div className={styles.subscribeInfo}>
        <h2 className={styles.subscribeTitle}>
          Abonnez-vous au Journal officiel de Côte d&apos;Ivoire &amp; aux alertes sociales
        </h2>
        <p className={styles.subscribeDesc}>
          Recevez par courriel le sommaire et les textes officiels dès leur publication.
        </p>
        <Link href="/legal/confidentialite" className={styles.subscribePrivacyLink}>
          En savoir plus sur la gestion de vos données et de vos droits.
        </Link>
      </div>

      <div className={styles.subscribeFormContainer}>
        {subscribed ? (
          <div className={styles.subscribeSuccess}>
            ✓ Merci ! Votre adresse a été enregistrée pour recevoir les prochaines parutions officielles.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className={styles.subscribeForm}>
            <label htmlFor="subscribe-email-input" className="sr-only">
              Votre adresse électronique
            </label>
            <input
              id="subscribe-email-input"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Votre adresse électronique (ex. : nom@example.com)"
              className={styles.subscribeInput}
            />
            <button type="submit" className={styles.subscribeBtn}>
              S&apos;abonner
            </button>
          </form>
        )}

        <p className={styles.subscribeNotice}>
          En renseignant votre adresse électronique, vous acceptez de recevoir le sommaire du Journal officiel
          et les alertes juridiques par email. Vous pouvez vous inscrire ou désinscrire à tout moment à l&apos;aide
          de ce formulaire.
        </p>
      </div>
    </section>
  );
}
