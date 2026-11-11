"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { LaravelOrganizationMembership } from "@/server/laravel/types";
import styles from "./WorkspaceOrganizations.module.css";

type WorkspaceOrganizationsProps = {
  memberships: LaravelOrganizationMembership[];
  state: "ready" | "configuration_required" | "unavailable";
};

const roleLabels: Record<LaravelOrganizationMembership["role"], string> = {
  owner: "Propriétaire",
  rh_manager: "Responsable RH",
  authorized_representative: "Représentant autorisé",
};

export function WorkspaceOrganizations({ memberships, state }: WorkspaceOrganizationsProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function createOrganization(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const legalName = String(form.get("legalName") ?? "").trim();
    const identifier = String(form.get("identifier") ?? "").trim();

    if (!legalName) {
      setMessage("Indiquez la dénomination de l’organisation.");
      return;
    }

    setIsSubmitting(true);
    setMessage(null);

    try {
      const response = await fetch("/api/workspace/organizations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ legalName, ...(identifier ? { identifier } : {}) }),
      });
      const payload = (await response.json()) as { error?: { message?: string } };

      if (!response.ok) {
        setMessage(payload.error?.message ?? "Impossible de créer l’organisation.");
        return;
      }

      event.currentTarget.reset();
      setMessage("Organisation créée. Vous en êtes le propriétaire initial.");
      router.refresh();
    } catch {
      setMessage("Le service est momentanément indisponible.");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (state !== "ready") {
    return (
      <section className={styles.page} aria-labelledby="organizations-title">
        <header className={styles.header}>
          <p className={styles.eyebrow}>ORGANISATIONS</p>
          <h1 id="organizations-title">Vos contextes organisationnels</h1>
          <p>Les organisations sont gérées dans le backend Laravel commun à Socialeg Web et Mobile.</p>
        </header>
        <div className={styles.notice} role="status">
          {state === "configuration_required"
            ? "La connexion au backend Laravel est requise pour gérer les organisations."
            : "Les organisations sont momentanément indisponibles."}
        </div>
      </section>
    );
  }

  return (
    <section className={styles.page} aria-labelledby="organizations-title">
      <header className={styles.header}>
        <p className={styles.eyebrow}>ORGANISATIONS</p>
        <h1 id="organizations-title">Vos contextes organisationnels</h1>
        <p>Créez un contexte organisationnel ou consultez ceux où une délégation vous est accordée.</p>
      </header>

      <form className={styles.form} onSubmit={createOrganization}>
        <div>
          <p className={styles.sectionLabel}>NOUVELLE ORGANISATION</p>
          <h2>Créer un contexte</h2>
        </div>
        <label className={styles.field}>
          <span>Dénomination</span>
          <input maxLength={255} name="legalName" required type="text" />
        </label>
        <label className={styles.field}>
          <span>Identifiant <em>facultatif</em></span>
          <input maxLength={255} name="identifier" type="text" />
        </label>
        <div className={styles.formFooter}>
          <p>La création vous attribue le rôle initial de propriétaire. L’ajout de membres nécessite un flux d’invitation validé.</p>
          <button disabled={isSubmitting} type="submit">
            {isSubmitting ? "Création…" : "Créer l’organisation"}
          </button>
        </div>
        {message ? <p className={styles.message} role="status">{message}</p> : null}
      </form>

      <section className={styles.listSection} aria-labelledby="organization-list-title">
        <div className={styles.listHeading}>
          <p className={styles.sectionLabel}>ACCÈS ACTIFS</p>
          <h2 id="organization-list-title">Organisations accessibles</h2>
        </div>
        {memberships.length === 0 ? (
          <div className={styles.emptyState}>
            <h3>Aucune organisation accessible</h3>
            <p>Créez une organisation ou attendez une délégation autorisée.</p>
          </div>
        ) : (
          <div className={styles.grid}>
            {memberships.map((membership) => (
              <article className={styles.card} key={membership.id}>
                <span>{roleLabels[membership.role]}</span>
                <Link href={`/organisations/${membership.organization_id}`} style={{ textDecoration: "none", color: "inherit" }}>
                  <h3 style={{ textDecoration: "underline", textUnderlineOffset: "3px" }}>
                    {membership.organization.legal_name}
                  </h3>
                </Link>
                {membership.organization.identifier ? <p>{membership.organization.identifier}</p> : null}
              </article>
            ))}
          </div>
        )}
      </section>
    </section>
  );
}
