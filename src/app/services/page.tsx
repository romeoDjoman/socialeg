import Link from "next/link";
import { PublicHeader } from "@/components/layouts/PublicHeader";
import { PublicFooter } from "@/components/layouts/PublicFooter";
import styles from "@/components/layouts/PublicPage.module.css";

const services = [
  {
    code: "TRAV-01",
    category: "Droit du travail",
    title: "Consultation sur le contrat de travail",
    audience: "Tous profils",
    description: "Clarification juridique sur la nature, la validité ou les clauses spécifiques d’un contrat soumis au droit ivoirien.",
  },
  {
    code: "TRAV-02",
    category: "Droit du travail",
    title: "Analyse d'un contrat de travail",
    audience: "Salariés & Employeurs",
    description: "Relecture approfondie de vos contrats et avenants pour identifier les risques de non-conformité au Code du travail.",
  },
  {
    code: "TRAV-03",
    category: "Droit du travail",
    title: "Rédaction ou révision de contrat sur mesure",
    audience: "Employeurs & RH",
    description: "Élaboration de modèles contractuels sécurisés adaptés à votre secteur d’activité et convention collective applicable.",
  },
  {
    code: "TRAV-04",
    category: "Droit du travail",
    title: "Analyse d'une rupture du contrat",
    audience: "Tous profils",
    description: "Vérification des motifs, des délais de préavis et de la régularité de la procédure de licenciement ou de rupture amiable.",
  },
  {
    code: "TRAV-05",
    category: "Droit du travail",
    title: "Vérification d'un calcul d'indemnités",
    audience: "Tous profils",
    description: "Contrôle contradictoire des sommes dues à la rupture : préavis, congés payés, indemnité de licenciement et gratifications.",
  },
  {
    code: "TRAV-06",
    category: "Droit du travail",
    title: "Assistance relative aux congés & absences",
    audience: "Tous profils",
    description: "Règles d’acquisition, de fractionnement, de report et de décompte des congés payés et autorisations spéciales d’absence.",
  },
  {
    code: "TRAV-07",
    category: "Droit du travail",
    title: "Accompagnement à la procédure disciplinaire",
    audience: "Employeurs & RH",
    description: "Encadrement procédural des sanctions disciplinaires (lettre d’explication, mise à pied conservatoire, notification).",
  },
  {
    code: "TRAV-08",
    category: "Droit du travail",
    title: "Assistance relative à un différend du travail",
    audience: "Tous profils",
    description: "Préparation des éléments factuels et juridiques en vue de la tentative de conciliation préalable devant l’Inspection du Travail.",
  },
  {
    code: "PREV-01",
    category: "Prévoyance sociale",
    title: "Assistance à l'immatriculation CNPS",
    audience: "Employeurs & Assurés",
    description: "Constitution des pièces et accompagnement aux démarches d’immatriculation employeur et déclaration du personnel.",
  },
  {
    code: "PREV-02",
    category: "Prévoyance sociale",
    title: "Vérification indicative des cotisations CNPS",
    audience: "Employeurs & RH",
    description: "Contrôle de l’assiette de cotisation, plafonds réglementaires et répartition des régimes (prestations familiales, AT/MP, retraite).",
  },
  {
    code: "PREV-03",
    category: "Prévoyance sociale",
    title: "Assistance aux déclarations sociales (DISA)",
    audience: "Employeurs & RH",
    description: "Accompagnement méthodologique à la préparation de la Déclaration Individuelle des Salaires Annuels et des appels périodiques.",
  },
  {
    code: "PREV-04",
    category: "Prévoyance sociale",
    title: "Constitution de dossier de prestation CNPS",
    audience: "Salariés & Assurés",
    description: "Montage des dossiers pour l’ouverture des droits : pension de retraite normale ou anticipée, rentes AT/MP, allocations de maternité.",
  },
  {
    code: "PREV-05",
    category: "Prévoyance sociale",
    title: "Analyse d'une situation d'affiliation",
    audience: "Tous profils",
    description: "Reconstitution de carrière, vérification des trimestres cotisés et régularisation des périodes d’activité non déclarées.",
  },
  {
    code: "PREV-06",
    category: "Prévoyance sociale",
    title: "Accompagnement à une réclamation sociale",
    audience: "Assurés sociaux",
    description: "Assistance dans le traitement des contestations de liquidation de pension ou de refus de prise en charge par les organismes.",
  },
];

export default function ServicesCatalogPage() {
  return (
    <div className={styles.page}>
      <PublicHeader />

      <main className={styles.container}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>CATALOGUE DE PRESTATIONS</p>
          <h1 className={styles.title}>
            Services & Accompagnement en Droit Social Ivoirien
          </h1>
          <p className={styles.description}>
            Retrouvez nos prestations standardisées et sur mesure en droit du travail
            et droit de la prévoyance sociale (CNPS). Chaque demande est prise en
            charge avec traçabilité et respect strict de la déontologie.
          </p>
        </header>

        <section style={{ marginBottom: "2rem" }}>
          <h2 style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--slg-color-brand-800)", marginBottom: "1.5rem" }}>
            1. Prestations en Droit du Travail
          </h2>
          <div className={styles.grid2}>
            {services
              .filter((s) => s.category === "Droit du travail")
              .map((service) => (
                <article key={service.code} className={styles.card}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span className={styles.badge}>{service.code}</span>
                    <span style={{ fontSize: "0.8rem", color: "var(--slg-color-text-tertiary)", fontWeight: 600 }}>
                      {service.audience}
                    </span>
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <Link
                    href={`/demande?service=${service.code}`}
                    style={{ fontWeight: 600, color: "var(--slg-color-brand-700)", marginTop: "auto" }}
                  >
                    Demander une prise en charge →
                  </Link>
                </article>
              ))}
          </div>
        </section>

        <section style={{ marginBottom: "2rem" }}>
          <h2 style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--slg-color-brand-800)", marginBottom: "1.5rem" }}>
            2. Prestations en Prévoyance Sociale (CNPS)
          </h2>
          <div className={styles.grid2}>
            {services
              .filter((s) => s.category === "Prévoyance sociale")
              .map((service) => (
                <article key={service.code} className={styles.card}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span className={`${styles.badge} ${styles.badgeSuccess}`}>{service.code}</span>
                    <span style={{ fontSize: "0.8rem", color: "var(--slg-color-text-tertiary)", fontWeight: 600 }}>
                      {service.audience}
                    </span>
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <Link
                    href={`/demande?service=${service.code}`}
                    style={{ fontWeight: 600, color: "var(--slg-color-brand-700)", marginTop: "auto" }}
                  >
                    Demander une prise en charge →
                  </Link>
                </article>
              ))}
          </div>
        </section>

        <section className={styles.ctaBox}>
          <h2>Besoin d’une assistance personnalisée ou d’un avis complexe ?</h2>
          <p>
            Nos experts référencés et juristes partenaires vous répondent dans le
            cadre d’un dossier sécurisé.
          </p>
          <Link className={styles.ctaButton} href="/contact">
            Contacter un conseiller Socialeg
          </Link>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}

