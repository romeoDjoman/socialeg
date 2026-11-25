import { CatalogPage } from "@/components/catalog/CatalogPage";

export const instant = false;

export const metadata = {
  title: "Services & Accompagnement | Socialeg",
  description: "Prestations d'accompagnement juridique et de conformité en droit du travail et prévoyance sociale ivoirienne.",
};

const services = [
  {
    id: 1,
    badge: "Droit du travail",
    tag: "TRAV-01",
    title: "Consultation sur le contrat de travail",
    ref: "Tous profils",
    description: "Clarification juridique sur la nature, la validité ou les clauses spécifiques d’un contrat soumis au droit ivoirien (CDI, CDD, essai).",
    href: "/demande?service=TRAV-01",
    metadata: ["Droit du travail", "TRAV-01", "Tous profils"],
  },
  {
    id: 2,
    badge: "Droit du travail",
    tag: "TRAV-02",
    title: "Analyse approfondie de contrat de travail",
    ref: "Salariés & Employeurs",
    description: "Relecture approfondie de vos contrats et avenants pour identifier les risques de non-conformité au Code du travail et conventions.",
    href: "/demande?service=TRAV-02",
    metadata: ["Droit du travail", "TRAV-02", "Salariés & Employeurs"],
  },
  {
    id: 3,
    badge: "Droit du travail",
    tag: "TRAV-03",
    title: "Rédaction ou révision de contrat sur mesure",
    ref: "Employeurs & RH",
    description: "Élaboration de modèles contractuels sécurisés adaptés à votre secteur d’activité et convention collective applicable.",
    href: "/demande?service=TRAV-03",
    metadata: ["Droit du travail", "TRAV-03", "Employeurs & RH"],
  },
  {
    id: 4,
    badge: "Droit du travail",
    tag: "TRAV-04",
    title: "Analyse d'une procédure de rupture du contrat",
    ref: "Tous profils",
    description: "Vérification des motifs, des délais de préavis et de la régularité de la procédure de licenciement ou de rupture amiable.",
    href: "/demande?service=TRAV-04",
    metadata: ["Droit du travail", "TRAV-04", "Tous profils"],
  },
  {
    id: 5,
    badge: "Droit du travail",
    tag: "TRAV-05",
    title: "Vérification contradictoire d'un calcul d'indemnités",
    ref: "Tous profils",
    description: "Contrôle contradictoire des sommes dues à la rupture : préavis, congés payés, indemnité légale de licenciement et gratifications.",
    href: "/demande?service=TRAV-05",
    metadata: ["Droit du travail", "TRAV-05", "Tous profils"],
  },
  {
    id: 6,
    badge: "Droit du travail",
    tag: "TRAV-06",
    title: "Assistance relative aux congés & absences",
    ref: "Tous profils",
    description: "Règles d’acquisition, de fractionnement, de report et de décompte des congés payés et autorisations spéciales d’absence.",
    href: "/demande?service=TRAV-06",
    metadata: ["Droit du travail", "TRAV-06", "Tous profils"],
  },
  {
    id: 7,
    badge: "Droit du travail",
    tag: "TRAV-07",
    title: "Accompagnement à la procédure disciplinaire",
    ref: "Employeurs & RH",
    description: "Encadrement procédural des sanctions disciplinaires (demande d’explication, mise à pied conservatoire, notification motivée).",
    href: "/demande?service=TRAV-07",
    metadata: ["Droit du travail", "TRAV-07", "Employeurs & RH"],
  },
  {
    id: 8,
    badge: "Droit du travail",
    tag: "TRAV-08",
    title: "Assistance relative à un différend du travail",
    ref: "Tous profils",
    description: "Préparation des éléments factuels et juridiques en vue de la tentative de conciliation préalable devant l’Inspection du Travail.",
    href: "/demande?service=TRAV-08",
    metadata: ["Droit du travail", "TRAV-08", "Tous profils"],
  },
  {
    id: 9,
    badge: "Prévoyance sociale",
    tag: "PREV-01",
    title: "Assistance à l'immatriculation CNPS",
    ref: "Employeurs & Assurés",
    description: "Constitution des pièces et accompagnement aux démarches d’immatriculation employeur et déclaration du personnel salarié.",
    href: "/demande?service=PREV-01",
    metadata: ["Prévoyance sociale", "PREV-01", "Employeurs & Assurés"],
  },
  {
    id: 10,
    badge: "Prévoyance sociale",
    tag: "PREV-02",
    title: "Audit et vérification des cotisations CNPS",
    ref: "Employeurs & RH",
    description: "Contrôle de l’assiette de cotisation, plafonds réglementaires et répartition des régimes (prestations familiales, AT/MP, retraite).",
    href: "/demande?service=PREV-02",
    metadata: ["Prévoyance sociale", "PREV-02", "Employeurs & RH"],
  },
  {
    id: 11,
    badge: "Prévoyance sociale",
    tag: "PREV-03",
    title: "Assistance aux déclarations sociales (DISA)",
    ref: "Employeurs & RH",
    description: "Accompagnement méthodologique à la préparation de la Déclaration Individuelle des Salaires Annuels et des appels périodiques.",
    href: "/demande?service=PREV-03",
    metadata: ["Prévoyance sociale", "PREV-03", "Employeurs & RH"],
  },
  {
    id: 12,
    badge: "Prévoyance sociale",
    tag: "PREV-04",
    title: "Constitution de dossier de prestation CNPS",
    ref: "Salariés & Assurés",
    description: "Montage des dossiers pour l’ouverture des droits : pension de retraite normale ou anticipée, rentes AT/MP, allocations de maternité.",
    href: "/demande?service=PREV-04",
    metadata: ["Prévoyance sociale", "PREV-04", "Salariés & Assurés"],
  },
  {
    id: 13,
    badge: "Prévoyance sociale",
    tag: "PREV-05",
    title: "Analyse d'une situation d'affiliation & trimestres",
    ref: "Tous profils",
    description: "Reconstitution de carrière, vérification des trimestres cotisés et régularisation des périodes d’activité non déclarées.",
    href: "/demande?service=PREV-05",
    metadata: ["Prévoyance sociale", "PREV-05", "Tous profils"],
  },
  {
    id: 14,
    badge: "Prévoyance sociale",
    tag: "PREV-06",
    title: "Accompagnement à une réclamation sociale CNPS",
    ref: "Assurés sociaux",
    description: "Assistance dans le traitement des contestations de liquidation de pension de retraite ou de refus de prise en charge d'accident du travail.",
    href: "/demande?service=PREV-06",
    metadata: ["Prévoyance sociale", "PREV-06", "Assurés sociaux"],
  },
];

export default function ServicesCatalogPage() {
  return (
    <CatalogPage
      eyebrow="SERVICES & ACCOMPAGNEMENT • EXPERTISE SOCIALE"
      title="Catalogue des Prestations & Assistance Juridique"
      description="14 prestations professionnelles standardisées et sur mesure en droit du travail et prévoyance sociale (CNPS). Prise en charge sécurisée et traçable par des experts habilités."
      state="ready"
      items={services}
    />
  );
}
