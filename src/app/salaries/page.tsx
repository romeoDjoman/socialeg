import Link from "next/link";
import { PublicHeader } from "@/components/layouts/PublicHeader";
import { PublicFooter } from "@/components/layouts/PublicFooter";
import styles from "@/components/layouts/PublicPage.module.css";

export default function EmployeesDiscoveryPage() {
  return (
    <div className={styles.page}>
      <PublicHeader />

      <main className={styles.container}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>ESPACE SALARIÉS & ASSURÉS SOCIAUX</p>
          <h1 className={styles.title}>
            Connaître et faire valoir vos droits en Côte d’Ivoire
          </h1>
          <p className={styles.description}>
            Le droit du travail et la prévoyance sociale ivoiriens expliqués
            clairement. Accédez à vos repères légaux, vos démarches CNPS et suivez vos
            demandes personnelles dans un espace 100% confidentiel.
          </p>
        </header>

        <section className={styles.grid3}>
          <article className={styles.card}>
            <span className={`${styles.badge} ${styles.badgeHighlight}`}>Vos Droits</span>
            <h3>Congés, Paie & Temps de travail</h3>
            <p>
              Calcul de vos jours de congés payés annuels, congés supplémentaires
              pour ancienneté ou enfants à charge, primes légales, heures
              supplémentaires et mentions obligatoires du bulletin de paie.
            </p>
            <Link href="/textes" style={{ fontWeight: 600, color: "var(--slg-color-brand-700)" }}>
              Voir les dispositions légales →
            </Link>
          </article>

          <article className={styles.card}>
            <span className={`${styles.badge} ${styles.badgeSuccess}`}>Prévoyance CNPS</span>
            <h3>Prestations Familiales, Retraite & Santé</h3>
            <p>
              Comment constituer votre dossier de pension de vieillesse, allocations
              familiales, indemnités journalières de maternité ou déclarer un
              accident du travail auprès de la CNPS.
            </p>
            <Link href="/outils" style={{ fontWeight: 600, color: "var(--slg-color-brand-700)" }}>
              Guides des prestations CNPS →
            </Link>
          </article>

          <article className={styles.card}>
            <span className={styles.badge}>Rupture & Recours</span>
            <h3>Démission, Licenciement & Indemnités</h3>
            <p>
              Comprendre les délais de préavis, les motifs valables de rupture, le
              calcul indicatif de l’indemnité de licenciement et les voies de recours
              en cas de litige individuel du travail.
            </p>
            <Link href="/services" style={{ fontWeight: 600, color: "var(--slg-color-brand-700)" }}>
              Demander un accompagnement →
            </Link>
          </article>
        </section>

        <section className={styles.grid2}>
          <div className={styles.card}>
            <h3>🛡️ Confidentialité Absolue vis-à-vis de l’Employeur</h3>
            <p>
              Votre compte salarié est strictement personnel. Même si votre
              entreprise ou vos supérieurs hiérarchiques utilisent également Socialeg,
              ils n’ont <strong>aucun moyen</strong> de savoir que vous consultez un
              texte, créez un dossier ou effectuez une démarche personnelle.
            </p>
          </div>

          <div className={styles.card}>
            <h3>📁 Vos Documents Personnels en Sécurité</h3>
            <p>
              Téléversez vos contrats, bulletins de paie et attestations de travail
              dans votre espace privé. Vous seul décidez de les partager, et chaque
              autorisation peut être révoquée à tout moment.
            </p>
          </div>
        </section>

        <section className={styles.ctaBox}>
          <h2>Prenez en main la gestion de vos droits professionnels</h2>
          <p>
            Créez votre compte particulier ou connectez-vous pour accéder à vos
            dossiers personnels et repères juridiques.
          </p>
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center" }}>
            <Link className={styles.ctaButton} href="/espace">
              Accéder à l’espace Personnel
            </Link>
            <Link className={styles.ctaButton} href="/inscription" style={{ background: "transparent", border: "1px solid var(--slg-color-border-default)", color: "var(--slg-color-brand-800)" }}>
              Créer un compte Salarié / Particulier
            </Link>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}

