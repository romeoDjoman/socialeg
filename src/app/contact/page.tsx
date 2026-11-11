"use client";

import { useState, type FormEvent } from "react";
import { PublicHeader } from "@/components/layouts/PublicHeader";
import { PublicFooter } from "@/components/layouts/PublicFooter";
import styles from "@/components/layouts/PublicPage.module.css";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 600);
  }

  return (
    <div className={styles.page}>
      <PublicHeader />

      <main className={styles.container}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>ASSISTANCE & ÉCHANGES</p>
          <h1 className={styles.title}>Contactez l’équipe Socialeg</h1>
          <p className={styles.description}>
            Une question sur la plateforme, une demande d’accompagnement ou un besoin
            spécifique pour votre entreprise en Côte d’Ivoire ? Nous vous répondons
            avec réactivité.
          </p>
        </header>

        <div className={styles.grid2}>
          <div>
            {submitted ? (
              <div style={{
                background: "#f0fdf4",
                border: "1px solid #bbf7d0",
                borderRadius: "var(--slg-radius-md)",
                padding: "2rem",
                textAlign: "center"
              }}>
                <span style={{ fontSize: "2.5rem" }}>✅</span>
                <h2 style={{ fontSize: "1.35rem", color: "#166534", marginTop: "1rem" }}>
                  Message bien transmis !
                </h2>
                <p style={{ color: "#15803d", marginTop: "0.5rem" }}>
                  Notre équipe a bien reçu votre demande et vous répondra sous 24 à 48 heures ouvrées.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  style={{
                    marginTop: "1.5rem",
                    padding: "0.5rem 1rem",
                    background: "#166534",
                    color: "#fff",
                    border: "none",
                    borderRadius: "var(--slg-radius-sm)",
                    cursor: "pointer"
                  }}
                >
                  Envoyer un autre message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className={styles.card} style={{ gap: "1.25rem" }}>
                <h2 style={{ fontSize: "1.25rem", margin: 0 }}>Formulaire de contact</h2>

                <label style={{ display: "flex", flexDirection: "column", gap: "0.35rem", fontSize: "0.875rem", fontWeight: 600 }}>
                  <span>Votre profil</span>
                  <select required defaultValue="employeur" style={{ padding: "0.6rem", borderRadius: "var(--slg-radius-sm)", border: "1px solid var(--slg-color-border-default)", background: "var(--slg-color-background)" }}>
                    <option value="employeur">Employeur / Responsable RH</option>
                    <option value="salarie">Salarié / Assuré social</option>
                    <option value="juriste">Avocat / Juriste / Étudiant</option>
                    <option value="autre">Autre / Partenariat</option>
                  </select>
                </label>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                  <label style={{ display: "flex", flexDirection: "column", gap: "0.35rem", fontSize: "0.875rem", fontWeight: 600 }}>
                    <span>Nom complet</span>
                    <input required type="text" placeholder="Ex: Kouamé Jean" style={{ padding: "0.6rem", borderRadius: "var(--slg-radius-sm)", border: "1px solid var(--slg-color-border-default)" }} />
                  </label>
                  <label style={{ display: "flex", flexDirection: "column", gap: "0.35rem", fontSize: "0.875rem", fontWeight: 600 }}>
                    <span>Téléphone</span>
                    <input type="tel" placeholder="+225 07 00 00 00" style={{ padding: "0.6rem", borderRadius: "var(--slg-radius-sm)", border: "1px solid var(--slg-color-border-default)" }} />
                  </label>
                </div>

                <label style={{ display: "flex", flexDirection: "column", gap: "0.35rem", fontSize: "0.875rem", fontWeight: 600 }}>
                  <span>Adresse email</span>
                  <input required type="email" placeholder="votre.email@domaine.ci" style={{ padding: "0.6rem", borderRadius: "var(--slg-radius-sm)", border: "1px solid var(--slg-color-border-default)" }} />
                </label>

                <label style={{ display: "flex", flexDirection: "column", gap: "0.35rem", fontSize: "0.875rem", fontWeight: 600 }}>
                  <span>Objet de votre demande</span>
                  <input required type="text" placeholder="Ex: Renseignement sur une prestation" style={{ padding: "0.6rem", borderRadius: "var(--slg-radius-sm)", border: "1px solid var(--slg-color-border-default)" }} />
                </label>

                <label style={{ display: "flex", flexDirection: "column", gap: "0.35rem", fontSize: "0.875rem", fontWeight: 600 }}>
                  <span>Votre message</span>
                  <textarea required rows={5} placeholder="Détaillez votre question ou besoin..." style={{ padding: "0.6rem", borderRadius: "var(--slg-radius-sm)", border: "1px solid var(--slg-color-border-default)" }} />
                </label>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={styles.ctaButton}
                  style={{ border: "none", cursor: "pointer", width: "100%", textAlign: "center" }}
                >
                  {isSubmitting ? "Envoi en cours…" : "Envoyer le message"}
                </button>
              </form>
            )}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div className={styles.card}>
              <h3>📍 Siège & Présence en Côte d’Ivoire</h3>
              <p>
                Plateforme opérant en République de Côte d’Ivoire.<br />
                Abidjan — Cocody / Plateau
              </p>
              <p style={{ margin: 0, fontSize: "0.875rem", color: "var(--slg-color-text-tertiary)" }}>
                Horaires d’assistance : Lundi au Vendredi, 8h00 - 18h00 GMT.
              </p>
            </div>

            <div className={styles.card}>
              <h3>✉️ Contacts directs</h3>
              <p>
                <strong>Support & Renseignements :</strong> contact@socialeg.ci<br />
                <strong>Conformité & Données :</strong> dpo@socialeg.ci
              </p>
            </div>

            <div className={styles.card}>
              <h3>🔒 Confidentialité des échanges</h3>
              <p>
                Tous les renseignements transmis par ce formulaire sont couverts par
                le secret professionnel et la politique de confidentialité de Socialeg.
                Aucune donnée n’est cédée à des tiers.
              </p>
            </div>
          </div>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}

