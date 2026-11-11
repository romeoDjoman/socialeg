"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { LaravelOrganizationMembership } from "@/server/laravel/types";
import styles from "./WorkspaceOrganizationDetail.module.css";

type WorkspaceOrganizationDetailProps = {
  currentMembership: LaravelOrganizationMembership;
  members: LaravelOrganizationMembership[];
};

const roleLabels: Record<LaravelOrganizationMembership["role"], string> = {
  owner: "Propriétaire",
  rh_manager: "Responsable RH",
  authorized_representative: "Représentant autorisé",
};

export function WorkspaceOrganizationDetail({
  currentMembership,
  members,
}: WorkspaceOrganizationDetailProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const canManage = currentMembership.role === "owner" || currentMembership.role === "rh_manager";

  async function handleAddMember(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const userId = Number(form.get("userId"));
    const role = form.get("role") as LaravelOrganizationMembership["role"];

    if (!userId || !role) {
      setMessage("Veuillez saisir un identifiant d'utilisateur et un rôle.");
      return;
    }

    setIsSubmitting(true);
    setMessage(null);

    try {
      const response = await fetch(
        `/api/workspace/organizations/${currentMembership.organization_id}/members`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userId, role }),
        },
      );
      const data = await response.json();

      if (!response.ok) {
        setMessage(data.error?.message ?? "Impossible d'ajouter le collaborateur.");
        return;
      }

      event.currentTarget.reset();
      setMessage("Collaborateur ajouté / mis à jour avec succès.");
      router.refresh();
    } catch {
      setMessage("Erreur lors de l'opération.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <article className={styles.page}>
      <Link href="/organisations" className={styles.backLink}>
        ← Retour aux organisations
      </Link>

      <header className={styles.header}>
        <p className={styles.eyebrow}>ORGANISATION #{currentMembership.organization_id}</p>
        <div className={styles.titleRow}>
          <h1>{currentMembership.organization.legal_name}</h1>
          <span className={styles.roleBadge}>
            Votre rôle : {roleLabels[currentMembership.role]}
          </span>
        </div>
        {currentMembership.organization.identifier && (
          <p style={{ margin: 0, fontSize: "0.875rem", color: "var(--slg-color-text-secondary)" }}>
            Identifiant / RCCM : {currentMembership.organization.identifier}
          </p>
        )}
      </header>

      {message && <div className={styles.message} role="status">{message}</div>}

      <section className={styles.card}>
        <h2>Membres & Délégations RH ({members.length})</h2>
        <div className={styles.membersList}>
          {members.map((member) => (
            <div key={member.id} className={styles.memberItem}>
              <div>
                <strong>Utilisateur #{member.user_id}</strong>
                <span style={{ marginLeft: "0.5rem", color: "var(--slg-color-text-tertiary)" }}>
                  (Statut : {member.status === "active" ? "Actif" : "Révoqué"})
                </span>
              </div>
              <span className={styles.memberRole}>{roleLabels[member.role]}</span>
            </div>
          ))}
        </div>
      </section>

      {canManage && (
        <section className={styles.card}>
          <h2>Déléguer un accès / Ajouter un membre</h2>
          <form className={styles.form} onSubmit={handleAddMember}>
            <p style={{ margin: 0, fontSize: "0.875rem", color: "var(--slg-color-text-secondary)" }}>
              En tant que {roleLabels[currentMembership.role]}, vous pouvez habiliter un collaborateur
              sur cette organisation en indiquant son identifiant utilisateur Socialeg.
            </p>

            <label className={styles.field}>
              <span>Identifiant numérique de l’utilisateur (User ID)</span>
              <input name="userId" required type="number" min="1" placeholder="Ex: 42" />
            </label>

            <label className={styles.field}>
              <span>Rôle attribué</span>
              <select name="role" defaultValue="rh_manager" required>
                <option value="rh_manager">Responsable RH</option>
                <option value="authorized_representative">Représentant autorisé</option>
                {currentMembership.role === "owner" && (
                  <option value="owner">Propriétaire (Owner)</option>
                )}
              </select>
            </label>

            <button className={styles.button} type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Enregistrement…" : "Accorder la délégation"}
            </button>
          </form>
        </section>
      )}
    </article>
  );
}

