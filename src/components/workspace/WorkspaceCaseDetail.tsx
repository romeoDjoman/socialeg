"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type {
  LaravelWorkspaceCase,
  LaravelWorkspaceCaseMessage,
  LaravelWorkspaceDocument,
} from "@/server/laravel/types";
import styles from "./WorkspaceCaseDetail.module.css";

type WorkspaceCaseDetailProps = {
  workspaceCase: LaravelWorkspaceCase;
  documents: LaravelWorkspaceDocument[];
  messages: LaravelWorkspaceCaseMessage[];
};

const statusLabels: Record<LaravelWorkspaceCase["status"], string> = {
  draft: "Brouillon",
  submitted: "Envoyé",
  in_review: "En cours d’examen",
  closed: "Clôturé",
};

export function WorkspaceCaseDetail({
  workspaceCase,
  documents,
  messages,
}: WorkspaceCaseDetailProps) {
  const router = useRouter();
  const [status, setStatus] = useState(workspaceCase.status);
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [newChatMessage, setNewChatMessage] = useState("");
  const [isSendingMessage, setIsSendingMessage] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function handleSendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!newChatMessage.trim()) return;

    setIsSendingMessage(true);
    setMessage(null);

    try {
      const response = await fetch(`/api/workspace/cases/${workspaceCase.id}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: newChatMessage.trim() }),
      });
      const data = await response.json();

      if (!response.ok) {
        setMessage(data.error?.message ?? "Erreur lors de l’envoi du message.");
        return;
      }

      setNewChatMessage("");
      router.refresh();
    } catch {
      setMessage("Erreur lors de l’envoi du message.");
    } finally {
      setIsSendingMessage(false);
    }
  }

  async function handleStatusChange(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsUpdatingStatus(true);
    setMessage(null);

    try {
      const response = await fetch(`/api/workspace/cases/${workspaceCase.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const data = await response.json();

      if (!response.ok) {
        setMessage(data.error?.message ?? "Erreur lors de la mise à jour du statut.");
        return;
      }

      setMessage("Statut du dossier mis à jour avec succès.");
      router.refresh();
    } catch {
      setMessage("Impossible de mettre à jour le statut.");
    } finally {
      setIsUpdatingStatus(false);
    }
  }

  async function handleUploadDocument(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    form.append("workspaceCaseId", String(workspaceCase.id));

    const file = form.get("file");
    if (!(file instanceof File) || file.size === 0) {
      setMessage("Veuillez sélectionner un fichier valide.");
      return;
    }

    setIsUploading(true);
    setMessage(null);

    try {
      const response = await fetch("/api/workspace/documents", {
        method: "POST",
        body: form,
      });
      const data = await response.json();

      if (!response.ok) {
        setMessage(data.error?.message ?? "Le document n’a pas pu être déposé.");
        return;
      }

      event.currentTarget.reset();
      setMessage("Document rattaché au dossier avec succès.");
      router.refresh();
    } catch {
      setMessage("Erreur lors du dépôt du document.");
    } finally {
      setIsUploading(false);
    }
  }

  return (
    <article className={styles.page}>
      <Link href="/dossiers" className={styles.backLink}>
        ← Retour aux dossiers
      </Link>

      <header className={styles.header}>
        <p className={styles.eyebrow}>
          DOSSIER {workspaceCase.scope === "personal" ? "PERSONNEL" : "ORGANISATIONNEL"} #{workspaceCase.id}
        </p>
        <div className={styles.titleRow}>
          <h1>{workspaceCase.title}</h1>
          <span className={`${styles.statusBadge} ${styles[`status_${workspaceCase.status}`]}`}>
            {statusLabels[workspaceCase.status]}
          </span>
        </div>
        <div className={styles.metaRow}>
          <span>
            Créé le{" "}
            {new Intl.DateTimeFormat("fr-FR", { dateStyle: "long" }).format(
              new Date(workspaceCase.created_at),
            )}
          </span>
          {workspaceCase.submitted_at && (
            <span>
              Soumis le{" "}
              {new Intl.DateTimeFormat("fr-FR", { dateStyle: "long" }).format(
                new Date(workspaceCase.submitted_at),
              )}
            </span>
          )}
          <span>
            Dernière mise à jour :{" "}
            {new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium" }).format(
              new Date(workspaceCase.updated_at),
            )}
          </span>
        </div>
      </header>

      {workspaceCase.description && (
        <section className={styles.section}>
          <div className={styles.sectionHeading}>
            <h2>Description & Objet</h2>
          </div>
          <div className={styles.descriptionBox}>
            <p>{workspaceCase.description}</p>
          </div>
        </section>
      )}

      {message && <div className={styles.message} role="status">{message}</div>}

      <section className={styles.section}>
        <div className={styles.sectionHeading}>
          <h2>Statut & Cycle de vie</h2>
        </div>
        <div className={styles.actionCard}>
          <form className={styles.statusForm} onSubmit={handleStatusChange}>
            <label className={styles.field} style={{ flex: 1, minWidth: "200px" }}>
              <span>Changer le statut</span>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as LaravelWorkspaceCase["status"])}
                disabled={isUpdatingStatus}
              >
                <option value="draft">Brouillon</option>
                <option value="submitted">Envoyé</option>
                <option value="in_review">En cours d’examen</option>
                <option value="closed">Clôturé</option>
              </select>
            </label>
            <button className={styles.button} type="submit" disabled={isUpdatingStatus || status === workspaceCase.status}>
              {isUpdatingStatus ? "Enregistrement…" : "Mettre à jour le statut"}
            </button>
          </form>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeading}>
          <h2>Pièces & Documents associés ({documents.length})</h2>
        </div>

        {documents.length === 0 ? (
          <div className={styles.emptyBox}>
            Aucun document n’est rattaché à ce dossier pour l’instant.
          </div>
        ) : (
          <div className={styles.documentList}>
            {documents.map((doc) => (
              <div key={doc.id} className={styles.documentItem}>
                <div className={styles.documentInfo}>
                  <span className={styles.documentName}>{doc.original_name}</span>
                  <span className={styles.documentDetails}>
                    {doc.classification === "confidential" ? "Confidentiel" : "Restreint"} • {doc.mime_type} • Ajouté le {new Intl.DateTimeFormat("fr-FR", { dateStyle: "short" }).format(new Date(doc.created_at))}
                  </span>
                </div>
                <a
                  href={`/api/workspace/documents/${doc.id}/download`}
                  className={styles.downloadButton}
                  download
                >
                  Télécharger
                </a>
              </div>
            ))}
          </div>
        )}

        <div className={styles.actionCard}>
          <form onSubmit={handleUploadDocument} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <h3 style={{ margin: 0, fontSize: "var(--text-md)" }}>Rattacher un document au dossier</h3>
            <label className={styles.field}>
              <span>Sélectionner le fichier</span>
              <input name="file" required type="file" />
            </label>
            <label className={styles.field}>
              <span>Classification</span>
              <select name="classification" defaultValue="restricted">
                <option value="restricted">Restreint</option>
                <option value="confidential">Confidentiel</option>
              </select>
            </label>
            <button className={styles.button} type="submit" disabled={isUploading}>
              {isUploading ? "Dépôt en cours…" : "Rattacher le document"}
            </button>
          </form>
        </div>
      </section>

      {/* MESSAGERIE ET ÉCHANGES LIÉS AU DOSSIER */}
      <section className={styles.section}>
        <div className={styles.sectionHeading}>
          <h2>Échanges & Notes du dossier ({messages.length})</h2>
        </div>

        {messages.length === 0 ? (
          <div className={styles.emptyBox}>
            Aucun message ou note n’a été échangé sur ce dossier. Vous pouvez poser une question ou ajouter une note ci-dessous.
          </div>
        ) : (
          <div className={styles.chatBox}>
            {messages.map((msg) => {
              const authorName = [msg.user?.first_name, msg.user?.last_name].filter(Boolean).join(" ") || msg.user?.email || `Utilisateur #${msg.user_id}`;
              return (
                <div key={msg.id} className={styles.chatMessage}>
                  <div className={styles.chatMessageHeader}>
                    <span className={styles.chatAuthor}>{authorName}</span>
                    <time dateTime={msg.created_at}>
                      {new Intl.DateTimeFormat("fr-FR", { dateStyle: "short", timeStyle: "short" }).format(new Date(msg.created_at))}
                    </time>
                  </div>
                  <div className={styles.chatContent}>{msg.content}</div>
                </div>
              );
            })}
          </div>
        )}

        <div className={styles.actionCard}>
          <form onSubmit={handleSendMessage} style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            <h3 style={{ margin: 0, fontSize: "var(--text-md)" }}>Ajouter un message ou une note</h3>
            <label className={styles.field}>
              <span>Votre message</span>
              <textarea
                rows={3}
                required
                value={newChatMessage}
                onChange={(e) => setNewChatMessage(e.target.value)}
                placeholder="Rédigez un message, une question ou une précision pour le traitement du dossier..."
              />
            </label>
            <button className={styles.button} type="submit" disabled={isSendingMessage || !newChatMessage.trim()}>
              {isSendingMessage ? "Envoi…" : "Envoyer le message"}
            </button>
          </form>
        </div>
      </section>
    </article>
  );
}

