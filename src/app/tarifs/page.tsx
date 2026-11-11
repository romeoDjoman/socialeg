import Link from "next/link";
import { PublicHeader } from "@/components/layouts/PublicHeader";
import { PublicFooter } from "@/components/layouts/PublicFooter";
import styles from "@/components/layouts/PublicPage.module.css";

export default function PricingPage() {
  return (
    <div className={styles.page}>
      <PublicHeader />

      <main className={styles.container}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>FORMULES & OFFRES SOCIALEG</p>
          <h1 className={styles.title}>
            Une offre transparente adaptée à vos exigences
          </h1>
          <p className={styles.description}>
            Socialeg propose des formules pensées pour les besoins des particuliers,
            salariés, et des organisations employeuses en Côte d’Ivoire.
          </p>
        </header>

        <aside style={{
          background: "#eff6ff",
          border: "1px solid #bfdbfe",
          borderRadius: "var(--slg-radius-md)",
          padding: "1.25rem 1.5rem",
          marginBottom: "3rem",
          display: "flex",
          gap: "1rem",
          fontSize: "0.9rem",
          color: "#1e40af",
          lineHeight: 1.6
        }}>
          <span style={{ fontSize: "1.25rem" }}>ℹ️</span>
          <div>
            <strong>Phase de déploiement MVP :</strong> Conformément à la feuille de
            route officielle, la souscription payante et les passerelles de paiement
            sont en cours d’homologation. <strong>L’accès aux textes, aux catalogues
            et aux espaces de dossiers et documents reste ouvert à tous les utilisateurs
            créant un compte.</strong>
          </div>
        </aside>

        <section className={styles.grid3}>
          {/* FORMULE DECOUVERTE */}
          <article className={styles.card}>
            <span className={styles.badge}>Accès Découverte</span>
            <h3>Formule Libre</h3>
            <div style={{ fontSize: "2rem", fontWeight: 800, color: "var(--slg-color-brand-800)", margin: "0.5rem 0" }}>
              Gratuit
            </div>
            <p>Idéal pour s’informer et consulter les sources officielles du droit social ivoirien.</p>
            <ul style={{ listStyle: "none", padding: 0, margin: "1rem 0", display: "flex", flexDirection: "column", gap: "0.5rem", fontSize: "0.875rem", color: "var(--slg-color-text-secondary)" }}>
              <li>✓ Consultation intégrale du Code du travail</li>
              <li>✓ Consultation du Code de prévoyance sociale</li>
              <li>✓ Veille et actualités juridiques</li>
              <li>✓ Accès au lexique du droit social</li>
            </ul>
            <Link className={styles.ctaButton} href="/inscription" style={{ marginTop: "auto", textAlign: "center" }}>
              Créer un compte libre
            </Link>
          </article>

          {/* FORMULE SALARIE */}
          <article className={styles.card} style={{ borderColor: "var(--slg-color-brand-600)", boxShadow: "var(--slg-shadow-md)" }}>
            <span className={`${styles.badge} ${styles.badgeHighlight}`}>Recommandé Salariés</span>
            <h3>Formule Salarié / Assuré</h3>
            <div style={{ fontSize: "2rem", fontWeight: 800, color: "var(--slg-color-brand-800)", margin: "0.5rem 0" }}>
              Sur mesure
            </div>
            <p>Conçu pour accompagner les salariés et assurés dans leurs démarches individuelles.</p>
            <ul style={{ listStyle: "none", padding: 0, margin: "1rem 0", display: "flex", flexDirection: "column", gap: "0.5rem", fontSize: "0.875rem", color: "var(--slg-color-text-secondary)" }}>
              <li>✓ Toutes les fonctionnalités Découverte</li>
              <li>✓ Espace personnel strictement confidentiel</li>
              <li>✓ Dépôt et archivage sécurisé de pièces</li>
              <li>✓ Suivi des démarches de prévoyance CNPS</li>
              <li>✓ Accompagnement aux différends sur devis</li>
            </ul>
            <Link className={styles.ctaButton} href="/salaries" style={{ marginTop: "auto", textAlign: "center" }}>
              Découvrir l’espace Salarié
            </Link>
          </article>

          {/* FORMULE ENTREPRISE */}
          <article className={styles.card}>
            <span className={`${styles.badge} ${styles.badgeSuccess}`}>Organisations & PME</span>
            <h3>Formule Entreprise / RH</h3>
            <div style={{ fontSize: "2rem", fontWeight: 800, color: "var(--slg-color-brand-800)", margin: "0.5rem 0" }}>
              Entreprise
            </div>
            <p>Pour les employeurs et équipes RH souhaitant sécuriser leur conformité sociale.</p>
            <ul style={{ listStyle: "none", padding: 0, margin: "1rem 0", display: "flex", flexDirection: "column", gap: "0.5rem", fontSize: "0.875rem", color: "var(--slg-color-text-secondary)" }}>
              <li>✓ Gestion d’organisation multi-utilisateurs</li>
              <li>✓ Répertoire des contrats et suivi des dates</li>
              <li>✓ Bibliothèque documentaire d’entreprise</li>
              <li>✓ Support prioritaire par l’équipe Socialeg</li>
              <li>✓ Accès aux analyses spécialisées d’experts</li>
            </ul>
            <Link className={styles.ctaButton} href="/employeurs" style={{ marginTop: "auto", textAlign: "center" }}>
              Découvrir l’espace Employeur
            </Link>
          </article>
        </section>

        <section className={styles.ctaBox}>
          <h2>Une question spécifique sur nos prestations pour votre organisation ?</h2>
          <p>
            Contactez notre équipe pour une présentation de la plateforme ou une
            demande d’accompagnement sur mesure.
          </p>
          <Link className={styles.ctaButton} href="/contact">
            Prendre contact avec nous
          </Link>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}

