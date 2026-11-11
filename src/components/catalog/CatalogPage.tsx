"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { PublicHeader } from "@/components/layouts/PublicHeader";
import { PublicFooter } from "@/components/layouts/PublicFooter";
import { BookmarkButton } from "./BookmarkButton";
import type { LaravelBookmark } from "@/server/laravel/types";
import styles from "./CatalogPage.module.css";

type CatalogItem = {
  id: number;
  title: string;
  description?: string | null;
  metadata?: string[];
  availability?: "available" | "restricted";
  bookmarkType?: LaravelBookmark["resource_type"];
  href?: string;
};

type CatalogPageProps = {
  eyebrow: string;
  title: string;
  description: string;
  items: CatalogItem[];
  state: "ready" | "configuration_required" | "unavailable";
};

const stateMessages = {
  configuration_required:
    "La connexion à l’API Laravel doit être configurée pour afficher ce contenu.",
  unavailable:
    "Le contenu est momentanément indisponible. Réessayez ultérieurement.",
} as const;

function SearchIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" style={{ width: 16, height: 16 }}>
      <path
        d="m14.5 14.5 3 3M15.3 9.1a6.2 6.2 0 1 1-12.4 0 6.2 6.2 0 0 1 12.4 0Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" style={{ width: 16, height: 16 }}>
      <path
        d="M3 10h13M10.5 4.5 16 10l-5.5 5.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CatalogPage({
  eyebrow,
  title,
  description,
  items,
  state,
}: CatalogPageProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState("Tout");

  // Extract filter tags from metadata
  const availableTags = useMemo(() => {
    const tags = new Set<string>();
    items.forEach((item) => {
      if (item.metadata?.[0]) tags.add(item.metadata[0]);
    });
    return ["Tout", ...Array.from(tags)];
  }, [items]);

  // Filter items
  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      const matchesTag = selectedTag === "Tout" || item.metadata?.[0] === selectedTag;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        (item.description && item.description.toLowerCase().includes(q)) ||
        (item.metadata && item.metadata.some((m) => m.toLowerCase().includes(q)));
      return matchesTag && matchesQuery;
    });
  }, [items, searchQuery, selectedTag]);

  return (
    <div className={styles.pageWrapper}>
      <PublicHeader />

      <main className="socialeg-collection" style={{ margin: "0 auto", maxWidth: "1440px", padding: "64px 32px 96px" }}>
        {/* EN-TÊTE COLLECTION STYLE SOCIALEG_WEB */}
        <header className="socialeg-collection__intro" style={{ marginBottom: "2rem" }}>
          <p style={{ color: "#717171", fontSize: "13px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "8px" }}>
            {eyebrow}
          </p>
          <h1 style={{ fontSize: "clamp(32px, 4vw, 56px)", fontWeight: 700, letterSpacing: "-0.03em", color: "#141414", margin: "0 0 12px" }}>
            {title}
          </h1>
          <p style={{ fontSize: "17px", color: "#6e6e6e", maxWidth: "720px", lineHeight: 1.6, margin: 0 }}>
            {description}
          </p>
        </header>

        {/* RECHERCHE ET FILTRES DANS LA COLLECTION */}
        {state === "ready" && items.length > 0 && (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
              marginBottom: "2rem",
              paddingBottom: "1.5rem",
              borderBottom: "1px solid #ededed",
            }}
          >
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", alignItems: "center" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  background: "#f5f5f5",
                  border: "1px solid #e5e5e5",
                  borderRadius: "999px",
                  padding: "8px 16px",
                  flex: "1",
                  maxWidth: "400px",
                }}
              >
                <SearchIcon />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={`Rechercher dans ${title.toLowerCase()}…`}
                  style={{
                    border: "none",
                    background: "transparent",
                    outline: "none",
                    fontSize: "14px",
                    width: "100%",
                    fontFamily: "inherit",
                  }}
                />
              </div>

              {availableTags.length > 2 && (
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  {availableTags.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => setSelectedTag(tag)}
                      style={{
                        padding: "6px 14px",
                        borderRadius: "999px",
                        fontSize: "13px",
                        fontWeight: 600,
                        cursor: "pointer",
                        border: selectedTag === tag ? "1px solid #141414" : "1px solid #e5e5e5",
                        background: selectedTag === tag ? "#141414" : "#ffffff",
                        color: selectedTag === tag ? "#ffffff" : "#6e6e6e",
                        transition: "all 0.15s ease",
                      }}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div style={{ fontSize: "13px", color: "#858585" }}>
              {filteredItems.length} {filteredItems.length > 1 ? "documents trouvés" : "document trouvé"}
            </div>
          </div>
        )}

        {state !== "ready" ? (
          <aside className={styles.notice} role="status">
            <span className={styles.noticeDot} aria-hidden="true" />
            <p>{stateMessages[state]}</p>
          </aside>
        ) : items.length === 0 ? (
          <div className={styles.emptyState}>
            <h2>Aucun contenu publié</h2>
            <p>Les éléments publiés par l’équipe Socialeg apparaîtront ici.</p>
          </div>
        ) : filteredItems.length === 0 ? (
          <div className={styles.emptyState}>
            <h2>Aucun résultat</h2>
            <p>Aucun document ne correspond à votre filtre ou recherche.</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedTag("Tout");
              }}
              style={{
                marginTop: "1rem",
                padding: "8px 16px",
                background: "#141414",
                color: "#fff",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              Réinitialiser la recherche
            </button>
          </div>
        ) : (
          <section className="socialeg-collection__grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "20px" }}>
            {filteredItems.map((item, index) => {
              const formattedIndex = String(index + 1).padStart(2, "0");
              return (
                <article
                  key={item.id}
                  style={{
                    background: "#ffffff",
                    border: "1px solid #ededed",
                    borderRadius: "16px",
                    padding: "24px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "12px",
                    position: "relative",
                    transition: "all 0.2s ease",
                  }}
                  className={styles.collectionCard}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    {item.metadata?.[0] ? (
                      <span
                        style={{
                          fontSize: "11px",
                          fontWeight: 700,
                          textTransform: "uppercase",
                          letterSpacing: "0.05em",
                          color: "#2563eb",
                          background: "#eff6ff",
                          padding: "3px 8px",
                          borderRadius: "4px",
                        }}
                      >
                        {item.metadata[0]}
                      </span>
                    ) : (
                      <span style={{ fontSize: "11px", color: "#858585" }}>Texte</span>
                    )}
                    <span style={{ fontSize: "12px", fontWeight: 700, color: "#adadad" }}>
                      {formattedIndex}
                    </span>
                  </div>

                  {item.href ? (
                    <Link
                      href={item.href}
                      style={{
                        textDecoration: "none",
                        color: "inherit",
                        flex: 1,
                        display: "flex",
                        flexDirection: "column",
                        gap: "8px",
                      }}
                    >
                      <h2 style={{ fontSize: "17px", fontWeight: 700, lineHeight: 1.4, color: "#141414", margin: 0 }}>
                        {item.title}
                      </h2>
                      {item.description ? (
                        <p style={{ fontSize: "13px", color: "#6e6e6e", lineHeight: 1.5, margin: 0 }}>
                          {item.description}
                        </p>
                      ) : null}
                    </Link>
                  ) : (
                    <div style={{ flex: 1 }}>
                      <h2 style={{ fontSize: "17px", fontWeight: 700, lineHeight: 1.4, color: "#141414", margin: 0 }}>
                        {item.title}
                      </h2>
                      {item.description ? (
                        <p style={{ fontSize: "13px", color: "#6e6e6e", lineHeight: 1.5, margin: 0 }}>
                          {item.description}
                        </p>
                      ) : null}
                    </div>
                  )}

                  {item.metadata && item.metadata.length > 1 && (
                    <div style={{ fontSize: "12px", color: "#858585", display: "flex", gap: "8px", flexWrap: "wrap" }}>
                      {item.metadata.slice(1).map((val) => (
                        <span key={val}>• {val}</span>
                      ))}
                    </div>
                  )}

                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "auto", paddingTop: "8px", borderTop: "1px solid #f5f5f5" }}>
                    {item.href ? (
                      <Link
                        href={item.href}
                        style={{
                          fontSize: "13px",
                          fontWeight: 600,
                          color: "#141414",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "6px",
                          textDecoration: "none",
                        }}
                      >
                        <span>Consulter</span>
                        <ArrowIcon />
                      </Link>
                    ) : <span />}

                    {item.bookmarkType ? (
                      <BookmarkButton resourceId={item.id} resourceType={item.bookmarkType} />
                    ) : null}
                  </div>
                </article>
              );
            })}
          </section>
        )}
      </main>

      <PublicFooter />
    </div>
  );
}
