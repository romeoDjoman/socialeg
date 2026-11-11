"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import type { LaravelOrganizationMembership } from "@/server/laravel/types";
import styles from "./ServiceRequestForm.module.css";

type ServiceRequestFormProps = {
  serviceCode: string;
  serviceTitle: string;
  memberships: LaravelOrganizationMembership[];
};

export function ServiceRequestForm({
  serviceCode,
  serviceTitle,
  memberships,
}: ServiceRequestFormProps) {
  const router = useRouter();
  const [scope, setScope] = useState<"personal" | "organization">("personal");
  const [organizationId, setOrganizationId] = useState<string>(
    memberships[0]?.organization_id ? String(memberships[0].organization_id) : "",
  );
  const [title, setTitle] = useState(
    serviceTitle ? `Demande : ${serviceTitle}` : "",
  );
  const [description, setDescription] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!title.trim()) {
      setMessage("Veuillez renseigner un objet pour votre dossier.");
      return;
    }

    if (scope === "organization" && !organizationId) {
      setMessage("Veuillez sélectionner une organisation.");
      return;
    }

    setIsSubmitting(true);
    setMessage(null);

    try {
      // 1. Create Workspace Case
      const caseResponse = await fetch("/api/workspace/cases", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          scope,
          ...(scope === "organization" ? { organizationId: Number(organizationId) } : {}),
          title: title.trim(),
          description: `[Prestation demandée : ${serviceCode || "Générale"}]\n\n${description.trim()}`,
        }),
      });

      const caseData = await caseResponse.json();
      if (!caseResponse.ok) {
        setMessage(caseData.error?.message ?? "Erreur lors de la création du dossier.");
        setIsSubmitting(false);
        return;
      }

      const createdCase = caseData.data;

      // 2. If a file is selected, upload it attached to this case
      const form = new FormData(event.currentTarget);
      const file = form.get("file");

      if (file instanceof File && file.size > 0) {
        const docFormData = new FormData();
        docFormData.append("file", file);
        docFormData.append("workspaceCaseId", String(createdCase.id));
        docFormData.append("classification", "confidential");

        await fetch("/api/workspace/documents", {
          method: "POST",
          body: docFormData,
        });
      }

      // 3. Mark the case as submitted
      await fetch(`/api/workspace/cases/${createdCase.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "submitted" }),
      });

      // Redirect to the newly created case
      router.push(`/dossiers/${createdCase.id}`);
    } catch {
      setMessage("Une erreur est survenue lors de l'enregistrement de votre demande.");
      setIsSubmitting(false);
    }
  }

  return (
    <article className={styles.page}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>
          DEMANDE DE PRESTATION {serviceCode ? `• ${serviceCode}` : ""}
        </p>
        <h1>{serviceTitle || "Nouvelle demande d’accompagnement"}</h1>
        <p>
          Renseignez les détails de votre besoin. Un dossier dédié sera créé dans
          votre espace et pris en charge par l’équipe Socialeg.
        </p>
      </header>

      {message && <div className={styles.message} role="status">{message}</div>}

      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.field}>
          <span>Cadre de la demande</span>
          <div className={styles.radioGroup}>
            <label className={styles.radioLabel}>
              <input
                type="radio"
                name="scope"
                value="personal"
                checked={scope === "personal"}
                onChange={() => setScope("personal")}
              />
              Personnel (Salarié / Particulier)
            </label>
            <label className={styles.radioLabel}>
              <input
                type="radio"
                name="scope"
                value="organization"
                disabled={memberships.length === 0}
                checked={scope === "organization"}
                onChange={() => setScope("organization")}
              />
              Organisation (Entreprise / RH)
            </label>
          </div>
        </div>

        {scope === "organization" && (
          <label className={styles.field}>
            <span>Organisation concernée</span>
            <select
              value={organizationId}
              onChange={(e) => setOrganizationId(e.target.value)}
              required
            >
              {memberships.map((m) => (
                <option key={m.id} value={m.organization_id}>
                  {m.organization.legal_name} ({m.role})
                </option>
              ))}
            </select>
          </label>
        )}

        <label className={styles.field}>
          <span>Objet du dossier</span>
          <input
            type="text"
            required
            maxLength={255}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Ex: Analyse de la clause de non-concurrence"
          />
        </label>

        <label className={styles.field}>
          <span>Description détaillée de votre situation</span>
          <textarea
            required
            rows={6}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Précisez le contexte, les faits marquants, vos questions précises ou les délais auxquels vous faites face..."
          />
        </label>

        <label className={styles.field}>
          <span>Pièce justificative initiale (facultatif)</span>
          <input type="file" name="file" />
          <small style={{ color: "var(--slg-color-text-tertiary)", fontWeight: 400 }}>
            Contrat, notification, lettre, bulletin de paie ou relevé CNPS (PDF, DOCX, image, max 10 Mo).
          </small>
        </label>

        <div className={styles.notice}>
          <strong>Confidentialité garantie :</strong> Votre demande sera traitée dans
          le strict respect du secret professionnel. Aucun paiement immédiat n’est requis
          en ligne à ce stade ; votre dossier sera qualifié directement par l’équipe.
        </div>

        <button className={styles.button} type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Transmission en cours…" : "Créer le dossier et transmettre la demande →"}
        </button>
      </form>
    </article>
  );
}

