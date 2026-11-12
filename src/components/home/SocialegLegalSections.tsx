"use client";

import { useState, useEffect, useMemo, useCallback, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import styles from "./SocialegLegalSections.module.css";
import type { LaravelLegalDocument, LaravelNews } from "@/server/laravel/types";
import { formatContentDate } from "@/lib/content-formatters";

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

function ArrowLeftIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 10H4M9 15l-5-5 5-5" />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 7.5L10 12.5L15 7.5" />
    </svg>
  );
}

/**
 * MENU DE NAVIGATION PRINCIPALE THÉMATIQUE (AU-DESSUS DU CORPUS ET DU CARROUSEL)
 */
export interface PrimaryNavItem {
  id: string;
  label: string;
  href: string;
  isActive?: boolean;
  subItems?: { label: string; href: string }[];
}

const PRIMARY_NAV_ITEMS: PrimaryNavItem[] = [
  {
    id: "accueil",
    label: "Accueil",
    href: "/",
    isActive: true,
  },
  {
    id: "travail",
    label: "Droit du Travail",
    href: "/textes?domain=travail",
    subItems: [
      { label: "Code du Travail ivoirien (Loi n° 2015-532)", href: "/textes?domain=travail" },
      { label: "Rupture de contrat & Licenciement", href: "/textes?q=licenciement" },
      { label: "Durée du travail, Heures supplémentaires & Congés", href: "/textes?q=conges" },
      { label: "Contrats CDI, CDD & Période d'essai", href: "/textes?q=cdd" },
      { label: "Obligations de l'employeur & Droits du salarié", href: "/textes?domain=travail" },
    ],
  },
  {
    id: "textes",
    label: "Textes & Décrets",
    href: "/textes",
    subItems: [
      { label: "Lois et Ordonnances codifiées", href: "/textes?type=loi" },
      { label: "Décrets ministériels d'application", href: "/textes?type=decret" },
      { label: "Arrêtés et Circulaires administratives", href: "/textes?type=arrete" },
      { label: "Tous les textes officiels ivoiriens", href: "/textes" },
    ],
  },
  {
    id: "conventions",
    label: "Conventions Collectives",
    href: "/textes?type=convention",
    subItems: [
      { label: "Convention Collective Interprofessionnelle (CCII)", href: "/textes?q=interprofessionnelle" },
      { label: "Accords et Conventions sectorielles", href: "/textes?type=convention" },
      { label: "Grilles des salaires minima catégoriels", href: "/textes?q=grille" },
    ],
  },
  {
    id: "prevoyance",
    label: "Prévoyance & CNPS",
    href: "/textes?domain=prevoyance",
    subItems: [
      { label: "Régime général de prévoyance sociale (CNPS)", href: "/textes?domain=prevoyance" },
      { label: "Régime des Travailleurs Indépendants (RSTI)", href: "/textes?q=rsti" },
      { label: "Couverture Maladie Universelle (CMU)", href: "/textes?q=cmu" },
      { label: "Accidents du travail & Maladies professionnelles", href: "/textes?q=accident" },
    ],
  },
  {
    id: "jurisprudence",
    label: "Jurisprudence Sociale",
    href: "/analyses",
    subItems: [
      { label: "Arrêts de la Cour Suprême (Chambre Sociale)", href: "/analyses?q=cour+supreme" },
      { label: "Décisions des Cours d'Appel (Abidjan)", href: "/analyses?q=cour+appel" },
      { label: "Jugements des Tribunaux du Travail", href: "/analyses" },
      { label: "Décryptages doctrinaux et fiches d'arrêts", href: "/analyses" },
    ],
  },
  {
    id: "outils",
    label: "Outils & Simulateurs",
    href: "/outils",
    subItems: [
      { label: "Simulateur d'indemnités de licenciement", href: "/outils#simulateur" },
      { label: "Calculateur de préavis & ancienneté", href: "/outils" },
      { label: "Barème des cotisations CNPS & charges", href: "/outils" },
    ],
  },
  {
    id: "modeles",
    label: "Modèles RH",
    href: "/modeles",
    subItems: [
      { label: "Contrats de travail types (CDI, CDD, Stage)", href: "/modeles?category=contrat" },
      { label: "Lettres de convocation, avertissement & licenciement", href: "/modeles?category=rupture" },
      { label: "Protocoles d'accord transactionnels", href: "/modeles" },
    ],
  },
  {
    id: "actualites",
    label: "Veille & Actualités",
    href: "/actualites",
  },
];

