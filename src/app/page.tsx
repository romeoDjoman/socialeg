import Link from "next/link";
import { PublicHeader } from "@/components/layouts/PublicHeader";
import { PublicFooter } from "@/components/layouts/PublicFooter";
import { SocialegHomeExperience } from "@/components/home/SocialegHomeExperience";
import { laravelApi } from "@/server/laravel/client";
import styles from "./page.module.css";

export const instant = false;

export default async function Home() {
  const [domainsRes, newsRes, textsRes, analysesRes, resourcesRes] = await Promise.allSettled([
    laravelApi.listDomains(),
    laravelApi.listNews(),
    laravelApi.listLegalDocuments(),
    laravelApi.listAnalyses(),
    laravelApi.listResources(),
  ]);

  const domains = domainsRes.status === "fulfilled" ? domainsRes.value : [];
  const news = newsRes.status === "fulfilled" ? newsRes.value : [];
  const legalDocuments = textsRes.status === "fulfilled" ? textsRes.value : [];
  const analyses = analysesRes.status === "fulfilled" ? analysesRes.value : [];
  const resources = resourcesRes.status === "fulfilled" ? resourcesRes.value : [];

  return (
    <div className={styles.page}>
      <PublicHeader />

      <main className={styles.mainContainer}>
        {/* COMPOSANT MAÎTRE EXPLORER & SHOWCASE ALIMENTÉ PAR LES VRAIES DONNÉES DE LA BDD */}
        <SocialegHomeExperience
          domains={domains}
          news={news}
          legalDocuments={legalDocuments}
          analyses={analyses}
          resources={resources}
        />

        {/* REPERES REGLEMENTAIRES */}
        <section className={styles.statsSection} aria-label="Repères réglementaires">
          <div className={styles.statCard}>
            <span className={styles.statNumber}>100%</span>
            <span className={styles.statLabel}>Droit social ivoirien exclusif</span>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statNumber}>{legalDocuments.length || 47}</span>
            <span className={styles.statLabel}>Textes, décrets et conventions vérifiés</span>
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
                  <li>Dossiers personnels strictement confidentiels (invisibles à l’employeur)</li>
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
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "0.85rem 1.5rem",
                borderRadius: "9999px",
                background: "#16a34a",
                color: "#ffffff",
                fontWeight: 600,
                fontSize: "0.95rem",
                textDecoration: "none",
                boxShadow: "0 4px 12px rgba(22, 163, 74, 0.2)",
              }}
            >
              Lancer le simulateur →
            </Link>
          </div>
        </section>

        {/* LES 3 PILIERS SOCIAUX */}
        <section className={styles.section} aria-labelledby="pillars-title">
          <div className={styles.sectionHeading}>
            <p className={styles.eyebrow}>ARCHITECTURE MÉTIER</p>
            <h2 id="pillars-title">Les trois piliers du droit social ivoirien réunis</h2>
            <p>
              Socialeg rassemble l’information de référence, les outils opérationnels
              et l’expertise terrain pour sécuriser vos pratiques sociales.
            </p>
          </div>

          <div className={styles.pillarGrid}>
            <div className={styles.pillarCard}>
              <div className={styles.pillarIcon}>⚖️</div>
              <h3 className={styles.pillarTitle}>Droit du Travail</h3>
              <p className={styles.pillarDescription}>
                Code du travail (Loi 2015-532), Convention Collective Interprofessionnelle
                de 1977, décrets d’application : contrats, durées, rupture et congés.
              </p>
              <Link className={styles.pillarLink} href="/textes">Consulter les textes →</Link>
            </div>

            <div className={styles.pillarCard}>
              <div className={styles.pillarIcon}>🛡️</div>
              <h3 className={styles.pillarTitle}>Prévoyance Sociale (CNPS)</h3>
              <p className={styles.pillarDescription}>
                Régime général des salariés du secteur privé, RSTI pour les indépendants,
                cotisations, déclarations et démarches de retraite et prestations familiales.
              </p>
              <Link className={styles.pillarLink} href="/textes">Découvrir la prévoyance →</Link>
            </div>

            <div className={styles.pillarCard}>
              <div className={styles.pillarIcon}>🤝</div>
              <h3 className={styles.pillarTitle}>Accompagnement &amp; Prestations</h3>
              <p className={styles.pillarDescription}>
                14 prestations juridiques spécialisées, du diagnostic de conformité à
                la rédaction de contrats et à l’audit social de vos équipes.
              </p>
              <Link className={styles.pillarLink} href="/services">Voir les prestations →</Link>
            </div>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}
