"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { SearchResult } from "@/app/api/search/route";

const desktopLinkClass =
  "w-fit transition-opacity ease-out hover:opacity-80 focus-visible:ring-4 focus-visible:ring-[hsl(var(--border-secondary)/80%)] -mx-12 flex h-44 items-center px-12 text-body-bold transition-colors! duration-150 ease-out hover:text-text-secondary text-text-primary";
const desktopIconClass =
  "socialeg-header__source-social-icon w-fit transition-opacity ease-out hover:opacity-80 focus-visible:ring-4 focus-visible:ring-[hsl(var(--border-secondary)/80%)] -mx-12 flex h-44 items-center justify-center px-12 text-text-primary transition-colors hover:text-text-secondary";

function SearchIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path
        d="m16 16-3.4-3.4M14.5 9.1a5.4 5.4 0 1 1-10.8 0 5.4 5.4 0 0 1 10.8 0Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor">
      <path d="M17.65 1H2.35C1.992 1 1.649 1.142 1.395 1.395A1.91 1.91 0 0 0 1 2.35v15.3c0 .358.142.702.395.955A1.91 1.91 0 0 0 2.35 19h15.3c.358 0 .702-.142.955-.395A1.91 1.91 0 0 0 19 17.65V2.35c0-.358-.142-.702-.395-.955A1.91 1.91 0 0 0 17.65 1ZM6.4 16.3H3.7V8.2h2.7v8.1ZM5.05 6.625a1.575 1.575 0 1 1 0-3.15 1.575 1.575 0 0 1 0 3.15ZM16.3 16.3h-2.7v-4.266c0-1.278-.54-1.737-1.242-1.737-.206.014-.407.067-.592.159a1.96 1.96 0 0 0-.485.375 1.94 1.94 0 0 0-.305.532 1.92 1.92 0 0 0-.076.608v4.329H8.2V8.2h2.61v1.17c.263-.401.625-.727 1.05-.947.426-.221.901-.329 1.38-.313 1.395 0 3.024.774 3.024 3.294l.036 4.896Z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor">
      <path d="M11.62 19v-7.18h2.42l.36-2.8h-2.78V7.24c0-.81.23-1.36 1.39-1.36h1.48V3.38c-.26-.03-1.13-.11-2.15-.11-2.13 0-3.59 1.3-3.59 3.69v2.06H6.38v2.8h2.35V19h2.89Z" />
    </svg>
  );
}

function MobbinMark() {
  return (
    <svg aria-hidden="true" className="socialeg-header__mark" viewBox="0 0 139 64" fill="currentColor">
      <path d="M84.3504 64H48.1695V47.315L32.569 63.9989 0 63.9841V29.9515L28.31 0H67.4439V15.9214L82.6881 0H116.593V26.1874H139V64H99.1163V48.208L84.3504 64Z" />
    </svg>
  );
}

function MenuIcon({ isOpen }: { isOpen: boolean }) {
  return (
    <span aria-hidden="true" className="relative block size-28">
      <span
        className="absolute left-4 top-[13px] h-[2px] w-[20px] rounded-full bg-current transition-transform duration-150 ease-out"
        style={{ transform: isOpen ? "translateY(0) rotate(45deg)" : "translateY(-4.5px)" }}
      />
      <span
        className="absolute left-4 top-[13px] h-[2px] w-[20px] rounded-full bg-current transition-transform duration-150 ease-out"
        style={{ transform: isOpen ? "translateY(0) rotate(-45deg)" : "translateY(4.5px)" }}
      />
    </span>
  );
}

export type HeaderUserSession = {
  email: string;
  name?: string;
};