export function SocialegPrimaryNav() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav
      ref={navRef}
      className={styles.primaryNavContainer}
      aria-label="Navigation principale thématique"
    >
      <div className={styles.primaryNavWrapper}>
        <ul className={styles.primaryNavList} role="menubar">
          {PRIMARY_NAV_ITEMS.map((item) => {
            const hasSub = item.subItems && item.subItems.length > 0;
            const isOpen = openDropdown === item.id;

            return (
              <li
                key={item.id}
                className={styles.primaryNavItem}
                onMouseEnter={() => hasSub && setOpenDropdown(item.id)}
                onMouseLeave={() => hasSub && setOpenDropdown(null)}
                role="none"
              >
                <div className={styles.primaryNavLinkWrapper}>
                  <Link
                    href={item.href}
                    role="menuitem"
                    aria-haspopup={hasSub ? "true" : undefined}
                    aria-expanded={hasSub ? isOpen : undefined}
                    className={`${styles.primaryNavLink} ${
                      item.isActive ? styles.primaryNavLinkActive : ""
                    }`}
                  >
                    <span>{item.label}</span>
                    {hasSub && <ChevronDownIcon />}
                  </Link>
                </div>

                {hasSub && isOpen && (
                  <div className={styles.primaryNavDropdown} role="menu">
                    {item.subItems!.map((sub, sIdx) => (
                      <Link
                        key={sIdx}
                        href={sub.href}
                        role="menuitem"
                        className={styles.primaryNavSubLink}
                        onClick={() => setOpenDropdown(null)}
                      >
                        <span className={styles.primaryNavSubBullet} />
                        <span>{sub.label}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        {/* Repère juridique discret et neutre à droite */}
        <div className={styles.primaryNavBadge}>
          <span className={styles.primaryNavBadgeDot} />
          <span>Corpus Côte d&apos;Ivoire</span>
        </div>
      </div>
    </nav>
  );
}

/**
 * 1. SECTION COMPOSÉE DE DEUX ZONES CÔTE À CÔTE :
 * - Zone gauche : Moteur de recherche juridique unifié & suggestions
 * - Zone droite : Carrousel automatique reprenant le style exact des cartes Actualités
 */
export interface SocialegSmartSearchHeroProps {
  news?: LaravelNews[];
}

const defaultHeroImages = [
  "/assets/images/a0413.webp",
  "/assets/images/a0415.webp",
  "/assets/images/a0417.webp",
  "/assets/images/a0419.webp",
  "/assets/images/a0422.webp",
  "/assets/images/a0424.webp",
  "/assets/images/a0430.webp",
];

export function SocialegSmartSearchHero({ news = [] }: SocialegSmartSearchHeroProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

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

  // Cartes d'actualités avec images et reprise fidèle du style UI/UX
  const cards = useMemo(() => {
    if (news && news.length > 0) {
      return news.map((item, idx) => ({
        id: `hero-news-${item.id}`,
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
        imageUrl: item.imageUrl || defaultHeroImages[idx % defaultHeroImages.length],
      }));
    }

    return [
      {
        id: "hero-flash-pme",
        badge: "FLASH INFO",
        tag: "10 nov. 2025",
        title: "Code du Travail et PME : Éviter les lourdes sanctions",
        subtitle: "Rappels sur le formalisme strict de la rupture contractuelle",
        summary:
          "Un non-respect des règles de licenciement ou du SMIG peut coûter jusqu'à 36 mois de salaire devant le tribunal.",
        ref: "Alerte Juridique",
        href: "/actualites/5",
        actionLabel: "Lire l'actualité",
        imageUrl: "/assets/images/a0413.webp",
      },
      {
        id: "hero-reforme-smig",
        badge: "RÉFORME 2024",
        tag: "15 oct. 2025",
        title: "Revalorisation du SMIG à 75 000 FCFA : Contrôles renforcés",
        subtitle: "Obligations d'application immédiate dans toutes les branches",
        summary:
          "L'Inspection du Travail intensifie les vérifications sur les bulletins de paie et les grilles salariales minimales.",
        ref: "Décret Ministériel",
        href: "/actualites",
        actionLabel: "Lire l'actualité",
        imageUrl: "/assets/images/a0415.webp",
      },
      {
        id: "hero-cnps-rsti",
        badge: "CNPS & SÉCURITÉ SOCIALE",
        tag: "02 oct. 2025",
        title: "Régime des Travailleurs Indépendants : Campagne d'affiliation",
        subtitle: "Nouvelles facilités déclaratives en ligne pour dirigeants et consultants",
        summary:
          "La CNPS ouvre le portail RSTI simplifié pour la couverture maladie et la retraite complémentaire des non-salariés.",
        ref: "Circulaire CNPS",
        href: "/actualites",
        actionLabel: "Lire l'actualité",
        imageUrl: "/assets/images/a0417.webp",
      },
      {
        id: "hero-stage-cdd",
        badge: "JURISPRUDENCE SOCIALE",
        tag: "22 sept. 2025",
        title: "Encadrement des stages et requalification CDD : Les nouveaux repères",
        subtitle: "La Cour d'Appel requalifie un stage prolongé en contrat à durée indéterminée",
        summary:
          "Précisions majeures sur la limitation des stages à 6 mois et les indemnités dues en cas d'abus caractérisé.",
        ref: "Cour d'Appel Abidjan",
        href: "/actualites",
        actionLabel: "Lire l'actualité",
        imageUrl: "/assets/images/a0419.webp",
      },
      {
        id: "hero-conges-maternite",
        badge: "GUIDE PRATIQUE RH",
        tag: "14 sept. 2025",
        title: "Congés de maternité & Allaitement : Droits des salariées en entreprise",
        subtitle: "Modalités de suspension et maintien de rémunération avec la CNPS",
        summary:
          "Synthèse des 14 semaines légales de congé de maternité, des heures d'allaitement et des obligations de l'employeur.",
        ref: "Code du Travail Art. 23.4",
        href: "/actualites",
        actionLabel: "Lire l'actualité",
        imageUrl: "/assets/images/a0422.webp",
      },
    ];
  }, [news]);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + cards.length) % cards.length);
  }, [cards.length]);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % cards.length);
  }, [cards.length]);

  // Défilement automatique fluide toutes les 4,5 secondes
  useEffect(() => {
    if (isPaused || cards.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % cards.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [isPaused, cards.length]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = touchStartX.current - e.changedTouches[0].clientX;
    if (delta > 45) {
      handleNext();
    } else if (delta < -45) {
      handlePrev();
    }
    touchStartX.current = null;
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      handlePrev();
    } else if (e.key === "ArrowRight") {
      handleNext();
    }
  };

  return (
    <section className={styles.heroSplitSection} aria-label="Recherche et veille juridique">
      {/* ZONE DE GAUCHE — MOTEUR DE RECHERCHE EXACTEMENT DU MÊME STYLE ET DIMENSIONS */}
      <div className={styles.heroColumn}>
        <div className={styles.columnHeader}>
          <div className={styles.headerEyebrow}>
            <span className={styles.headerEyebrowDot} />
            <span>MOTEUR DE RECHERCHE &amp; JURISPRUDENCE</span>
          </div>
        </div>

        {/* CADRE RECHERCHE AVEC LE MÊME STYLE QUE .previewFrame */}
        <div className={styles.searchCardFrame}>
          <div className={styles.searchCardTop}>
            <h2 className={styles.searchCardTitle}>
              Explorez le corpus officiel du droit social ivoirien
            </h2>
            <p className={styles.searchCardSubtitle}>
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
              placeholder="Rechercher une loi, un décret, un article ou un mot-clé (ex. : licenciement, SMIG, CNPS...)"
              className={styles.searchBarInput}
            />
            <button type="submit" className={styles.searchBarBtn} aria-label="Lancer la recherche">
              <span className={styles.searchBarBtnText}>Rechercher</span>
              <ArrowRightIcon />
            </button>
          </form>

          {/* SUGGESTIONS DE REQUÊTES POPULAIRES */}
          <div className={styles.searchSuggestionsWrapper}>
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
                Durée d&apos;essai
              </button>
            </div>
          </div>
        </div>

        {/* PIED DE COLONNE DE GAUCHE : ALIGNÉ AVEC LE PIED DU CARROUSEL */}
        <div className={styles.columnFooter}>
          <Link href="/recherche" className={styles.advancedSearchLink}>
            <span>Recherche avancée multicritères</span>
            <ArrowRightIcon />
          </Link>
        </div>
      </div>

      {/* ZONE DE DROITE — CARROUSEL AVEC IMAGE ET SANS TITRE/DESCRIPTION SOUS LA CARTE */}
      <div
        className={styles.heroColumn}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={() => setIsPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onKeyDown={handleKeyDown}
        aria-roledescription="carrousel"
        aria-label="Actualités juridiques et sociales récentes"
      >
        {/* EN-TÊTE DU CARROUSEL AVEC BADGE ET CONTRÔLES */}
        <div className={styles.columnHeader}>
          <div className={styles.headerEyebrow}>
            <span className={styles.carouselLivePulse} />
            <span>À LA UNE • VEILLE EN DIRECT</span>
          </div>

          <div className={styles.carouselControls}>
            <button
              type="button"
              onClick={handlePrev}
              className={styles.carouselNavBtn}
              aria-label="Actualité précédente"
            >
              <ArrowLeftIcon />
            </button>
            <span className={styles.carouselCounter}>
              {currentIndex + 1} / {cards.length}
            </span>
            <button
              type="button"
              onClick={handleNext}
              className={styles.carouselNavBtn}
              aria-label="Actualité suivante"
            >
              <ArrowRightIcon />
            </button>
          </div>
        </div>

        {/* CONTENEUR DU CARROUSEL AVEC TRANSITIONS FLUIDES */}
        <div className={styles.carouselViewport}>
          <div
            className={styles.carouselTrack}
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {cards.map((item, index) => (
              <div
                key={item.id}
                className={styles.carouselSlide}
                aria-hidden={index !== currentIndex}
              >
                <article className={styles.carouselCard}>
                  <Link href={item.href} className="absolute inset-0 z-10" aria-label={item.title}>
                    <span className="sr-only">{item.title}</span>
                  </Link>

                  {/* Cadre de prévisualisation visuelle type Mobbin / Socialeg Actualités avec image */}
                  <div className={styles.previewFrame}>
                    <div className={styles.previewTop}>
                      <span className={styles.previewBadge}>{item.badge}</span>
                      <span className={styles.previewTag}>{item.tag}</span>
                    </div>

                    {item.imageUrl && (
                      <div className={styles.previewImageWrapper}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          className={styles.previewImage}
                          loading="lazy"
                        />
                      </div>
                    )}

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
                </article>
              </div>
            ))}
          </div>
        </div>

        {/* PIED DU CARROUSEL AVEC INDICATEURS DE POSITION (DOTS) ET LIEN GLOBAL */}
        <div className={styles.columnFooter}>
          <div className={styles.carouselDots} role="tablist" aria-label="Indicateurs de position">
            {cards.map((_, idx) => (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={idx === currentIndex}
                aria-label={`Aller à la diapositive ${idx + 1}`}
                className={`${styles.carouselDot} ${idx === currentIndex ? styles.carouselDotActive : ""}`}
                onClick={() => setCurrentIndex(idx)}
              />
            ))}
          </div>

          <div className={styles.columnFooterRight}>
            {isPaused && (
              <span className={styles.carouselPausedNotice}>
                Pause
              </span>
            )}
            <Link href="/actualites" className={styles.carouselAllLink}>
              <span>Toutes les actualités</span>
              <ArrowRightIcon />
            </Link>
          </div>
        </div>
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

