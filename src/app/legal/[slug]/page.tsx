import { notFound } from "next/navigation";
import { PublicHeader } from "@/components/layouts/PublicHeader";
import { PublicFooter } from "@/components/layouts/PublicFooter";
import styles from "@/components/layouts/PublicPage.module.css";

type LegalDocumentData = {
  title: string;
  eyebrow: string;
  lastUpdated: string;
  sections: Array<{
    title: string;
    content: string[];
  }>;
};

const legalDocuments: Record<string, LegalDocumentData> = {
  cgu: {
    eyebrow: "CONDITIONS D’UTILISATION",
    title: "Conditions Générales d’Utilisation (CGU)",
    lastUpdated: "9 novembre 2026",
    sections: [
      {
        title: "1. Objet et champ d'application",
        content: [
          "Les présentes Conditions Générales d’Utilisation ont pour objet de définir les modalités et conditions dans lesquelles Socialeg met à la disposition de ses utilisateurs ses services d'information juridique, d'outils d'aide à la décision et d'accompagnement en droit social ivoirien.",
          "Toute inscription ou utilisation de la plateforme implique l'acceptation sans réserve des présentes conditions.",
        ],
      },
      {
        title: "2. Nature des services et déontologie",
        content: [
          "Socialeg est un outil numérique et une LegalTech spécialisée exclusivement dans le droit social ivoirien (Droit du travail et Droit de la prévoyance sociale CNPS).",
          "Les informations, simulations et guides mis à disposition constituent des repères informatifs et ne sauraient en aucun cas constituer une consultation juridique engageant une responsabilité professionnelle, sauf lorsqu’une prestation expresse est confiée à un professionnel du droit habilité dans le cadre d’une convention formelle.",
        ],
      },
      {
        title: "3. Séparation stricte des contextes",
        content: [
          "Socialeg garantit l'étanchéité absolue entre les espaces salariés/particuliers et les espaces employeurs/organisations. L'employeur d'un salarié n'a accès à aucune démarche personnelle entreprise par ce dernier sur la plateforme.",
        ],
      },
    ],
  },
  confidentialite: {
    eyebrow: "PROTECTION DES DONNÉES",
    title: "Politique de Confidentialité & Données Personnelles",
    lastUpdated: "9 novembre 2026",
    sections: [
      {
        title: "1. Respect du cadre réglementaire ivoirien",
        content: [
          "Socialeg applique scrupuleusement les dispositions de la loi n° 2013-450 du 19 juin 2013 relative à la protection des données à caractère personnel en République de Côte d’Ivoire, sous le contrôle de l’Autorité de Régulation des Télécommunications/TIC de Côte d’Ivoire (ARTCI).",
        ],
      },
      {
        title: "2. Finalités et traitements",
        content: [
          "Les données recueillies (identité, coordonnées, documents administratifs) sont traitées uniquement pour la gestion des comptes, la sécurisation des sessions Web, le traitement des dossiers sollicités par l’utilisateur et la conformité aux obligations légales.",
          "Aucune donnée personnelle n’est cédée, louée ou transmise à des tiers sans consentement préalable exprès.",
        ],
      },
      {
        title: "3. Sécurité et hébergement des documents",
        content: [
          "Les documents téléversés par l'utilisateur (contrats, pièces d'identité, attestations) sont conservés dans un stockage privé sécurisé. Seules les personnes détentrices d’un droit d’accès actif accordé par le titulaire peuvent y accéder.",
        ],
      },
    ],
  },
  "mentions-legales": {
    eyebrow: "INFORMATIONS LÉGALES",
    title: "Mentions Légales",
    lastUpdated: "9 novembre 2026",
    sections: [
      {
        title: "1. Éditeur de la plateforme",
        content: [
          "La plateforme Socialeg est éditée par Socialeg CI, société de droit ivoirien en cours d’immatriculation, ayant son siège social à Abidjan, République de Côte d’Ivoire.",
          "Directeur de la publication : Équipe de Direction Socialeg.",
          "Contact électronique : contact@socialeg.ci",
        ],
      },
      {
        title: "2. Hébergement & Infrastructure technique",
        content: [
          "L'application Web et les serveurs d'API sont hébergés conformément aux normes de sécurité informatique et de résilience, avec chiffrement systématique des flux via TLS 1.3.",
        ],
      },
      {
        title: "3. Propriété intellectuelle",
        content: [
          "La structure générale, les textes originaux d'analyse, l'ergonomie, les éléments graphiques et la marque Socialeg sont protégés par le droit de la propriété intellectuelle (OAPI). Les textes officiels de lois et décrets demeurent dans le domaine public.",
        ],
      },
    ],
  },
  cookies: {
    eyebrow: "GESTION DES COOKIES",
    title: "Politique de Gestion des Cookies",
    lastUpdated: "9 novembre 2026",
    sections: [
      {
        title: "1. Cookies strictement nécessaires",
        content: [
          "Socialeg utilise uniquement des cookies techniques indispensables au fonctionnement de la session utilisateur sécurisée (cookies HTTP-only).",
          "Ces cookies ne tracent pas votre navigation à des fins publicitaires et ne sont pas partagés avec des régies publicitaires externes.",
        ],
      },
      {
        title: "2. Absence de cookies publicitaires",
        content: [
          "Aucun traceur publicitaire ou outil de profilage commercial tiers n'est déployé sur la plateforme.",
        ],
      },
    ],
  },
};

export function generateStaticParams() {
  return [
    { slug: "cgu" },
    { slug: "confidentialite" },
    { slug: "mentions-legales" },
    { slug: "cookies" },
  ];
}

export default async function LegalPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doc = legalDocuments[slug];

  if (!doc) {
    notFound();
  }

  return (
    <div className={styles.page}>
      <PublicHeader />

      <main className={styles.container}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>{doc.eyebrow}</p>
          <h1 className={styles.title}>{doc.title}</h1>
          <p className={styles.description}>Dernière mise à jour : {doc.lastUpdated}</p>
        </header>

        <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem", maxWidth: "48rem" }}>
          {doc.sections.map((section) => (
            <article key={section.title} className={styles.card} style={{ gap: "1rem" }}>
              <h2 style={{ fontSize: "1.25rem", color: "var(--slg-color-brand-800)", margin: 0 }}>
                {section.title}
              </h2>
              {section.content.map((paragraph, index) => (
                <p key={index} style={{ margin: 0, lineHeight: 1.65 }}>
                  {paragraph}
                </p>
              ))}
            </article>
          ))}
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
