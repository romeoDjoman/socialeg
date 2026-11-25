import { PublicHeader } from "@/components/layouts/PublicHeader";
import { PublicFooter } from "@/components/layouts/PublicFooter";
import { SeveranceSimulator } from "@/components/tools/SeveranceSimulator";
import { CnpsSimulator } from "@/components/tools/CnpsSimulator";
import styles from "./outils.module.css";

export const metadata = {
  title: "Simulateurs & Outils RH | Socialeg",
  description: "Simulateurs officiels d'indemnités de licenciement et de cotisations CNPS selon le droit social ivoirien.",
};

export default function ToolsAndPreventionPage() {
  return (
    <div className={styles.page}>
      <PublicHeader />

      <main className={styles.container}>
        <header className={styles.header}>
          <span className={styles.eyebrow}>OUTILS & SIMULATEURS • RÉGLEMENTATION IVOIRIENNE</span>
          <h1 className={styles.title}>
            Simulateurs &amp; Repères de Calcul en Droit Social
          </h1>
          <p className={styles.description}>
            Comprenez les méthodes de calcul et appliquez les barèmes officiels relatifs aux congés payés,
            aux indemnités légales de licenciement et aux cotisations sociales CNPS en République de Côte d’Ivoire.
          </p>
        </header>

        <aside className={styles.notice}>
          <span className={styles.noticeIcon} aria-hidden="true">ℹ️</span>
          <div>
            <strong>Avertissement méthodologique :</strong> Conformément aux principes
            déontologiques de Socialeg, les repères ci-dessous reposent sur les textes
            officiels de la République de Côte d’Ivoire (Loi n° 2015-532, Code de Prévoyance Sociale).
            Ils ont une valeur informative et indicative, sans conservation de vos données salariales.
          </div>
        </aside>

        {/* 3 CARTES DE REPÈRES LÉGAUX */}
        <section className={styles.grid3} aria-label="Repères réglementaires de calcul">
          <article className={styles.card}>
            <span className={styles.badge}>Code du Travail — Art. 25.1</span>
            <h2 className={styles.cardTitle}>Congés Payés Annuels</h2>
            <p className={styles.cardDesc}>
              Le salarié acquiert droit au congé payé à raison de <strong>2,2 jours ouvrables</strong> par mois
              de service effectif (soit 26,4 jours ouvrables par an), avec majorations d’ancienneté conventionnelles.
            </p>
            <div className={styles.cardFooter}>
              Paramètres requis : Date d’embauche, jours pris, personnes à charge.
            </div>
          </article>

          <article className={styles.card}>
            <span className={styles.badge}>Code du Travail — Art. 18.15</span>
            <h2 className={styles.cardTitle}>Indemnité de Licenciement</h2>
            <p className={styles.cardDesc}>
              Due après un an d&apos;ancienneté en CDI pour motif non fautif lourd. Calcul par tranches
              progressives (<strong>30%</strong> ans 1 à 5, <strong>35%</strong> ans 6 à 10, <strong>40%</strong> au-delà)
              sur le salaire global moyen des 12 derniers mois.
            </p>
            <div className={styles.cardFooter}>
              Paramètres requis : Ancienneté exacte, salaires bruts des 12 mois.
            </div>
          </article>

          <article className={styles.card}>
            <span className={styles.badge}>Code de Prévoyance Sociale</span>
            <h2 className={styles.cardTitle}>Cotisations Sociales CNPS</h2>
            <p className={styles.cardDesc}>
              Répartition réglementaire des branches de sécurité sociale : Prestations Familiales (part patronale),
              Accidents du Travail &amp; Maladies Professionnelles (taux selon risque), et Assurance Vieillesse.
            </p>
            <div className={styles.cardFooter}>
              Paramètres requis : Salaire brut soumis, taux de risque AT/MP.
            </div>
          </article>
        </section>

        {/* SIMULATEURS INTERACTIFS AVEC ANCRES */}
        <section className={styles.simulatorsSection}>
          <div id="simulateur" className={styles.simulatorWrapper}>
            <SeveranceSimulator />
          </div>

          <div id="simulateur-cnps" className={styles.simulatorWrapper}>
            <CnpsSimulator />
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}
