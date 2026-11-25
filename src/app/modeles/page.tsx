import { CatalogPage } from "@/components/catalog/CatalogPage";

export const instant = false;

export const metadata = {
  title: "Modèles & Contrats RH | Socialeg",
  description: "Trame et modèles contractuels conformes au Code du Travail ivoirien pour entreprises et salariés.",
};

const modelsList = [
  {
    id: 1,
    badge: "Contrats de Travail",
    tag: "Art. 13.1 et s.",
    title: "Contrat de Travail à Durée Indéterminée (CDI)",
    description: "Modèle complet de CDI conforme au Code du Travail ivoirien (Loi n° 2015-532), incluant clauses de période d’essai, rémunération, horaires et confidentialité.",
    ref: "Modèle type • Loi 2015-532",
    href: `/demande?motif=${encodeURIComponent("Contrat de Travail à Durée Indéterminée (CDI)")}`,
    metadata: ["Contrats de Travail", "Art. 13.1 et s.", "Modèle certifié"],
  },
  {
    id: 2,
    badge: "Contrats de Travail",
    tag: "Art. 14.1 et s.",
    title: "Contrat à Durée Déterminée (CDD à terme précis)",
    description: "Trame juridique de CDD avec motif légitime de recours, clause de renouvellement et rappel des limites légales de durée (maximum 2 ans renouvellements compris).",
    ref: "Modèle type • Loi 2015-532",
    href: `/demande?motif=${encodeURIComponent("Contrat à Durée Déterminée (CDD à terme précis)")}`,
    metadata: ["Contrats de Travail", "Art. 14.1 et s.", "Modèle certifié"],
  },
  {
    id: 3,
    badge: "Contrats de Travail",
    tag: "Art. 14.6 et s.",
    title: "Contrat de Travail Saisonnier ou Temporaire",
    description: "Modèle adapté aux surcroîts temporaires d’activité ou aux campagnes agricoles et industrielles avec définition précise du terme ou de l'objet.",
    ref: "Modèle type • Décret d'application",
    href: `/demande?motif=${encodeURIComponent("Contrat de Travail Saisonnier ou Temporaire")}`,
    metadata: ["Contrats de Travail", "Art. 14.6 et s.", "Modèle certifié"],
  },
  {
    id: 4,
    badge: "Procédures de Rupture",
    tag: "Art. 18.3",
    title: "Notification de Licenciement pour Motif Personnel",
    description: "Lettre recommandée avec avis de réception notifiant les griefs objectifs, précis et vérifiables, le préavis légal ou l'indemnité compensatrice de préavis.",
    ref: "Procédure légale • Art. 18.3",
    href: `/demande?motif=${encodeURIComponent("Notification de Licenciement pour Motif Personnel")}`,
    metadata: ["Procédures de Rupture", "Art. 18.3", "Modèle certifié"],
  },
  {
    id: 5,
    badge: "Procédures de Rupture",
    tag: "Art. 18.2",
    title: "Convocation à l'Entretien Préalable de Licenciement",
    description: "Notification écrite respectant le délai légal d’information du salarié, mentionnant l’assistance possible par un délégué du personnel de l'entreprise.",
    ref: "Procédure légale • Art. 18.2",
    href: `/demande?motif=${encodeURIComponent("Convocation à l'Entretien Préalable de Licenciement")}`,
    metadata: ["Procédures de Rupture", "Art. 18.2", "Modèle certifié"],
  },
  {
    id: 6,
    badge: "Procédures de Rupture",
    tag: "Art. 18.9 et s.",
    title: "Licenciement pour Motif Économique (Procédure collective)",
    description: "Trame complète avec consultation préalable des délégués du personnel, critères d'ordre des licenciements et saisine de l'Inspection du Travail.",
    ref: "Procédure légale • Art. 18.9",
    href: `/demande?motif=${encodeURIComponent("Licenciement pour Motif Économique")}`,
    metadata: ["Procédures de Rupture", "Art. 18.9", "Modèle certifié"],
  },
  {
    id: 7,
    badge: "Réglementation & Organisation RH",
    tag: "Art. 15.1 et s.",
    title: "Règlement Intérieur d'Entreprise (+10 salariés)",
    description: "Structure standard obligatoire pour les entreprises de plus de 10 salariés, régissant l’hygiène, la sécurité et la discipline générale, soumis à visa de l'Inspection.",
    ref: "Organisation RH • Art. 15.1",
    href: `/demande?motif=${encodeURIComponent("Règlement Intérieur d'Entreprise")}`,
    metadata: ["Réglementation & Organisation RH", "Art. 15.1 et s.", "Modèle certifié"],
  },
  {
    id: 8,
    badge: "Procédures de Rupture",
    tag: "Art. 18.15",
    title: "Certificat de Travail & Reçu pour Solde de Tout Compte",
    description: "Document obligatoire délivré à l’expiration du contrat attestant de la date d’entrée, de sortie et de la nature des emplois successivement occupés.",
    ref: "Obligation légale • Art. 18.15",
    href: `/demande?motif=${encodeURIComponent("Certificat de Travail & Reçu pour Solde de Tout Compte")}`,
    metadata: ["Procédures de Rupture", "Art. 18.15", "Modèle certifié"],
  },
  {
    id: 9,
    badge: "Procédures de Rupture",
    tag: "Accord amiable",
    title: "Protocole d'Accord Transactionnel de Rupture Amiable",
    description: "Convention bilatérale organisant les concessions réciproques et fixant les indemnités transactionnelles pour clore tout litige actuel ou futur.",
    ref: "Règlement amiable • Code Civil & Social",
    href: `/demande?motif=${encodeURIComponent("Protocole d'Accord Transactionnel de Rupture Amiable")}`,
    metadata: ["Procédures de Rupture", "Accord amiable", "Modèle certifié"],
  },
  {
    id: 10,
    badge: "Réglementation & Organisation RH",
    tag: "Art. 16.1",
    title: "Lettre de Notification de Mise à Pied Disciplinaire",
    description: "Notification de sanction disciplinaire respectant le plafond légal de durée et les droits de la défense du salarié selon le Code du travail ivoirien.",
    ref: "Discipline • Art. 16.1",
    href: `/demande?motif=${encodeURIComponent("Lettre de Notification de Mise à Pied Disciplinaire")}`,
    metadata: ["Réglementation & Organisation RH", "Art. 16.1", "Modèle certifié"],
  },
];

export default function ModelesPage() {
  return (
    <CatalogPage
      eyebrow="MODÈLES & TRAMES RH • SÉCURITÉ JURIDIQUE"
      title="Modèles de Contrats & Actes Juridiques"
      description="Accédez à des bases documentaires structurées et validées selon le Code du Travail ivoirien (Loi n° 2015-532) pour sécuriser la rédaction de vos contrats et procédures RH."
      state="ready"
      items={modelsList}
    />
  );
}
