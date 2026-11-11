import Link from "next/link";
import { PublicHeader } from "@/components/layouts/PublicHeader";
import { PublicFooter } from "@/components/layouts/PublicFooter";
import { SocialegHomeExperience } from "@/components/home/SocialegHomeExperience";
import { laravelApi } from "@/server/laravel/client";
import styles from "./page.module.css";

export const instant = false;

function ScalesIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
      <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
      <path d="M7 21h10" />
      <path d="M12 3v18" />
      <path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" />
    </svg>
  );
}

function ShieldCheckIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function HandshakeIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m11 17 2 2a1 1 0 0 0 1.42 0l4.58-4.58a1 1 0 0 0 0-1.42L16 10" />
      <path d="m18 13 3-3a2 2 0 0 0 0-2.83l-1.17-1.17a2 2 0 0 0-2.83 0L14 9" />
      <path d="m6 14 1.5 1.5" />
      <path d="M3 11a2 2 0 0 1 0-2.83l1.17-1.17a2 2 0 0 1 2.83 0L10 10" />
      <path d="m14 14-4 4a2 2 0 0 1-2.83 0l-3.5-3.5a2 2 0 0 1 0-2.83L7 8" />
    </svg>
  );
}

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
        {/* GRAND HERO SÉMANTIQUE H1 & PROPOSITION DE VALEUR */}
        <section className={styles.grandHero} aria-labelledby="hero-title">
          <span className={styles.heroEyebrow}>
            <span className={styles.heroEyebrowDot} aria-hidden="true" />
            DROIT DU TRAVAIL &amp; PRÉVOYANCE SOCIALE • CÔTE D&apos;IVOIRE
          </span>

          <h1 id="hero-title" className={styles.heroTitle}>
            La plateforme de référence du droit social ivoirien.
          </h1>

          <p className={styles.heroSubtitle}>
            Accédez à 47 textes officiels codifiés, estimez vos indemnités légales
            et sécurisez vos relations professionnelles grâce à nos simulateurs et
            analyses certifiés.
          </p>

          <div className={styles.heroActions}>
            <Link href="/outils#simulateur" className={styles.heroPrimaryBtn}>
              Estimer mes indemnités →
            </Link>
            <Link href="/textes" className={styles.heroSecondaryBtn}>
              Consulter les textes officiels
            </Link>
          </div>

          <div className={styles.heroTrust} aria-label="Garanties officielles">
            <span className={styles.heroTrustItem}>
              <span className={styles.heroTrustCheck}>✓</span>
              <span>47 textes &amp; décrets codifiés</span>
            </span>
            <span className={styles.heroTrustItem}>
              <span className={styles.heroTrustCheck}>✓</span>
              <span>Simulateurs certifiés Loi 2015-532</span>
            </span>
            <span className={styles.heroTrustItem}>
              <span className={styles.heroTrustCheck}>✓</span>
              <span>Confidentialité totale des données salariales</span>
            </span>
          </div>
        </section>

        {/* COMPOSANT MAÎTRE EXPLORER & SHOWCASE ALIMENTÉ PAR LES VRAIES DONNÉES DE LA BDD */}
        <SocialegHomeExperience
          domains={domains}
          news={news}
          legalDocuments={legalDocuments}
          analyses={analyses}
          resources={resources}
        />

        {/* ACCÈS DIRECT AU SIMULATEUR DE LICENCIEMENT (OUTIL PHARE) */}
        <section className={styles.simulatorBanner} aria-labelledby="simulator-title">
          <div className={styles.simulatorHeader}>
            <div>
              <span className={styles.simulatorTag}>
                Outil Phare • Loi n° 2015-532
              </span>
              <h2 id="simulator-title" className={styles.simulatorTitle}>
                Simulateur Officiel des Droits de Licenciement &amp; Rupture
              </h2>
              <p className={styles.simulatorDesc}>
                Calculez vos indemnités légales par tranche (30%, 35%, 40%), votre
                préavis conventionnel et vos congés payés selon les règles du Code du
                travail ivoirien.
              </p>
            </div>
            <Link href="/outils#simulateur" className={styles.simulatorBtn}>
              Lancer le simulateur →
            </Link>
          </div>
          <div className={styles.simulatorReassurance}>
            <ShieldCheckIcon />
            <span>
              Calculs certifiés conformes au Code du Travail ivoirien • Traitement confidentiel sans conservation de vos données salariales
            </span>
          </div>
        </section>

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
            <p className={styles.heroEyebrow}>ORIENTATIONS MÉTIER</p>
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

        {/* LES 3 PILIERS SOCIAUX */}
        <section className={styles.section} aria-labelledby="pillars-title">
          <div className={styles.sectionHeading}>
            <p className={styles.heroEyebrow}>ARCHITECTURE MÉTIER</p>
            <h2 id="pillars-title">Les trois piliers du droit social ivoirien réunis</h2>
            <p>
              Socialeg rassemble l’information de référence, les outils opérationnels
              et l’expertise terrain pour sécuriser vos pratiques sociales.
            </p>
          </div>

          <div className={styles.pillarGrid}>
            <div className={styles.pillarCard}>
              <div className={styles.pillarIcon}>
                <ScalesIcon />
              </div>
              <h3 className={styles.pillarTitle}>Droit du Travail</h3>
              <p className={styles.pillarDescription}>
                Code du travail (Loi 2015-532), Convention Collective Interprofessionnelle
                de 1977, décrets d’application : contrats, durées, rupture et congés.
              </p>
              <Link className={styles.pillarLink} href="/textes">Consulter les textes →</Link>
            </div>

            <div className={styles.pillarCard}>
              <div className={styles.pillarIcon}>
                <ShieldCheckIcon />
              </div>
              <h3 className={styles.pillarTitle}>Prévoyance Sociale (CNPS)</h3>
              <p className={styles.pillarDescription}>
                Régime général des salariés du secteur privé, RSTI pour les indépendants,
                cotisations, déclarations et démarches de retraite et prestations familiales.
              </p>
              <Link className={styles.pillarLink} href="/textes">Découvrir la prévoyance →</Link>
            </div>

            <div className={styles.pillarCard}>
              <div className={styles.pillarIcon}>
                <HandshakeIcon />
              </div>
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
