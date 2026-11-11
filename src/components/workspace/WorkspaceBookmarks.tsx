"use client";

import { useState } from "react";
import type { LaravelBookmark } from "@/server/laravel/types";
import styles from "./WorkspaceBookmarks.module.css";

export type WorkspaceBookmarkItem = LaravelBookmark & {
  label: string;
  href: string;
};

type WorkspaceBookmarksProps = {
  items: WorkspaceBookmarkItem[];
  state: "ready" | "configuration_required" | "unavailable";
};

const resourceLabels: Record<LaravelBookmark["resource_type"], string> = {
  analysis: "Analyse",
  legal_document: "Texte / document",
  resource: "Ressource",
  news: "Actualité",
};

export function WorkspaceBookmarks({ items: initialItems, state }: WorkspaceBookmarksProps) {
  const [items, setItems] = useState(initialItems);
  const [message, setMessage] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  async function removeBookmark(bookmarkId: number) {
    setDeletingId(bookmarkId);
    setMessage(null);

    try {
      const response = await fetch(`/api/workspace/bookmarks/${bookmarkId}`, { method: "DELETE" });

      if (!response.ok) {
        const payload = (await response.json()) as { error?: { message?: string } };
        setMessage(payload.error?.message ?? "Impossible de retirer ce favori.");
        return;
      }

      setItems((current) => current.filter((item) => item.id !== bookmarkId));
    } catch {
      setMessage("Le service est momentanément indisponible.");
    } finally {
      setDeletingId(null);
    }
  }

  if (state !== "ready") {
    return (
      <section className={styles.page} aria-labelledby="bookmarks-title">
        <header className={styles.header}>
          <p className={styles.eyebrow}>FAVORIS</p>
          <h1 id="bookmarks-title">Vos contenus enregistrés</h1>
          <p>Retrouvez les contenus que vous avez choisi de conserver.</p>
        </header>
        <div className={styles.notice} role="status">
          {state === "configuration_required"
            ? "La connexion au backend Laravel est requise pour gérer les favoris."
            : "Les favoris sont momentanément indisponibles."}
        </div>
      </section>
    );
  }

  return (
    <section className={styles.page} aria-labelledby="bookmarks-title">
      <header className={styles.header}>
        <p className={styles.eyebrow}>FAVORIS</p>
        <h1 id="bookmarks-title">Vos contenus enregistrés</h1>
        <p>Ces favoris sont personnels et synchronisés avec votre compte Socialeg.</p>
      </header>

      {message ? <p className={styles.message} role="status">{message}</p> : null}

      {items.length === 0 ? (
        <div className={styles.emptyState}>
          <h2>Aucun favori enregistré</h2>
          <p>Utilisez « Enregistrer » sur une actualité, un texte, une analyse ou une ressource.</p>
        </div>
      ) : (
        <div className={styles.grid}>
          {items.map((item) => (
            <article className={styles.card} key={item.id}>
              <span className={styles.type}>{resourceLabels[item.resource_type]}</span>
              <h2>{item.label}</h2>
              <div className={styles.actions}>
                <a href={item.href}>Consulter</a>
                <button
                  disabled={deletingId === item.id}
                  onClick={() => removeBookmark(item.id)}
                  type="button"
                >
                  {deletingId === item.id ? "Retrait…" : "Retirer"}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
