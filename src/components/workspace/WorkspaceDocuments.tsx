"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import type {
  LaravelWorkspaceCase,
  LaravelWorkspaceDocument,
} from "@/server/laravel/types";
import styles from "./WorkspaceDocuments.module.css";

type WorkspaceDocumentsProps = {
  documents: LaravelWorkspaceDocument[];
  cases: LaravelWorkspaceCase[];
  state: "ready" | "configuration_required" | "unavailable";
};

function formatFileSize(bytes: number | null) {
  if (bytes === null || bytes === undefined) {
    return "Taille non renseignée";
  }

  if (bytes < 1024) {
    return `${bytes} o`;
  }

  return `${(bytes / 1024 / 1024).toLocaleString("fr-FR", { maximumFractionDigits: 1 })} Mo`;
}

export function WorkspaceDocuments({ documents, cases, state }: WorkspaceDocumentsProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [sharingDocId, setSharingDocId] = useState<number | null>(null);
  const [shareRecipientId, setShareRecipientId] = useState("");
  const [sharePermission, setSharePermission] = useState<"read" | "contribute">("read");
  const [isSharing, setIsSharing] = useState(false);

  async function handleShareDocument(event: FormEvent<HTMLFormElement>, documentId: number) {
    event.preventDefault();
    const recipientUserId = Number(shareRecipientId);

    if (!recipientUserId || recipientUserId <= 0) {
      setMessage("Veuillez indiquer un identifiant d'utilisateur valide.");
      return;
    }

    setIsSharing(true);
    setMessage(null);

    try {
      const response = await fetch(`/api/workspace/documents/${documentId}/grants`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          recipientUserId,
          permission: sharePermission,
        }),
      });
      const data = await response.json();

      if (!response.ok) {
        setMessage(data.error?.message ?? "Impossible d'accorder le partage.");
        return;
      }

      setMessage("Partage accordé avec succès. L'accès reste révocable à tout moment.");
      setSharingDocId(null);
      setShareRecipientId("");
      router.refresh();
    } catch {
      setMessage("Erreur lors du partage du document.");
    } finally {
      setIsSharing(false);
    }
  }

  async function uploadDocument(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const file = form.get("file");

    if (!(file instanceof File) || file.size === 0) {
      setMessage("Choisissez un fichier à déposer.");
      return;
    }

    setIsSubmitting(true);
    setMessage(null);

    try {
      const response = await fetch("/api/workspace/documents", {
        method: "POST",
        body: form,
      });
      const payload = (await response.json()) as { error?: { message?: string } };

      if (!response.ok) {
        setMessage(payload.error?.message ?? "Le document n’a pas pu être déposé.");
        return;
      }

      event.currentTarget.reset();
      setMessage("Document déposé. Il reste privé jusqu’à un partage explicite.");
      router.refresh();
    } catch {
      setMessage("Le service est momentanément indisponible.");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (state !== "ready") {
    return (
      <section className={styles.page} aria-labelledby="documents-title">
        <header className={styles.header}>
          <p className={styles.eyebrow}>DOCUMENTS</p>
          <h1 id="documents-title">Vos documents</h1>
          <p>Les documents sont conservés sur le stockage privé relié à Laravel.</p>
        </header>
        <div className={styles.notice} role="status">
          {state === "configuration_required"
            ? "La connexion au backend Laravel est requise pour consulter ou déposer un document."
            : "Les documents sont momentanément indisponibles. Réessayez ultérieurement."}
        </div>
      </section>
    );
  }

  return (
    <section className={styles.page} aria-labelledby="documents-title">
      <header className={styles.header}>
        <p className={styles.eyebrow}>DOCUMENTS</p>
        <h1 id="documents-title">Vos documents</h1>
        <p>
          Déposez et consultez vos pièces dans un espace privé. Un employeur ou un autre
          participant ne reçoit aucun accès par défaut.
        </p>
      </header>

      <form className={styles.form} onSubmit={uploadDocument}>
        <div className={styles.formHeading}>
          <div>
            <p className={styles.sectionLabel}>DÉPÔT PRIVÉ</p>
            <h2>Ajouter un document</h2>
          </div>
          <span className={styles.neutralBadge}>Jusqu’à 10 Mo</span>
        </div>

        <label className={styles.field}>
          <span>Fichier</span>
          <input name="file" required type="file" />
        </label>
        <div className={styles.twoColumns}>
          <label className={styles.field}>
            <span>Rattacher à un dossier <em>facultatif</em></span>
            <select defaultValue="" name="workspaceCaseId">
              <option value="">Aucun dossier</option>
              {cases.map((workspaceCase) => (
                <option key={workspaceCase.id} value={workspaceCase.id}>
                  {workspaceCase.title}
                </option>
              ))}
            </select>
          </label>
          <label className={styles.field}>
            <span>Classification</span>
            <select defaultValue="restricted" name="classification">
              <option value="restricted">Restreint</option>
              <option value="confidential">Confidentiel</option>
            </select>
          </label>
        </div>

        <div className={styles.formFooter}>
          <p>
            Le stockage est privé. Le partage avec une autre personne nécessite une
            autorisation distincte et révocable.
          </p>
          <button disabled={isSubmitting} type="submit">
            {isSubmitting ? "Dépôt…" : "Déposer le document"}
          </button>
        </div>
        {message ? <p className={styles.message} role="status">{message}</p> : null}
      </form>

      <section className={styles.listSection} aria-labelledby="documents-list-title">
        <div className={styles.listHeading}>
          <p className={styles.sectionLabel}>BIBLIOTHÈQUE PRIVÉE</p>
          <h2 id="documents-list-title">Documents accessibles</h2>
        </div>
        {documents.length === 0 ? (
          <div className={styles.emptyState}>
            <h3>Aucun document accessible</h3>
            <p>Les documents que vous déposez ou qui vous sont partagés apparaîtront ici.</p>
          </div>
        ) : (
          <div className={styles.documentGrid}>
            {documents.map((document) => (
              <article className={styles.documentCard} key={document.id}>
                <div className={styles.documentMeta}>
                  <span>{document.classification === "confidential" ? "Confidentiel" : "Restreint"}</span>
                  <span>{formatFileSize(document.byte_size)}</span>
                </div>
                <h3>{document.original_name}</h3>
                <p>{document.mime_type}</p>
                {document.workspace_case_id ? <p>Dossier #{document.workspace_case_id}</p> : null}
                <div className={styles.documentFooter}>
                  <time dateTime={document.updated_at}>
                    Mis à jour le {new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium" }).format(new Date(document.updated_at))}
                  </time>
                  <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                    <button
                      type="button"
                      onClick={() => setSharingDocId(sharingDocId === document.id ? null : document.id)}
                      style={{
                        background: "none",
                        border: "none",
                        color: "var(--slg-color-brand-700)",
                        fontSize: "var(--slg-text-xs)",
                        fontWeight: 700,
                        cursor: "pointer",
                        textDecoration: "underline",
                      }}
                    >
                      {sharingDocId === document.id ? "Fermer" : "Partager"}
                    </button>
                    <a href={`/api/workspace/documents/${document.id}/download`}>Télécharger</a>
                  </div>
                </div>

                {sharingDocId === document.id && (
                  <form
                    onSubmit={(e) => handleShareDocument(e, document.id)}
                    style={{
                      marginTop: "1rem",
                      padding: "1rem",
                      background: "var(--slg-color-surface-hover, #f8fafc)",
                      borderRadius: "var(--slg-radius-sm)",
                      border: "1px solid var(--slg-color-border-default)",
                      display: "flex",
                      flexDirection: "column",
                      gap: "0.75rem",
                    }}
                  >
                    <span style={{ fontSize: "var(--slg-text-xs)", fontWeight: 700, color: "var(--slg-color-brand-800)" }}>
                      Partage explicite (Grant d’accès)
                    </span>
                    <label style={{ display: "flex", flexDirection: "column", gap: "0.25rem", fontSize: "0.8rem", fontWeight: 600 }}>
                      <span>ID Utilisateur destinataire</span>
                      <input
                        type="number"
                        min="1"
                        required
                        value={shareRecipientId}
                        onChange={(e) => setShareRecipientId(e.target.value)}
                        placeholder="Ex: 12"
                        style={{ padding: "0.4rem", borderRadius: "4px", border: "1px solid var(--slg-color-border-default)" }}
                      />
                    </label>
                    <label style={{ display: "flex", flexDirection: "column", gap: "0.25rem", fontSize: "0.8rem", fontWeight: 600 }}>
                      <span>Droit accordé</span>
                      <select
                        value={sharePermission}
                        onChange={(e) => setSharePermission(e.target.value as "read" | "contribute")}
                        style={{ padding: "0.4rem", borderRadius: "4px", border: "1px solid var(--slg-color-border-default)" }}
                      >
                        <option value="read">Lecture seule</option>
                        <option value="contribute">Contribution</option>
                      </select>
                    </label>
                    <div style={{ display: "flex", gap: "0.5rem" }}>
                      <button
                        type="submit"
                        disabled={isSharing}
                        style={{
                          background: "var(--slg-color-brand-800)",
                          color: "#fff",
                          border: "none",
                          borderRadius: "4px",
                          padding: "0.4rem 0.8rem",
                          fontSize: "0.8rem",
                          fontWeight: 700,
                          cursor: "pointer",
                        }}
                      >
                        {isSharing ? "Partage…" : "Confirmer le partage"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setSharingDocId(null)}
                        style={{
                          background: "transparent",
                          border: "1px solid var(--slg-color-border-default)",
                          borderRadius: "4px",
                          padding: "0.4rem 0.8rem",
                          fontSize: "0.8rem",
                          cursor: "pointer",
                        }}
                      >
                        Annuler
                      </button>
                    </div>
                  </form>
                )}
              </article>
            ))}
          </div>
        )}
      </section>
    </section>
  );
}
