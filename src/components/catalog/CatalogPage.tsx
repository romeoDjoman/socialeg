"use client";

import { useState, useMemo, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { PublicHeader } from "@/components/layouts/PublicHeader";
import { PublicFooter } from "@/components/layouts/PublicFooter";
import { BookmarkButton } from "./BookmarkButton";
import type { LaravelBookmark } from "@/server/laravel/types";
import styles from "./CatalogPage.module.css";

export type CatalogItem = {
  id: number;
  title: string;
  description?: string | null;
  metadata?: string[];
  availability?: "available" | "restricted";
  bookmarkType?: LaravelBookmark["resource_type"];
  href?: string;
  badge?: string;
  tag?: string;
  ref?: string;
};

type CatalogPageProps = {
  eyebrow: string;
  title: string;
  description: string;
  items: CatalogItem[];
  state: "ready" | "configuration_required" | "unavailable";
  initialTag?: string;
};

const stateMessages = {
  configuration_required:
    "La connexion à l’API Laravel doit être configurée pour afficher ce contenu.",
  unavailable:
    "Le contenu est momentanément indisponible. Réessayez ultérieurement.",
} as const;

function SearchIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" style={{ width: 16, height: 16, color: "#94a3b8" }}>
      <path
        d="m14.5 14.5 3 3M15.3 9.1a6.2 6.2 0 1 1-12.4 0 6.2 6.2 0 0 1 12.4 0Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 20 20"
      fill="none"
      className={styles.actionArrow}
      aria-hidden="true"
    >
      <path
        d="M3 10h13M10.5 4.5 16 10l-5.5 5.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CatalogPageContent({
  eyebrow,
  title,
  description,
  items,
  state,
  initialTag,
}: CatalogPageProps) {
  const searchParams = useSearchParams();
  const domainParam = searchParams?.get("domain");
  const catParam = searchParams?.get("cat");

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState<string>("Tout");

  // Synchronisation avec les query params (ex: ?domain=travail ou ?domain=prevoyance)
  useEffect(() => {
    if (domainParam) {
      if (domainParam.toLowerCase().includes("travail")) {
        setSelectedTag("Droit du Travail");
      } else if (domainParam.toLowerCase().includes("prevoyance")) {
        setSelectedTag("Droit de la prévoyance sociale");
      }
    } else if (catParam) {
      setSelectedTag(catParam);
    } else if (initialTag) {
      setSelectedTag(initialTag);
    }
  }, [domainParam, catParam, initialTag]);

  // Extract filter tags from metadata or badges
  const availableTags = useMemo(() => {
    const tags = new Set<string>();
    items.forEach((item) => {
      if (item.badge) tags.add(item.badge);
      if (item.metadata?.[0]) tags.add(item.metadata[0]);
    });
    return ["Tout", ...Array.from(tags)];
  }, [items]);

  // Filter items
  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      const matchesTag =
        selectedTag === "Tout" ||
        item.badge === selectedTag ||
        item.metadata?.[0] === selectedTag ||
        (item.metadata && item.metadata.some((m) => m.toLowerCase().includes(selectedTag.toLowerCase())));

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

      <main className={styles.container}>
        {/* EN-TÊTE COLLECTION STYLE MOBBIN */}
        <header className={styles.header}>
          <p className={styles.eyebrow}>{eyebrow}</p>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.description}>{description}</p>
        </header>

        {/* BARRE D'OUTILS ET FILTRES STYLE MOBBIN */}
        {state === "ready" && items.length > 0 && (
          <div className={styles.toolbar}>
            <div className={styles.toolbarRow}>
              {/* Barre de recherche pill */}
              <div className={styles.searchBox}>
                <SearchIcon />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={`Rechercher un document, mot-clé ou référence…`}
                  className={styles.searchInput}
                  aria-label="Recherche dans la collection"
                />
              </div>

              {/* Filtres par étiquette / tags */}
              {availableTags.length > 1 && (
                <div className={styles.tagsList}>
                  {availableTags.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => setSelectedTag(tag)}
                      className={`${styles.tagPill} ${
                        selectedTag === tag ? styles.tagPillActive : ""
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className={styles.counterPill}>
              {filteredItems.length} {filteredItems.length > 1 ? "publications disponibles" : "publication disponible"}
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
            <p>Aucun document ne correspond à votre recherche ou filtre.</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedTag("Tout");
              }}
              className={styles.tagPill}
              style={{ width: "fit-content", marginTop: "1rem" }}
            >
              Réinitialiser les filtres
            </button>
          </div>
        ) : (
          <section className={styles.cardsGrid}>
            {filteredItems.map((item) => {
              const badgeLabel = item.badge || item.metadata?.[0] || "TEXTE OFFICIEL";
              const tagLabel = item.tag || item.metadata?.[1] || "En vigueur";
              const refLabel = item.ref || item.metadata?.[2] || "Socialeg";

              return (
                <article key={item.id} className={styles.card}>
                  {item.href && (
                    <Link href={item.href} className="absolute inset-0 z-10" aria-label={item.title}>
                      <span className="sr-only">{item.title}</span>
                    </Link>
                  )}

                  {/* Cadre Mobbin previewFrame */}
                  <div className={styles.previewFrame}>
                    <div className={styles.previewTop}>
                      <span className={styles.previewBadge}>{badgeLabel}</span>
                      <span className={styles.previewTag}>{tagLabel}</span>
                    </div>

                    <div className={styles.previewContent}>
                      <h3 className={styles.previewTitle}>{item.title}</h3>
                      {item.description && (
                        <p className={styles.previewSummary}>{item.description}</p>
                      )}
                    </div>

                    <div className={styles.previewBottom}>
                      <span className={styles.actionLink}>
                        <span>Consulter</span>
                        <ArrowIcon />
                      </span>

                      <div className="flex items-center gap-2 relative z-20">
                        {refLabel && (
                          <span className={styles.previewRef}>{refLabel}</span>
                        )}
                        {item.bookmarkType && (
                          <BookmarkButton resourceId={item.id} resourceType={item.bookmarkType} />
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Métadonnées Mobbin sous la carte */}
                  <div className={styles.cardMeta}>
                    <h4 className={styles.metaTitle}>{item.title}</h4>
                    <p className={styles.metaSubtitle}>
                      {item.metadata?.filter(Boolean).join(" • ") || "Droit social ivoirien"}
                    </p>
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

export function CatalogPage(props: CatalogPageProps) {
  return (
    <Suspense
      fallback={
        <div className={styles.page}>
          <PublicHeader />
          <main className={styles.container}>
            <div className={styles.header}>
              <span className={styles.eyebrow}>{props.eyebrow}</span>
              <h1 className={styles.title}>{props.title}</h1>
              <p className={styles.description}>{props.description}</p>
            </div>
          </main>
          <PublicFooter />
        </div>
      }
    >
      <CatalogPageContent {...props} />
    </Suspense>
  );
}
