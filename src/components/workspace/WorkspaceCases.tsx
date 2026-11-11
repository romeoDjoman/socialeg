"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type {
  LaravelOrganizationMembership,
  LaravelWorkspaceCase,
} from "@/server/laravel/types";
import styles from "./WorkspaceCases.module.css";

type WorkspaceCasesProps = {
  cases: LaravelWorkspaceCase[];
  memberships: LaravelOrganizationMembership[];
  state: "ready" | "configuration_required" | "unavailable";
};

const statusLabels: Record<LaravelWorkspaceCase["status"], string> = {
  draft: "Brouillon",
  submitted: "Envoyé",
  in_review: "En cours d’examen",
  closed: "Clôturé",
};

export function WorkspaceCases({ cases, memberships, state }: WorkspaceCasesProps) {
  const router = useRouter();
  const [scope, setScope] = useState<"personal" | "organization">("personal");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function createCase(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const title = String(form.get("title") ?? "").trim();
    const description = String(form.get("description") ?? "").trim();
    const organizationId = Number(form.get("organizationId"));

    if (!title) {
      setMessage("Indiquez un intitulé pour le dossier.");
      return;
    }

    if (scope === "organization" && !organizationId) {
      setMessage("Sélectionnez l’organisation concernée.");
      return;
    }

    setIsSubmitting(true);
    setMessage(null);

    try {
      const response = await fetch("/api/workspace/cases", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          scope,
          ...(scope === "organization" ? { organizationId } : {}),
          title,
          ...(description ? { description } : {}),
        }),
      });
      const payload = (await response.json()) as { error?: { message?: string } };

      if (!response.ok) {
        setMessage(payload.error?.message ?? "Le dossier n’a pas pu être créé.");
        return;
      }

      event.currentTarget.reset();
      setScope("personal");
      setMessage("Dossier créé. Il est visible uniquement selon les autorisations du serveur.");
      router.refresh();
    } catch {
      setMessage("Le service est momentanément indisponible.");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (state !== "ready") {
    return (
      <section className={styles.page} aria-labelledby="cases-title">
        <header className={styles.header}>
          <p className={styles.eyebrow}>DOSSIERS</p>
          <h1 id="cases-title">Vos dossiers</h1>
          <p>Les dossiers sont lus depuis l’espace de travail autorisé par Laravel.</p>
        </header>
        <div className={styles.notice} role="status">
          {state === "configuration_required"
            ? "La connexion au backend Laravel est requise pour consulter ou créer un dossier."
            : "Les dossiers sont momentanément indisponibles. Réessayez ultérieurement."}
        </div>
      </section>
    );
  }

  return (
    <section className={styles.page} aria-labelledby="cases-title">
      <header className={styles.header}>
        <p className={styles.eyebrow}>DOSSIERS</p>
        <h1 id="cases-title">Vos dossiers</h1>
        <p>
          Centralisez le suivi de vos sujets. L’accès à chaque dossier est vérifié par
          Laravel, selon son propriétaire, ses participants et son organisation.
        </p>
      </header>

      <form className={styles.form} onSubmit={createCase}>
        <div className={styles.formHeading}>
          <div>
            <p className={styles.sectionLabel}>NOUVEAU DOSSIER</p>
            <h2>Créer un espace de suivi</h2>
          </div>
          <span className={styles.neutralBadge}>Générique</span>
        </div>

        <fieldset className={styles.scopeFieldset}>
          <legend>Contexte du dossier</legend>
          <label>
            <input
              checked={scope === "personal"}
              name="scope"
              onChange={() => setScope("personal")}
              type="radio"
              value="personal"
            />
            <span>
              <strong>Personnel</strong>
              <small>Visible par vous et les personnes ajoutées explicitement.</small>
            </span>
          </label>
          <label>
            <input
              checked={scope === "organization"}
              disabled={memberships.length === 0}
              name="scope"
              onChange={() => setScope("organization")}
              type="radio"
              value="organization"
            />
            <span>
              <strong>Organisation</strong>
              <small>
                {memberships.length === 0
                  ? "Aucune organisation autorisée n’est disponible."
                  : "Réservé à une organisation où vous êtes membre actif."}
              </small>
            </span>
          </label>
        </fieldset>

        {scope === "organization" ? (
          <label className={styles.field}>
            <span>Organisation</span>
            <select defaultValue="" name="organizationId" required>
              <option disabled value="">
                Sélectionner une organisation
              </option>
              {memberships.map((membership) => (
                <option key={membership.id} value={membership.organization_id}>
                  {membership.organization.legal_name} · {membership.role}
                </option>
              ))}
            </select>
          </label>
        ) : null}

        <label className={styles.field}>
          <span>Intitulé</span>
          <input maxLength={255} name="title" required type="text" />
        </label>
        <label className={styles.field}>
          <span>Description <em>facultative</em></span>
          <textarea maxLength={10000} name="description" rows={4} />
        </label>

        <div className={styles.formFooter}>
          <p>
            La création ne qualifie pas une prestation et ne produit aucun avis juridique.
          </p>
          <button disabled={isSubmitting} type="submit">
            {isSubmitting ? "Création…" : "Créer le dossier"}
          </button>
        </div>
        {message ? <p className={styles.message} role="status">{message}</p> : null}
      </form>

      <section className={styles.listSection} aria-labelledby="existing-cases-title">
        <div className={styles.listHeading}>
          <p className={styles.sectionLabel}>SUIVI</p>
          <h2 id="existing-cases-title">Dossiers accessibles</h2>
        </div>
        {cases.length === 0 ? (
          <div className={styles.emptyState}>
            <h3>Aucun dossier accessible</h3>
            <p>Créez un dossier personnel ou sélectionnez une organisation autorisée.</p>
          </div>
        ) : (
          <div className={styles.caseGrid}>
            {cases.map((workspaceCase) => (
              <article className={styles.caseCard} key={workspaceCase.id}>
                <div className={styles.caseMeta}>
                  <span>{workspaceCase.scope === "personal" ? "Personnel" : "Organisation"}</span>
                  <span>{statusLabels[workspaceCase.status]}</span>
                </div>
                <Link href={`/dossiers/${workspaceCase.id}`} style={{ textDecoration: "none", color: "inherit" }}>
                  <h3 style={{ textDecoration: "underline", textUnderlineOffset: "3px" }}>{workspaceCase.title}</h3>
                </Link>
                {workspaceCase.description ? <p>{workspaceCase.description}</p> : null}
                <time dateTime={workspaceCase.updated_at}>
                  Mis à jour le {new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium" }).format(new Date(workspaceCase.updated_at))}
                </time>
              </article>
            ))}
          </div>
        )}
      </section>
    </section>
  );
}
