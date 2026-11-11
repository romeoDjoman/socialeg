"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { SearchResult } from "@/app/api/search/route";

const desktopLinkClass =
  "w-fit transition-opacity ease-out hover:opacity-80 focus-visible:ring-4 focus-visible:ring-[hsl(var(--blue-60)/50%)] -mx-12 flex h-44 items-center px-12 text-body-bold transition-colors! duration-150 ease-out hover:text-text-secondary text-text-primary";
const desktopIconClass =
  "socialeg-header__source-social-icon w-fit transition-opacity ease-out hover:opacity-80 focus-visible:ring-4 focus-visible:ring-[hsl(var(--blue-60)/50%)] -mx-12 flex h-44 items-center justify-center px-12 text-text-primary transition-colors hover:text-text-secondary";

function SearchIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" style={{ width: 16, height: 16 }}>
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
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" style={{ width: 16, height: 16 }}>
      <path d="M17.65 1H2.35C1.992 1 1.649 1.142 1.395 1.395A1.91 1.91 0 0 0 1 2.35v15.3c0 .358.142.702.395.955A1.91 1.91 0 0 0 2.35 19h15.3c.358 0 .702-.142.955-.395A1.91 1.91 0 0 0 19 17.65V2.35c0-.358-.142-.702-.395-.955A1.91 1.91 0 0 0 17.65 1ZM6.4 16.3H3.7V8.2h2.7v8.1ZM5.05 6.625a1.575 1.575 0 1 1 0-3.15 1.575 1.575 0 0 1 0 3.15ZM16.3 16.3h-2.7v-4.266c0-1.278-.54-1.737-1.242-1.737-.206.014-.407.067-.592.159a1.96 1.96 0 0 0-.485.375 1.94 1.94 0 0 0-.305.532 1.92 1.92 0 0 0-.076.608v4.329H8.2V8.2h2.61v1.17c.263-.401.625-.727 1.05-.947.426-.221.901-.329 1.38-.313 1.395 0 3.024.774 3.024 3.294l.036 4.896Z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" style={{ width: 16, height: 16 }}>
      <path d="M11.62 19v-7.18h2.42l.36-2.8h-2.78V7.24c0-.81.23-1.36 1.39-1.36h1.48V3.38c-.26-.03-1.13-.11-2.15-.11-2.13 0-3.59 1.3-3.59 3.69v2.06H6.38v2.8h2.35V19h2.89Z" />
    </svg>
  );
}

function MobbinMark() {
  return (
    <svg aria-hidden="true" className="socialeg-header__mark" viewBox="0 0 139 64" fill="currentColor" style={{ height: "20px", width: "43px" }}>
      <path d="M84.3504 64H48.1695V47.315L32.569 63.9989 0 63.9841V29.9515L28.31 0H67.4439V15.9214L82.6881 0H116.593V26.1874H139V64H99.1163V48.208L84.3504 64Z" />
    </svg>
  );
}

function MenuIcon({ isOpen }: { isOpen: boolean }) {
  return (
    <span aria-hidden="true" className="relative block size-28" style={{ position: "relative", display: "block", width: 28, height: 28 }}>
      <span
        style={{
          position: "absolute",
          left: 4,
          top: 13,
          height: 2,
          width: 20,
          borderRadius: 9999,
          backgroundColor: "currentColor",
          transition: "transform 0.15s ease",
          transform: isOpen ? "translateY(0) rotate(45deg)" : "translateY(-4.5px)",
        }}
      />
      <span
        style={{
          position: "absolute",
          left: 4,
          top: 13,
          height: 2,
          width: 20,
          borderRadius: 9999,
          backgroundColor: "currentColor",
          transition: "transform 0.15s ease",
          transform: isOpen ? "translateY(0) rotate(-45deg)" : "translateY(4.5px)",
        }}
      />
    </span>
  );
}

type UserSession = {
  id: number;
  email: string;
  first_name?: string | null;
  last_name?: string | null;
};

