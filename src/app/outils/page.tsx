import Link from "next/link";
import { PublicHeader } from "@/components/layouts/PublicHeader";
import { PublicFooter } from "@/components/layouts/PublicFooter";
import { SeveranceSimulator } from "@/components/tools/SeveranceSimulator";
import { CnpsSimulator } from "@/components/tools/CnpsSimulator";
import styles from "@/components/layouts/PublicPage.module.css";

export default function ToolsAndPreventionPage() {
  return (
    <div className={styles.page}>
      <PublicHeader />

      <main className={styles.container}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>OUTILS & GUIDES RÉGLEMENTAIRES</p>
          <h1 className={styles.title}>
            Simulateurs & Repères de Calcul en Droit Social Ivoirien
          </h1>
          <p className={styles.description}>
            Comprenez les méthodes de calcul et les règles applicables aux congés,
            aux indemnités de rupture et aux cotisations sociales CNPS en vigueur en
            Côte d’Ivoire.
          </p>
        </header>

        <aside style={{
          background: "#fffbeb",
          border: "1px solid #fde68a",
          borderRadius: "var(--slg-radius-md)",
          padding: "1.25rem 1.5rem",
          marginBottom: "3rem",
          display: "flex",
          gap: "1rem",
          fontSize: "0.9rem",
          color: "#92400e",
          lineHeight: 1.6
        }}>
          <span style={{ fontSize: "1.25rem" }}>⚠️</span>
          <div>
            <strong>Avertissement méthodologique :</strong> Conformément aux principes
            déontologiques de Socialeg, les repères ci-dessous reposent sur les textes
            officiels de la République de Côte d’Ivoire. Ils ont une valeur strictement
            informative et indicative, et ne se substituent ni aux décomptes officiels
            de la CNPS ni au conseil personnalisé d’un professionnel du droit habilité.
          </div>
        </aside>

        <section className={styles.grid3}>
          <article className={styles.card}>
            <span className={`${styles.badge} ${styles.badgeHighlight}`}>Code du Travail — Art. 25.1</span>
            <h3>Congés Payés Annuels</h3>
            <p>
              Le salarié acquiert droit au congé payé à la charge de l’employeur à raison
              de <strong>2,2 jours ouvrables</strong> par mois de service effectif
              (soit 26,4 jours ouvrables pour une année complète), avec majoration
              d’ancienneté selon les conventions collectives applicables.
            </p>
            <div style={{ marginTop: "auto", fontSize: "0.85rem", color: "var(--slg-color-text-tertiary)" }}>
              Paramètres requis : Date d’embauche, jours pris, personnes à charge.
            </div>
          </article>

          <article className={styles.card}>
            <span className={`${styles.badge} ${styles.badgeHighlight}`}>Code du Travail — Art. 18.15</span>
            <h3>Indemnité de Licenciement</h3>
            <p>
              Due au salarié lié par un CDI licencié pour motif autre que faute lourde,
              après au moins un an de présence continue. Le calcul correspond à un
              pourcentage du salaire global moyen mensuel des 12 derniers mois précédant
              la rupture, par tranche d’ancienneté.
            </p>
            <div style={{ marginTop: "auto", fontSize: "0.85rem", color: "var(--slg-color-text-tertiary)" }}>
              Paramètres requis : Ancienneté exacte, salaires bruts des 12 mois.
            </div>
          </article>

          <article className={styles.card}>
            <span className={`${styles.badge} ${styles.badgeSuccess}`}>Code de Prévoyance Sociale</span>
            <h3>Cotisations Sociales CNPS</h3>
            <p>
              Répartition réglementaire des trois branches de prévoyance :
              Prestations Familiales (part patronale), Accidents du Travail et
              Maladies Professionnelles (taux selon risque patronal), et Assurance
              Vieillesse (Retraite - part patronale et part salariale).
            </p>
            <div style={{ marginTop: "auto", fontSize: "0.85rem", color: "var(--slg-color-text-tertiary)" }}>
              Paramètres requis : Salaire brut soumis, taux de risque AT/MP.
            </div>
          </article>
        </section>

        {/* SIMULATEURS INTERACTIFS */}
        <section style={{ marginBottom: "4rem" }}>
          <SeveranceSimulator />
          <CnpsSimulator />
        </section>

        <section style={{ marginTop: "3rem" }}>
          <h2 style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--slg-color-brand-800)", marginBottom: "1.5rem" }}>
            Documentation et Fiches Pratiques Complémentaires
          </h2>
          <div className={styles.grid2}>
            <div className={styles.card}>
              <h3>📋 Guide des Démarches CNPS</h3>
              <p>
                Retrouvez l’ensemble des formulaires types, pièces d’état civil et
                attestations nécessaires pour faire valoir vos droits à pension ou
                immatriculer votre établissement.
              </p>
              <Link href="/ressources" style={{ fontWeight: 600, color: "var(--slg-color-brand-700)" }}>
                Consulter les ressources documentaires →
              </Link>
            </div>

            <div className={styles.card}>
              <h3>📖 Lexique des Termes Juridiques</h3>
              <p>
                Retrouvez la définition certifiée des notions clés : préavis, salaire
                catégoriel, congé principal, fractionnement, faute grave vs faute
                lourde, liquidation de pension.
              </p>
              <Link href="/lexique" style={{ fontWeight: 600, color: "var(--slg-color-brand-700)" }}>
                Consulter le lexique social →
              </Link>
            </div>
          </div>
        </section>

        <section className={styles.ctaBox}>
          <h2>Vous souhaitez faire valider un décompte d’indemnités ou de cotisations ?</h2>
          <p>
            Transmettez vos éléments dans le cadre d’un dossier confidentiel pour un
            examen par l’équipe juridique ou un expert partenaire.
          </p>
          <Link className={styles.ctaButton} href="/espace">
            Créer un dossier de vérification
          </Link>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}

