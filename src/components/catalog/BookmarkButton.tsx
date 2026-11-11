"use client";

import { useState } from "react";
import type { LaravelBookmark } from "@/server/laravel/types";
import styles from "./BookmarkButton.module.css";

type BookmarkButtonProps = {
  resourceId: number;
  resourceType: LaravelBookmark["resource_type"];
};

export function BookmarkButton({ resourceId, resourceType }: BookmarkButtonProps) {
  const [state, setState] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [message, setMessage] = useState("");

  async function saveBookmark() {
    setState("saving");
    setMessage("");

    try {
      const response = await fetch("/api/workspace/bookmarks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resourceId, resourceType }),
      });
      const payload = (await response.json()) as { error?: { message?: string } };

      if (!response.ok) {
        setState("error");
        setMessage(payload.error?.message ?? "Impossible d’enregistrer ce contenu.");
        return;
      }

      setState("saved");
      setMessage("Enregistré dans vos favoris.");
    } catch {
      setState("error");
      setMessage("Le service est momentanément indisponible.");
    }
  }

  return (
    <div className={styles.wrapper}>
      <button disabled={state === "saving" || state === "saved"} onClick={saveBookmark} type="button">
        {state === "saving" ? "Enregistrement…" : state === "saved" ? "Enregistré" : "Enregistrer"}
      </button>
      {message ? <span role="status">{message}</span> : null}
    </div>
  );
}