export function PublicHeader() {
  const router = useRouter();
  const [user, setUser] = useState<UserSession | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Sync session via BFF /api/auth/me
  useEffect(() => {
    let active = true;
    fetch("/api/auth/me")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data?.user) setUser(data.user);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  // Scroll detection
  useEffect(() => {
    const syncScroll = () => setIsScrolled(window.scrollY > 20);
    syncScroll();
    window.addEventListener("scroll", syncScroll, { passive: true });
    return () => window.removeEventListener("scroll", syncScroll);
  }, []);

  // Keyboard escape for search modal
  useEffect(() => {
    if (!isSearchOpen) return;
    searchInputRef.current?.focus();
    const closeOnEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsSearchOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isSearchOpen]);

  function openSearch() {
    setQuery("");
    setResults([]);
    setIsSearching(false);
    setIsMobileOpen(false);
    setIsSearchOpen(true);
  }

  // Live search query
  useEffect(() => {
    const q = query.trim();
    if (!isSearchOpen || !q) {
      return;
    }

    let active = true;
    const timeout = setTimeout(() => {
      setIsSearching(true);
      fetch(`/api/search?q=${encodeURIComponent(q)}`)
        .then((res) => (res.ok ? res.json() : { results: [] }))
        .then((data) => {
          if (active) setResults(data.results || []);
        })
        .catch(() => {})
        .finally(() => {
          if (active) setIsSearching(false);
        });
    }, 200);

    return () => {
      active = false;
      clearTimeout(timeout);
    };
  }, [isSearchOpen, query]);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    router.push("/");
    router.refresh();
  }

  const avatarLabel = (user?.first_name?.[0] || user?.email?.[0] || "S").toUpperCase();

  return (
    <header
      className="Header-module__KHjLKa__header socialeg-header socialeg-header--source sticky top-0 z-[9999] h-0"
      data-mobile-open={isMobileOpen}
      data-scrolled={isScrolled}
      style={{ position: "sticky", top: 0, zIndex: 9999, height: "60px", background: "rgba(255, 255, 255, 0.95)", backdropFilter: "blur(12px)", borderBottom: "1px solid #ededed" }}
    >
      <nav aria-label="Navigation principale" className="Header-module__KHjLKa__primaryNav relative z-10 flex h-full items-center justify-between px-20 max-w-[1728px] mx-auto">
        {/* LOGO & PRIMARY LINKS */}
        <div className="flex items-center gap-x-24">
          <Link
            className="w-fit transition-opacity ease-out hover:opacity-80 -mx-12 flex h-44 items-center px-12"
            href="/"
            aria-label="Accueil Socialeg"
          >
            <MobbinMark />
          </Link>
          <div className="hidden min-768:flex items-center gap-x-20">
            <Link className={desktopLinkClass} href="/">
              Socialeg
            </Link>
            <Link className={desktopLinkClass} href="/employeurs">
              Employeurs
            </Link>
            <Link className={desktopLinkClass} href="/salaries">
              Salariés
            </Link>
            <Link className={desktopLinkClass} href="/services">
              Prestations
            </Link>
            <Link className={desktopLinkClass} href="/outils">
              Outils
            </Link>
            <Link className={desktopLinkClass} href="/textes">
              Textes
            </Link>
            <Link className={desktopLinkClass} href="/tarifs">
              Tarifs
            </Link>
          </div>
        </div>

        {/* SEARCH TRIGGER */}
        <div className="hidden min-768:flex items-center mx-4">
          <button
            type="button"
            className="socialeg-header__source-search"
            onClick={openSearch}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "6px 14px",
              borderRadius: "999px",
              background: "#f5f5f5",
              border: "1px solid #e5e5e5",
              fontSize: "13px",
              color: "#717171",
              cursor: "pointer",
            }}
          >
            <SearchIcon />
            <span>Rechercher dans Socialeg…</span>
          </button>
        </div>

        {/* SOCIAL & AUTH ACTIONS */}
        <div className="flex items-center gap-x-16">
          <div className="hidden min-768:flex items-center gap-x-12">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn Socialeg"
              className={desktopIconClass}
            >
              <LinkedInIcon />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook Socialeg"
              className={desktopIconClass}
            >
              <FacebookIcon />
            </a>
            <span aria-hidden="true" style={{ width: 1, height: 20, background: "#e5e5e5", margin: "0 4px" }} />
          </div>

          {user ? (
            <div className="flex items-center gap-x-12">
              <Link
                href="/dossiers"
                className="hidden min-768:inline-flex text-body-bold text-text-primary hover:text-text-secondary text-sm"
                style={{ fontWeight: 600, fontSize: "13px" }}
              >
                Mes dossiers
              </Link>
              <Link
                href="/compte"
                className="socialeg-header__source-avatar"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  background: "#141414",
                  color: "#fff",
                  fontWeight: 700,
                  fontSize: "13px",
                }}
                aria-label={`Compte de ${user.email}`}
              >
                {avatarLabel}
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                style={{
                  background: "transparent",
                  border: "none",
                  color: "#717171",
                  fontSize: "13px",
                  cursor: "pointer",
                }}
              >
                Déconnexion
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-x-12">
              <Link
                href="/connexion"
                className="text-body-bold text-text-primary hover:text-text-secondary"
                style={{ fontSize: "13px", fontWeight: 600, padding: "0 8px" }}
              >
                Connexion
              </Link>
              <Link
                href="/inscription"
                style={{
                  background: "#141414",
                  color: "#ffffff",
                  fontSize: "13px",
                  fontWeight: 600,
                  padding: "6px 14px",
                  borderRadius: "999px",
                }}
              >
                S’inscrire
              </Link>
            </div>
          )}

          {/* MOBILE HAMBURGER BUTTON */}
          <button
            type="button"
            className="flex min-768:hidden items-center justify-center p-2 text-text-primary"
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            aria-label={isMobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
          >
            <MenuIcon isOpen={isMobileOpen} />
          </button>
        </div>
      </nav>

      {/* MOBILE DROPDOWN MENU */}
      {isMobileOpen && (
        <div
          className="socialeg-header__mobile-menu"
          id="socialeg-mobile-nav-menu"
          style={{
            position: "absolute",
            top: "60px",
            left: 0,
            right: 0,
            background: "#ffffff",
            borderBottom: "1px solid #ededed",
            padding: "20px 24px",
            display: "flex",
            flexDirection: "column",
            gap: "14px",
            boxShadow: "0 10px 25px rgba(0,0,0,0.06)",
          }}
        >
          <Link href="/" onClick={() => setIsMobileOpen(false)}>
            Accueil Socialeg
          </Link>
          <Link href="/employeurs" onClick={() => setIsMobileOpen(false)}>
            Employeurs &amp; RH
          </Link>
          <Link href="/salaries" onClick={() => setIsMobileOpen(false)}>
            Salariés &amp; Assurés
          </Link>
          <Link href="/services" onClick={() => setIsMobileOpen(false)}>
            Prestations Juridiques
          </Link>
          <Link href="/outils" onClick={() => setIsMobileOpen(false)}>
            Outils &amp; Simulateurs
          </Link>
          <Link href="/textes" onClick={() => setIsMobileOpen(false)}>
            Textes &amp; Codes
          </Link>
          <Link href="/tarifs" onClick={() => setIsMobileOpen(false)}>
            Tarifs &amp; Formules
          </Link>
          <button
            type="button"
            onClick={openSearch}
            style={{
              textAlign: "left",
              background: "#f5f5f5",
              border: "1px solid #e5e5e5",
              padding: "10px 14px",
              borderRadius: "8px",
              fontSize: "14px",
              color: "#717171",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <SearchIcon />
            <span>Rechercher dans Socialeg…</span>
          </button>
          {user ? (
            <>
              <Link href="/dossiers" onClick={() => setIsMobileOpen(false)}>
                Mes dossiers
              </Link>
              <Link href="/compte" onClick={() => setIsMobileOpen(false)}>
                Mon compte
              </Link>
              <button
                type="button"
                onClick={() => {
                  handleLogout();
                  setIsMobileOpen(false);
                }}
                style={{ textAlign: "left", background: "none", border: "none", color: "#e11d48" }}
              >
                Déconnexion
              </button>
            </>
          ) : (
            <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
              <Link
                href="/connexion"
                onClick={() => setIsMobileOpen(false)}
                style={{ flex: 1, textAlign: "center", padding: "10px", border: "1px solid #e5e5e5", borderRadius: "8px" }}
              >
                Connexion
              </Link>
              <Link
                href="/inscription"
                onClick={() => setIsMobileOpen(false)}
                style={{ flex: 1, textAlign: "center", padding: "10px", background: "#141414", color: "#fff", borderRadius: "8px" }}
              >
                S’inscrire
              </Link>
            </div>
          )}
        </div>
      )}

      {/* SEARCH MODAL DIALOG */}
      {isSearchOpen && (
        <div
          className="socialeg-search-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Recherche Socialeg"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 10000,
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "center",
            paddingTop: "10vh",
            background: "rgba(0, 0, 0, 0.4)",
            backdropFilter: "blur(4px)",
          }}
        >
          <div
            style={{ position: "absolute", inset: 0 }}
            onClick={() => setIsSearchOpen(false)}
          />
          <div
            className="socialeg-search-modal__panel"
            style={{
              position: "relative",
              background: "#ffffff",
              width: "min(640px, 92vw)",
              borderRadius: "16px",
              boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
              overflow: "hidden",
              border: "1px solid #ededed",
            }}
          >
            {/* INPUT ROW */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "16px 20px",
                borderBottom: "1px solid #ededed",
              }}
            >
              <SearchIcon />
              <input
                ref={searchInputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Rechercher une loi, un article, un décret, une prestation…"
                style={{
                  flex: 1,
                  border: "none",
                  outline: "none",
                  fontSize: "16px",
                  fontFamily: "inherit",
                }}
              />
              <button
                type="button"
                onClick={() => setIsSearchOpen(false)}
                style={{
                  background: "#f1f5f9",
                  border: "none",
                  borderRadius: "6px",
                  padding: "4px 8px",
                  fontSize: "12px",
                  color: "#64748b",
                  cursor: "pointer",
                }}
              >
                ESC
              </button>
            </div>

            {/* RESULTS LIST */}
            <div style={{ maxHeight: "380px", overflowY: "auto", padding: "12px 16px" }}>
              {isSearching ? (
                <div style={{ padding: "20px", textAlign: "center", color: "#64748b", fontSize: "14px" }}>
                  Recherche en cours…
                </div>
              ) : results.length > 0 ? (
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  {results.map((res) => (
                    <Link
                      key={res.id}
                      href={res.href}
                      onClick={() => setIsSearchOpen(false)}
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "2px",
                        padding: "10px 14px",
                        borderRadius: "8px",
                        textDecoration: "none",
                        transition: "background 0.15s ease",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = "#f8fafc")}
                      onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span style={{ fontSize: "11px", fontWeight: 700, color: "#2563eb", textTransform: "uppercase" }}>
                          {res.label}
                        </span>
                        <span style={{ fontSize: "11px", color: "#94a3b8" }}>Ouvrir →</span>
                      </div>
                      <span style={{ fontSize: "14px", fontWeight: 600, color: "#0f172a" }}>{res.title}</span>
                      <span style={{ fontSize: "12px", color: "#64748b", lineClamp: 1, overflow: "hidden", textOverflow: "ellipsis" }}>
                        {res.summary}
                      </span>
                    </Link>
                  ))}
                </div>
              ) : query.trim() ? (
                <div style={{ padding: "30px 20px", textAlign: "center", color: "#64748b", fontSize: "14px" }}>
                  Aucun résultat trouvé pour « {query} ».
                </div>
              ) : (
                <div style={{ padding: "20px", color: "#94a3b8", fontSize: "13px" }}>
                  Tapez au moins un mot-clé (ex: « licenciement », « congés », « préavis », « CNPS », « contrat »)…
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
