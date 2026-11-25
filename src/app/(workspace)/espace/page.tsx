import Link from "next/link";
import { PublicHeader } from "@/components/layouts/PublicHeader";
import { PublicFooter } from "@/components/layouts/PublicFooter";
import { ContextSelector } from "@/components/context/ContextSelector";
import styles from "./espace.module.css";

export const metadata = {
  title: "Espace Métier | Socialeg",
  description: "Portail métier du droit social ivoirien : simulateurs, prestations d'experts et espaces Employeurs et Salariés.",
};

const METIER_CARDS = [
  {
    id: "services",
    badge: "ACCOMPAGNEMENT EXPERT",
    tag: "14 Prestations",
    title: "Services & Accompagnement",
    subtitle: "Consultations, révision de contrats et audit de conformité",
    summary:
      "Relecture de contrats de travail, assistance aux procédures disciplinaires, démarches CNPS et conciliation devant l'Inspection du Travail.",
    ref: "Dossiers suivis",
    href: "/services",
    actionLabel: "Découvrir les 14 services",
  },
  {
    id: "outils",
    badge: "OUTILS PHARE",
    tag: "Calculs certifiés",
    title: "Simulateurs Professionnels",
    subtitle: "Indemnités de rupture, cotisations CNPS et congés",
    summary:
      "Calcul des indemnités légales de licenciement (Loi 2015-532 par tranche de 30%, 35%, 40%), décomptes de cotisations CNPS & CMU et droits aux congés.",
    ref: "Conforme Code du Travail",
    href: "/outils",
    actionLabel: "Lancer les simulateurs",
  },
  {
    id: "employeurs",
    badge: "ORGANISATIONS",
    tag: "Portail RH",
    title: "Espace Employeurs & RH",
    subtitle: "Sécurisez la gestion sociale de votre entreprise",
    summary:
      "Gestion documentaire RH, suivi du calendrier des obligations déclaratives CNPS, modèles de contrats et fiches pratiques dédiées aux entreprises.",
    ref: "Gestion d'organisation",
    href: "/employeurs",
    actionLabel: "Accéder à l'espace RH",
  },
  {
    id: "salaries",
    badge: "CONFIDENTIEL",
    tag: "Assurés sociaux",
    title: "Espace Salariés & Assurés",
    subtitle: "Comprenez vos droits et démarches de prévoyance",
    summary:
      "Information claire sur vos droits du travail, démarches de pension CNPS, dossiers personnels strictement confidentiels et modèles de réclamation.",
    ref: "Espace individuel sécurisé",
    href: "/salaries",
    actionLabel: "Accéder à l'espace Salariés",
  },
];

export default function WorkspacePage() {
  return (
    <div className={styles.page}>
      <PublicHeader />

      <main className={styles.container}>
        <header className={styles.header}>
          <span className={styles.eyebrow}>ESPACE MÉTIER • SOLUTIONS DÉDIÉES</span>
          <h1 className={styles.title}>Votre Espace Métier Socialeg</h1>
          <p className={styles.description}>
            Sélectionnez votre univers métier pour accéder aux services d&apos;assistance juridique, aux simulateurs certifiés et à vos espaces dédiés Employeur et Salarié.
          </p>
        </header>

        {/* GRILLE MOBBIN DES UNIVERS MÉTIER */}
        <section className={styles.grid} aria-label="Univers métier">
          {METIER_CARDS.map((card) => (
            <article key={card.id} className={styles.card}>
              <Link href={card.href} className={styles.previewFrame}>
                <div className={styles.previewTop}>
                  <span className={styles.badge}>{card.badge}</span>
                  <span className={styles.tag}>{card.tag}</span>
                </div>

                <div className={styles.previewContent}>
                  <h2 className={styles.cardTitle}>{card.title}</h2>
                  <p className={styles.summary}>{card.summary}</p>
                </div>

                <div className={styles.previewBottom}>
                  <span className={styles.actionLink}>
                    <span>{card.actionLabel}</span>
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 20 20"
                      fill="none"
                      className={styles.actionArrow}
                      aria-hidden="true"
                    >
                      <path
                        d="M3 10h13M10.5 4.5 16 10l-5.5 5.5"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span className={styles.cardRef}>{card.ref}</span>
                </div>
              </Link>

              <div className={styles.cardMeta}>
                <h3 className={styles.metaTitle}>{card.title}</h3>
                <p className={styles.metaSubtitle}>{card.subtitle}</p>
              </div>
            </article>
          ))}
        </section>

        {/* SECTION SÉLECTEUR DE CONTEXTE ORGANISATIONNEL */}
        <section className={styles.contextSection} aria-label="Sélecteur d'organisation">
          <div className={styles.contextHeader}>
            <h2 className={styles.contextTitle}>Gestion de votre organisation</h2>
            <p className={styles.contextDesc}>
              Basculez entre votre espace personnel et vos organisations professionnelles pour gérer vos démarches et documents.
            </p>
          </div>
          <div className={styles.contextCard}>
            <ContextSelector />
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}
