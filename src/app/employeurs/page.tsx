import Link from "next/link";
import { PublicHeader } from "@/components/layouts/PublicHeader";
import { PublicFooter } from "@/components/layouts/PublicFooter";
import styles from "@/components/layouts/PublicPage.module.css";

export default function EmployersDiscoveryPage() {
  return (
    <div className={styles.page}>
      <PublicHeader />

      <main className={styles.container}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>ESPACE EMPLOYEURS & RESPONSABLES RH</p>
          <h1 className={styles.title}>
            Pilotez votre conformité sociale en Côte d’Ivoire
          </h1>
          <p className={styles.description}>
            De l’embauche à la rupture du contrat, en passant par vos déclarations et
            cotisations CNPS : un ensemble de ressources et d’outils dédiés aux
            dirigeants de PME, directeurs RH et juristes d’entreprise.
          </p>
        </header>

        <section className={styles.grid3}>
          <article className={styles.card}>
            <span className={`${styles.badge} ${styles.badgeHighlight}`}>Contrats de travail</span>
            <h3>Rédaction & Gestion des Contrats</h3>
            <p>
              Maîtrisez les spécificités du Code du travail ivoirien pour les CDI, CDD
              à terme précis ou imprécis, contrats d’apprentissage, de stage et clauses
              particulières (période d’essai, non-concurrence).
            </p>
            <Link href="/textes" style={{ fontWeight: 600, color: "var(--slg-color-brand-700)" }}>
              Consulter les textes applicables →
            </Link>
          </article>

          <article className={styles.card}>
            <span className={`${styles.badge} ${styles.badgeSuccess}`}>Prévoyance CNPS</span>
            <h3>Immatriculation & Déclarations</h3>
            <p>
              Comprenez l’ensemble de vos obligations vis-à-vis de la Caisse Nationale
              de Prévoyance Sociale (CNPS) : affiliation employeur, déclaration des
              salariés (DISA) et paiement des cotisations.
            </p>
            <Link href="/outils" style={{ fontWeight: 600, color: "var(--slg-color-brand-700)" }}>
              Guides et repères CNPS →
            </Link>
          </article>

          <article className={styles.card}>
            <span className={styles.badge}>Discipline & Rupture</span>
            <h3>Procédures Disciplinaires & Licenciements</h3>
            <p>
              Sécurisez vos décisions de gestion du personnel : avertissements, mises
              à pied, licenciements pour motif personnel ou économique dans le strict
              respect des délais et formes légales.
            </p>
            <Link href="/services" style={{ fontWeight: 600, color: "var(--slg-color-brand-700)" }}>
              Prestations d’assistance →
            </Link>
          </article>
        </section>

        <section className={styles.grid2}>
          <div className={styles.card}>
            <h3>🏢 Organisation & Gestion Multi-utilisateurs</h3>
            <p>
              Créez l’espace de votre entreprise sur Socialeg, invitez vos
              collaborateurs RH et attribuez des rôles stricts (Owner, RH Manager,
              Représentant). Les dossiers et documents de l’entreprise restent
              hermétiques et sous votre contrôle.
            </p>
          </div>

          <div className={styles.card}>
            <h3>🔒 Sécurité & Traçabilité Complète</h3>
            <p>
              Chaque dépôt de pièce, accès ou modification de statut de dossier fait
              l’objet d’un contrôle d’autorisation rigoureux côté serveur. Aucun
              document interne n’est accessible publiquement ou sans grant explicite.
            </p>
          </div>
        </section>

        <section className={styles.ctaBox}>
          <h2>Prêt à structurer la gestion sociale de votre entreprise ?</h2>
          <p>
            Accédez à votre espace employeur ou créez un compte entreprise pour démarrer
            le suivi de vos dossiers et obligations.
          </p>
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center" }}>
            <Link className={styles.ctaButton} href="/espace">
              Accéder à l’espace Employeur
            </Link>
            <Link className={styles.ctaButton} href="/inscription" style={{ background: "transparent", border: "1px solid var(--slg-color-border-default)", color: "var(--slg-color-brand-800)" }}>
              Créer un compte Entreprise
            </Link>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}

