import Link from "next/link";
import { PublicHeader } from "@/components/layouts/PublicHeader";
import { PublicFooter } from "@/components/layouts/PublicFooter";
import styles from "@/components/layouts/PublicPage.module.css";

const faqSections = [
  {
    theme: "Généralités & Droit Applicable",
    items: [
      {
        question: "Quel est le périmètre juridique exact de Socialeg ?",
        answer:
          "Socialeg est exclusivement consacrée au droit social applicable en République de Côte d’Ivoire. Cela couvre le droit du travail (relations individuelles et collectives, Code du travail, conventions collectives) et le droit de la prévoyance sociale (Code de prévoyance sociale, régimes gérés par la CNPS).",
      },
      {
        question: "Les informations fournies ont-elles valeur de consultation juridique ?",
        answer:
          "Les textes, guides et simulateurs sont fournis à titre d’information réglementaire générale et d’aide à la décision. Ils ne remplacent pas une consultation juridique individualisée réalisée par un avocat ou un professionnel habilité.",
      },
      {
        question: "Socialeg est-elle affiliée officiellement à la CNPS ?",
        answer:
          "Non. Socialeg est une plateforme numérique indépendante d’information et d’assistance juridique. Elle n’est pas l’organe officiel de la CNPS, bien qu’elle s’appuie strictement sur ses textes et directives officielles pour guider ses utilisateurs.",
      },
    ],
  },
  {
    theme: "Espace Employeurs & RH",
    items: [
      {
        question: "Comment fonctionne la gestion multi-utilisateurs pour une entreprise ?",
        answer:
          "Le représentant de l’organisation crée l’espace d’entreprise. Il peut ensuite intégrer des gestionnaires RH avec des rôles précis. Tous les dossiers et documents créés au sein de l’organisation sont isolés et protégés par les autorisations accordées par le serveur.",
      },
      {
        question: "Peut-on rédiger ou faire relire nos contrats de travail ?",
        answer:
          "Oui. Socialeg propose des prestations d’audit et de rédaction de contrats de travail adaptés au droit ivoirien et à votre secteur d’activité via le catalogue de prestations.",
      },
    ],
  },
  {
    theme: "Espace Salariés & Confidentialité",
    items: [
      {
        question: "Mon employeur peut-il voir mes dossiers ou démarches sur Socialeg ?",
        answer:
          "Non, formellement non. Votre espace personnel de salarié/assuré est strictement étanche. Même si votre employeur est abonné à Socialeg, aucune donnée, démarche ou recherche effectuée sur votre compte personnel ne lui est transmise.",
      },
      {
        question: "Comment puis-je vérifier mes calculs d’indemnités de licenciement ?",
        answer:
          "Vous pouvez consulter les critères légaux sur notre page Outils & Prévoyance ou créer un dossier personnel pour soumettre vos bulletins et contrat à l’analyse d’un juriste partenaire.",
      },
    ],
  },
  {
    theme: "Sécurité & Gestion des Documents",
    items: [
      {
        question: "Où sont stockés mes documents et qui y a accès ?",
        answer:
          "Vos pièces sont stockées de façon sécurisée et privée sur le serveur. Par défaut, seul le créateur ou propriétaire a accès aux fichiers. Aucun document n’est partagé sans une action expresse de votre part (grant d’accès révocable).",
      },
      {
        question: "Quels formats de fichiers sont acceptés pour le téléversement ?",
        answer:
          "La plateforme accepte les documents administratifs courants (PDF, Word, images JPEG/PNG) dans la limite de 10 Mo par fichier, avec classification en mode Restreint ou Confidentiel.",
      },
    ],
  },
];

export default function FAQPage() {
  return (
    <div className={styles.page}>
      <PublicHeader />

      <main className={styles.container}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>AIDE & QUESTIONS FRÉQUENTES</p>
          <h1 className={styles.title}>Foire aux Questions (FAQ)</h1>
          <p className={styles.description}>
            Trouvez les réponses aux questions les plus courantes sur le fonctionnement
            de Socialeg, la conformité sociale et les règles déontologiques.
          </p>
        </header>

        <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}>
          {faqSections.map((section) => (
            <section key={section.theme} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <h2 style={{ fontSize: "1.35rem", fontWeight: 700, color: "var(--slg-color-brand-800)", borderBottom: "2px solid var(--slg-color-border-default)", paddingBottom: "0.5rem" }}>
                {section.theme}
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {section.items.map((item) => (
                  <article key={item.question} className={styles.card} style={{ padding: "1.5rem" }}>
                    <h3 style={{ fontSize: "1.1rem" }}>{item.question}</h3>
                    <p style={{ margin: 0 }}>{item.answer}</p>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>

        <section className={styles.ctaBox}>
          <h2>Vous ne trouvez pas la réponse à votre question ?</h2>
          <p>
            Notre équipe d’assistance se tient à votre disposition pour vous
            orienter selon votre situation.
          </p>
          <Link className={styles.ctaButton} href="/contact">
            Poser une question à l’équipe
          </Link>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}

