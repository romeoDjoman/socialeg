import Link from "next/link";
import { PublicHeader } from "@/components/layouts/PublicHeader";
import { PublicFooter } from "@/components/layouts/PublicFooter";
import { SocialegHomeExperience } from "@/components/home/SocialegHomeExperience";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <PublicHeader />

      <main className={styles.mainContainer}>
        {/* COMPOSANT MAÎTRE EXPLORER & SHOWCASE REPRODUISANT SOCIALEG_WEB */}
        <SocialegHomeExperience />

        {/* REPERES REGLEMENTAIRES */}
        <section className={styles.statsSection} aria-label="Repères réglementaires">
          <div className={styles.statCard}>
            <span className={styles.statNumber}>100%</span>
            <span className={styles.statLabel}>Droit social ivoirien exclusif</span>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statNumber}>47+</span>
            <span className={styles.statLabel}>Textes, décrets et conventions</span>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statNumber}>2</span>
            <span className={styles.statLabel}>Parcours dédiés : Employeur &amp; Salarié</span>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statNumber}>CNPS</span>
            <span className={styles.statLabel}>Guides &amp; Démarches de prévoyance</span>
          </div>
        </section>

        {/* DEUX PARCOURS CIBLES : EMPLOYEURS & SALARIÉS */}
        <section className={styles.section} aria-labelledby="paths-title">
          <div className={styles.sectionHeading}>
            <p className={styles.eyebrow}>ORIENTATIONS MÉTIER</p>
            <h2 id="paths-title">Choisissez le parcours adapté à vos besoins</h2>
            <p>
              Chaque espace dispose d’outils et de garanties de confidentialité
              spécifiquement conçus pour votre situation.
            </p>
          </div>

          <div className={styles.pathGrid}>
            <Link className={styles.pathCard} href="/employeurs">
              <div>
                <span className={styles.pathBadge}>Entreprises &amp; Organisations</span>
                <h3 className={styles.pathTitle}>Employeur / RH</h3>
                <p className={styles.pathDescription}>
                  Sécurisez vos relations de travail, vos contrats et assurez votre
                  conformité aux obligations sociales et déclaratives CNPS.
                </p>
                <ul className={styles.featureList}>
                  <li>Gestion des contrats (CDD, CDI, essai, avenants)</li>
                  <li>Suivi du calendrier des obligations sociales &amp; déclarations</li>
                  <li>Guides d’immatriculation et cotisations CNPS</li>
                  <li>Centralisation des dossiers d’organisation autorisés</li>
                </ul>
              </div>
              <span className={styles.pathAction}>Découvrir l’espace Employeurs →</span>
            </Link>

            <Link className={styles.pathCard} href="/salaries">
              <div>
                <span className={styles.pathBadge}>Salariés, Cadres &amp; Assurés</span>
                <h3 className={styles.pathTitle}>Salarié / Assuré</h3>
                <p className={styles.pathDescription}>
                  Comprenez vos droits, anticipez vos démarches de prévoyance et
                  suivez vos situations personnelles en toute confidentialité.
                </p>
                <ul className={styles.featureList}>
                  <li>Information claire sur les droits du travail et congés</li>
                  <li>Démarches de prévoyance sociale et prestations CNPS</li>
                  <li>Dossiers personnels strictly confidentiels (invisibles à l’employeur)</li>
                  <li>Modèles de réclamations et assistance aux différends</li>
                </ul>
              </div>
              <span className={styles.pathAction}>Découvrir l’espace Salariés →</span>
            </Link>
          </div>
        </section>

        {/* ACCÈS DIRECT AU SIMULATEUR DE LICENCIEMENT */}
        <section className={styles.section} style={{ background: "#f8fafc", borderRadius: "16px", padding: "2.5rem 2rem", border: "1px solid #e2e8f0" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1.5rem" }}>
            <div>
              <span style={{ fontSize: "11px", fontWeight: 700, color: "#16a34a", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                Outil Phare • Loi n° 2015-532
              </span>
              <h2 style={{ fontSize: "1.75rem", fontWeight: 700, color: "#0f172a", margin: "0.25rem 0 0.5rem" }}>
                Simulateur Officiel des Droits de Licenciement &amp; Rupture
              </h2>
              <p style={{ color: "#475569", margin: 0, fontSize: "0.95rem", maxWidth: "600px" }}>
                Calculez vos indemnités légales par tranche (30%, 35%, 40%), votre préavis conventionnel et vos congés payés selon les règles du Code du travail ivoirien.
              </p>
            </div>
            <Link
              href="/outils#simulateur"
              style={{
                background: "#0f172a",
                color: "#ffffff",
                padding: "0.85rem 1.5rem",
                borderRadius: "8px",
                fontWeight: 600,
                fontSize: "0.95rem",
                textDecoration: "none",
                whiteSpace: "nowrap",
              }}
            >
              Lancer la simulation →
            </Link>
          </div>
        </section>

        {/* LES 3 PILIERS SOCIALEG */}
        <section className={styles.section} aria-labelledby="pillars-title">
          <div className={styles.sectionHeading}>
            <p className={styles.eyebrow}>L’OFFRE SOCIALEG</p>
            <h2 id="pillars-title">Trois piliers pour maîtriser vos obligations</h2>
          </div>

          <div className={styles.pillarsGrid}>
            <div className={styles.pillarCard}>
              <h3>📖 Documentation &amp; Veille</h3>
              <p>
                Accédez au Code du travail, au Code de prévoyance sociale, aux
                analyses d’experts et aux revues spécialisées continuellement tenues
                à jour.
              </p>
              <Link href="/textes" style={{ fontWeight: 700, fontSize: "0.875rem", marginTop: "auto" }}>
                Explorer les textes →
              </Link>
            </div>

            <div className={styles.pillarCard}>
              <h3>🛠️ Outils &amp; Indicateurs</h3>
              <p>
                Découvrez nos simulateurs et guides explicatifs (congés payés,
                indemnités de rupture, cotisations sociales) reposant sur les textes
                en vigueur.
              </p>
              <Link href="/outils" style={{ fontWeight: 700, fontSize: "0.875rem", marginTop: "auto" }}>
                Voir les outils →
              </Link>
            </div>

            <div className={styles.pillarCard}>
              <h3>🤝 Prestations &amp; Experts</h3>
              <p>
                Bénéficiez de prestations sur mesure et de l’assistance d’experts et
                juristes qualifiés en droit social ivoirien.
              </p>
              <Link href="/services" style={{ fontWeight: 700, fontSize: "0.875rem", marginTop: "auto" }}>
                Consulter les prestations →
              </Link>
            </div>
          </div>
        </section>

        {/* AVERTISSEMENT / GARANTIE DE CONFIDENTIALITE */}
        <aside className={styles.noticeBanner} aria-label="Garantie de conformité">
          <span className={styles.noticeDot} aria-hidden="true" />
          <p>
            <strong>Garantie Socialeg :</strong> Les données professionnelles et
            personnelles sont rigoureusement cloisonnées. L’appartenance d’un salarié
            et d’une entreprise à la plateforme ne donne aucun droit d’accès réciproque.
            Les informations réglementaires sont issues des publications officielles
            ivoiriennes.
          </p>
        </aside>
      </main>

      <PublicFooter />
    </div>
  );
}