export function PublicHeader() {
  const router = useRouter();
  const [session, setSession] = useState<HeaderUserSession | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const avatarLabel = (session?.name?.[0] || session?.email?.[0] || "S").toUpperCase();

  // Synchronisation session (BFF /api/auth/me + localStorage + custom events)
  useEffect(() => {
    let active = true;

    const syncSession = () => {
      // 1. Consultation rapide du localStorage pour réactivité immédiate
      try {
        const stored = window.localStorage.getItem("socialeg.session");
        if (stored) {
          const parsed = JSON.parse(stored);
          if (parsed?.email && active) {
            setSession({ email: parsed.email, name: parsed.name });
          }
        }
      } catch {}

      // 2. Vérification d'autorité via le BFF Next.js
      fetch("/api/auth/me")
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (!active) return;
          if (data?.user?.email) {
            const nextSession: HeaderUserSession = {
              email: data.user.email,
              name: [data.user.first_name, data.user.last_name].filter(Boolean).join(" ") || undefined,
            };
            setSession(nextSession);
            try {
              window.localStorage.setItem("socialeg.session", JSON.stringify(nextSession));
            } catch {}
          } else {
            setSession(null);
            try {
              window.localStorage.removeItem("socialeg.session");
            } catch {}
          }
        })
        .catch(() => {
          // Préserve la session existante en cas d'indisponibilité momentanée
        });
    };

    syncSession();
    window.addEventListener("storage", syncSession);
    window.addEventListener("socialeg-session-change", syncSession);

    return () => {
      active = false;
      window.removeEventListener("storage", syncSession);
      window.removeEventListener("socialeg-session-change", syncSession);
    };
  }, []);

  // Détection du scroll pour la transition de hauteur 92px -> 68px et la bordure
  useEffect(() => {
    const syncScrollState = () => setIsScrolled(window.scrollY > 20);

    syncScrollState();
    window.addEventListener("scroll", syncScrollState, { passive: true });
    return () => window.removeEventListener("scroll", syncScrollState);
  }, []);

  // Fermeture du modal de recherche sur Escape
  useEffect(() => {
    if (!isSearchOpen) return;

    searchInputRef.current?.focus();
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsSearchOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isSearchOpen]);

  // Recherche instantanée avec debounce
  useEffect(() => {
    const normalizedQuery = query.trim();
    if (!isSearchOpen || !normalizedQuery) {
      return;
    }

    let active = true;
    const timeout = window.setTimeout(() => {
      setIsSearching(true);
      setSearchError(null);

      fetch(`/api/search?q=${encodeURIComponent(normalizedQuery)}`)
        .then(async (res) => {
          if (!res.ok) {
            throw new Error("La recherche ne peut pas être chargée pour le moment.");
          }
          return res.json();
        })
        .then((data) => {
          if (active) {
            setResults(data.results || []);
          }
        })
        .catch((error: unknown) => {
          if (active) {
            setSearchError(
              error instanceof Error ? error.message : "La recherche ne peut pas être chargée pour le moment."
            );
          }
        })
        .finally(() => {
          if (active) setIsSearching(false);
        });
    }, 220);

    return () => {
      active = false;
      window.clearTimeout(timeout);
    };
  }, [isSearchOpen, query]);

  const openSearch = () => {
    setQuery("");
    setResults([]);
    setSearchError(null);
    setIsMobileOpen(false);
    setIsSearchOpen(true);
  };

  const goToSearch = () => {
    const normalizedQuery = query.trim();
    if (!normalizedQuery) return;
    setIsSearchOpen(false);
    router.push(`/recherche?q=${encodeURIComponent(normalizedQuery)}`);
  };

  const closeMobileMenu = () => setIsMobileOpen(false);

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch {}

    try {
      window.localStorage.removeItem("socialeg.session");
      window.dispatchEvent(new Event("socialeg-session-change"));
    } catch {}

    setSession(null);
    router.push("/");
    router.refresh();
  };

  return (
    <header
      className="Header-module__KHjLKa__header socialeg-header socialeg-header--source sticky top-0 z-[9999]"
      data-mobile-open={isMobileOpen}
      data-scrolled={isScrolled}
    >
      <nav
        aria-label="Navigation principale"
        className="Header-module__KHjLKa__primaryNav relative z-10 hidden flex-col justify-center min-768:flex"
      >
        <div className="socialeg-container flex items-center justify-between relative z-10 h-full">
          <div className="flex items-center gap-x-32">
            <Link
              className="flex h-44 items-center focus-visible:ring-4 focus-visible:ring-[hsl(var(--border-secondary)/80%)]"
              data-socialeg-nav-logo
              href="/"
              aria-label="Accueil Socialeg"
            >
              <MobbinMark />
            </Link>
            <div className="flex items-center gap-x-20">
              <Link className={desktopLinkClass} href="/actualites">
                Actualité sociale
              </Link>
              <Link className={desktopLinkClass} href="/textes">
                Documentation
              </Link>
              <Link className={desktopLinkClass} href="/modeles">
                Modèles &amp; guides
              </Link>
              <Link className={desktopLinkClass} href="/analyses">
                Analyses
              </Link>
              <Link className={desktopLinkClass} href="/espace">
                Espace métier
              </Link>
              <Link className={desktopLinkClass} href="/tarifs">
                Tarifs
              </Link>
            </div>
          </div>

          {!session && (
            <div className="socialeg-header__source-search-slot">
              <button
                aria-controls="socialeg-search-modal"
                aria-expanded={isSearchOpen}
                aria-haspopup="dialog"
                className="socialeg-header__source-search"
                onClick={openSearch}
                type="button"
              >
                <SearchIcon />
                <span>Rechercher dans Socialeg</span>
              </button>
            </div>
          )}

          <div
            className="relative flex items-center justify-end"
            data-socialeg-nav-account
          >
            <div className="flex items-center gap-x-24">
              <span aria-label="LinkedIn Socialeg — lien à renseigner" className={desktopIconClass} role="img">
                <LinkedInIcon />
              </span>
              <span aria-label="Facebook Socialeg — lien à renseigner" className={desktopIconClass} role="img">
                <FacebookIcon />
              </span>
              <span aria-hidden="true" className="h-28 w-px shrink-0 bg-border-secondary" />
              {session ? (
                <>
                  <Link
                    className="socialeg-header__source-avatar"
                    href="/compte"
                    aria-label={`Ouvrir le compte ${session.email}`}
                  >
                    {avatarLabel}
                  </Link>
                  <button
                    className="socialeg-header__source-session-action"
                    type="button"
                    onClick={handleLogout}
                  >
                    Déconnexion
                  </button>
                </>
              ) : (
                <Link
                  className="text-body-bold text-text-primary transition-colors! duration-150 ease-out hover:text-text-secondary flex h-44 items-center focus-visible:ring-4 focus-visible:ring-[hsl(var(--border-secondary)/80%)]"
                  href="/connexion"
                >
                  Connexion
                </Link>
              )}
            </div>
          </div>
        </div>
      </nav>

      <nav aria-label="Navigation mobile" className="Header-module__KHjLKa__mobileNav relative z-10 min-768:hidden">
        <div className="Header-module__KHjLKa__mobileBar socialeg-container flex items-center justify-between relative z-10">
          <Link
            className="flex h-44 items-center focus-visible:ring-4 focus-visible:ring-[hsl(var(--border-secondary)/80%)]"
            href="/"
            aria-label="Accueil Socialeg"
          >
            <MobbinMark />
          </Link>
          <div className="relative flex items-center">
            <button
              aria-controls="socialeg-mobile-nav-menu"
              aria-expanded={isMobileOpen}
              aria-label={isMobileOpen ? "Fermer la navigation" : "Ouvrir la navigation"}
              className="ml-8 flex size-36 items-center justify-center rounded-12 text-text-primary focus-visible:ring-4 focus-visible:ring-[hsl(var(--border-secondary)/80%)]"
              onClick={() => setIsMobileOpen((isOpen) => !isOpen)}
              type="button"
            >
              <MenuIcon isOpen={isMobileOpen} />
            </button>
          </div>
        </div>

        {isMobileOpen && (
          <div className="socialeg-header__mobile-menu" id="socialeg-mobile-nav-menu">
            <Link href="/actualites" onClick={closeMobileMenu}>
              Actualité sociale
            </Link>

            <div className="flex flex-col gap-1 py-1">
              <Link href="/textes" onClick={closeMobileMenu} className="font-semibold text-text-primary">
                Documentation officielle
              </Link>
              <div className="flex flex-col pl-3 border-l border-border-secondary text-sm gap-2 mt-1">
                <Link href="/textes?domain=travail" onClick={closeMobileMenu} className="text-text-secondary hover:text-text-primary">
                  Droit du Travail
                </Link>
                <Link href="/textes?domain=prevoyance" onClick={closeMobileMenu} className="text-text-secondary hover:text-text-primary">
                  Droit de la prévoyance sociale
                </Link>
                <Link href="/textes" onClick={closeMobileMenu} className="text-text-secondary hover:text-text-primary">
                  Tous les textes &amp; codes
                </Link>
                <Link href="/magazines" onClick={closeMobileMenu} className="text-text-secondary hover:text-text-primary">
                  Revues
                </Link>
                <Link href="/lexique" onClick={closeMobileMenu} className="text-text-secondary hover:text-text-primary">
                  Lexique du droit social
                </Link>
              </div>
            </div>

            <div className="flex flex-col gap-1 py-1">
              <Link href="/modeles" onClick={closeMobileMenu} className="font-semibold text-text-primary">
                Modèles &amp; guides
              </Link>
              <div className="flex flex-col pl-3 border-l border-border-secondary text-sm gap-2 mt-1">
                <Link href="/modeles" onClick={closeMobileMenu} className="text-text-secondary hover:text-text-primary">
                  Modèles &amp; trames types
                </Link>
                <Link href="/ressources" onClick={closeMobileMenu} className="text-text-secondary hover:text-text-primary">
                  Ressources &amp; guides pratiques
                </Link>
              </div>
            </div>

            <div className="flex flex-col gap-1 py-1">
              <Link href="/analyses" onClick={closeMobileMenu} className="font-semibold text-text-primary">
                Analyses d&apos;experts
              </Link>
              <div className="flex flex-col pl-3 border-l border-border-secondary text-sm gap-2 mt-1">
                <Link href="/analyses" onClick={closeMobileMenu} className="text-text-secondary hover:text-text-primary">
                  Toutes les analyses
                </Link>
                <Link href="/analyses?cat=jurisprudence" onClick={closeMobileMenu} className="text-text-secondary hover:text-text-primary">
                  Jurisprudence sociale
                </Link>
                <Link href="/analyses?cat=doctrine" onClick={closeMobileMenu} className="text-text-secondary hover:text-text-primary">
                  Doctrine &amp; Décryptages
                </Link>
              </div>
            </div>

            <div className="flex flex-col gap-1 py-1">
              <Link href="/espace" onClick={closeMobileMenu} className="font-semibold text-text-primary">
                Espace métier
              </Link>
              <div className="flex flex-col pl-3 border-l border-border-secondary text-sm gap-2 mt-1">
                <Link href="/services" onClick={closeMobileMenu} className="text-text-secondary hover:text-text-primary">
                  Services &amp; accompagnement
                </Link>
                <Link href="/outils" onClick={closeMobileMenu} className="text-text-secondary hover:text-text-primary">
                  Simulateurs professionnels
                </Link>
                <Link href="/employeurs" onClick={closeMobileMenu} className="text-text-secondary hover:text-text-primary">
                  Employeurs &amp; RH
                </Link>
                <Link href="/salaries" onClick={closeMobileMenu} className="text-text-secondary hover:text-text-primary">
                  Salariés &amp; Assurés
                </Link>
              </div>
            </div>

            <Link href="/tarifs" onClick={closeMobileMenu}>
              Tarif
            </Link>

            {!session && (
              <button type="button" onClick={openSearch}>
                Rechercher dans Socialeg
              </button>
            )}
            <div aria-label="Réseaux sociaux Socialeg" className="socialeg-header__mobile-social">
              <span aria-label="LinkedIn Socialeg — lien à renseigner" role="img">
                <LinkedInIcon />
              </span>
              <span aria-label="Facebook Socialeg — lien à renseigner" role="img">
                <FacebookIcon />
              </span>
            </div>
            {session ? (
              <>
                <Link href="/compte" onClick={closeMobileMenu}>
                  Mon compte
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    void handleLogout();
                    closeMobileMenu();
                  }}
                >
                  Déconnexion
                </button>
              </>
            ) : (
              <Link href="/connexion" onClick={closeMobileMenu}>
                Connexion
              </Link>
            )}
          </div>
        )}
      </nav>

      {isSearchOpen && (
        <div
          className="socialeg-search-modal"
          id="socialeg-search-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Recherche Socialeg"
        >
          <button
            className="socialeg-search-modal__backdrop"
            onClick={() => setIsSearchOpen(false)}
            type="button"
            aria-label="Fermer la recherche"
          />
          <div className="socialeg-search-modal__panel">
            <div className="socialeg-search-modal__field">
              <SearchIcon />
              <label className="sr-only" htmlFor="socialeg-modal-search">
                Rechercher dans Socialeg
              </label>
              <input
                id="socialeg-modal-search"
                ref={searchInputRef}
                value={query}
                onChange={(event) => {
                  const val = event.target.value;
                  setQuery(val);
                  if (!val.trim()) {
                    setResults([]);
                    setSearchError(null);
                    setIsSearching(false);
                  }
                }}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    goToSearch();
                  }
                }}
                placeholder="Rechercher un texte, une analyse ou un outil…"
                type="search"
              />
              <button onClick={() => setIsSearchOpen(false)} type="button">
                Fermer
              </button>
            </div>

            <div className="socialeg-search-modal__results" aria-live="polite">
              {query.trim().length === 0 ? (
                <p>Recherchez parmi les actualités, domaines, analyses et outils Socialeg.</p>
              ) : isSearching ? (
                <p>Recherche en cours…</p>
              ) : searchError ? (
                <p role="alert">{searchError}</p>
              ) : results.length > 0 ? (
                <>
                  {results.slice(0, 6).map((item) => (
                    <Link
                      key={`${item.type}-${item.id}`}
                      href={item.href}
                      onClick={() => setIsSearchOpen(false)}
                    >
                      <span>{item.label}</span>
                      <strong>{item.title}</strong>
                      <small>{item.summary}</small>
                    </Link>
                  ))}
                  <Link
                    href={`/recherche?q=${encodeURIComponent(query.trim())}`}
                    onClick={() => setIsSearchOpen(false)}
                  >
                    Voir tous les résultats
                  </Link>
                </>
              ) : (
                <p>Aucun contenu ne correspond à cette recherche.</p>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default PublicHeader;
