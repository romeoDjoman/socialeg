import Link from "next/link";
import { PublicHeader } from "@/components/layouts/PublicHeader";
import { PublicFooter } from "@/components/layouts/PublicFooter";
import styles from "@/components/layouts/PublicPage.module.css";

export const metadata = {
  title: "Modèles & Contrats RH | Socialeg",
  description: "Trame et modèles contractuels conformes au Code du Travail ivoirien pour entreprises et salariés.",
};

interface ModelItem {
  id: string;
  category: string;
  title: string;
  description: string;
  articles: string;
  downloadLabel: string;
}

const modelsList: ModelItem[] = [
  {
    id: "cdi-standard",
    category: "Contrats de Travail",
    title: "Contrat de Travail à Durée Indéterminée (CDI)",
    description: "Modèle complet de CDI conforme au Code du Travail ivoirien (Loi n° 2015-532), incluant clauses de période d’essai, de rémunération, et de confidentialité.",
    articles: "Art. 13.1 et s.",
    downloadLabel: "Consulter la trame CDI",
  },
  {
    id: "cdd-terme-precis",
    category: "Contrats de Travail",
    title: "Contrat à Durée Déterminée (CDD à terme précis)",
    description: "Trame juridique de CDD avec motif légitime de recours, clause de renouvellement et rappel des limites légales de durée (maximum 2 ans renouvellements compris).",
    articles: "Art. 14.1 et s.",
    downloadLabel: "Consulter la trame CDD",
  },
  {
    id: "lettre-licenciement-motif-personnel",
    category: "Procédures de Rupture",
    title: "Notification de Licenciement pour Motif Personnel",
    description: "Lettre recommandée avec avis de réception notifiant les griefs objectifs, précis et vérifiables, le préavis légal ou l'indemnité compensatrice de préavis.",
    articles: "Art. 18.3",
    downloadLabel: "Consulter le modèle de lettre",
  },
  {
    id: "convocation-entretien-prealable",
    category: "Procédures de Rupture",
    title: "Convocation à l'Entretien Préalable de Licenciement",
    description: "Notification écrite respectant le délai légal d’information du salarié, mentionnant l’assistance possible par un délégué du personnel de l'entreprise.",
    articles: "Art. 18.2",
    downloadLabel: "Consulter le modèle de convocation",
  },
  {
    id: "reglement-interieur",
    category: "Réglementation & Organisation RH",
    title: "Règlement Intérieur d'Entreprise",
    description: "Structure standard obligatoire pour les entreprises de plus de 10 salariés, régissant l’hygiène, la sécurité et la discipline générale, soumis à visa de l'Inspection du Travail.",
    articles: "Art. 15.1 et s.",
    downloadLabel: "Consulter la structure type",
  },
  {
    id: "certificat-travail-stc",
    category: "Procédures de Rupture",
    title: "Certificat de Travail & Reçu pour Solde de Tout Compte",
    description: "Document obligatoire délivré à l’expiration du contrat attestant de la date d’entrée, de sortie et de la nature des emplois successivement occupés.",
    articles: "Art. 18.15",
    downloadLabel: "Consulter le modèle de certificat",
  },
];

export default function ModelesPage() {
  return (
    <div className={styles.page}>
      <PublicHeader />

      <main className={styles.container}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>MODÈLES & TRAMES RH</p>
          <h1 className={styles.title}>Modèles de Contrats & Actes Juridiques</h1>
          <p className={styles.description}>
            Accédez à des bases documentaires structurées et validées selon le Code du Travail
            ivoirien pour sécuriser la rédaction de vos contrats et procédures RH.
          </p>
        </header>

        <section className={styles.grid2}>
          {modelsList.map((model) => (
            <article key={model.id} className={styles.card}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
                <span className={styles.badge}>{model.category}</span>
                <span style={{ fontSize: "0.8rem", color: "#64748b", fontWeight: 600 }}>{model.articles}</span>
              </div>
              <h3>{model.title}</h3>
              <p>{model.description}</p>
              <div style={{ marginTop: "auto", paddingTop: "1.25rem" }}>
                <Link
                  href={`/demande?motif=${encodeURIComponent(model.title)}`}
                  className={styles.buttonPrimary}
                  style={{ display: "inline-block", fontSize: "0.85rem", padding: "0.55rem 1rem" }}
                >
                  {model.downloadLabel} →
                </Link>
              </div>
            </article>
          ))}
        </section>

        <section style={{ marginTop: "4rem", padding: "2.5rem", background: "#f8fafc", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
          <h2 style={{ fontSize: "1.5rem", fontWeight: 700, color: "#0f172a", marginBottom: "0.75rem" }}>
            Besoin d’un modèle sur mesure ou d’une relecture experte ?
          </h2>
          <p style={{ color: "#475569", lineHeight: 1.6, maxWidth: "720px", marginBottom: "1.5rem" }}>
            Nos spécialistes en droit social ivoirien auditent et personnalisent vos contrats,
            accords d’établissement et règlements intérieurs pour garantir leur pleine conformité légale.
          </p>
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <Link href="/services" className={styles.buttonPrimary}>
              Découvrir nos prestations
            </Link>
            <Link href="/contact" className={styles.buttonSecondary}>
              Contacter un conseiller
            </Link>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}

