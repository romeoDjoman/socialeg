import { CatalogPage } from "@/components/catalog/CatalogPage";
import { laravelApi, loadLaravelCollection } from "@/server/laravel/client";

export const instant = false;

function getDocumentDomain(title: string, type?: string | null, source?: string | null): string {
  const text = `${title} ${type || ""} ${source || ""}`.toLowerCase();
  if (
    text.includes("cnps") ||
    text.includes("prévoyance") ||
    text.includes("prevoyance") ||
    text.includes("cmu") ||
    text.includes("rsti") ||
    text.includes("retraite") ||
    text.includes("cotisation") ||
    text.includes("accident") ||
    text.includes("prestation")
  ) {
    return "Droit de la prévoyance sociale";
  }
  if (text.includes("convention")) {
    return "Conventions collectives";
  }
  if (text.includes("décret") || text.includes("decret") || text.includes("arrêté") || text.includes("arrete")) {
    return "Décrets & Arrêtés";
  }
  return "Droit du Travail";
}

export default async function LegalDocumentsPage() {
  const result = await loadLaravelCollection(() => laravelApi.listLegalDocuments());

  return (
    <CatalogPage
      eyebrow="DOCUMENTATION OFFICIELLE • RÉPERTOIRE LÉGAL"
      title="Corpus Officiel du Droit Social Ivoirien"
      description="Codes, conventions collectives nationales, décrets d'application et arrêtés ministériels régissant le travail et la prévoyance sociale en République de Côte d'Ivoire."
      state={result.state}
      items={result.items.map((item) => {
        const domain = getDocumentDomain(item.title, item.type, item.officialSource);
        return {
          id: item.id,
          bookmarkType: "legal_document",
          href: `/textes/${item.id}`,
          title: item.title,
          description: item.description,
          badge: domain,
          tag: item.type || "Texte officiel",
          ref: item.officialSource || "Journal Officiel de CI",
          metadata: [
            domain,
            item.type,
            item.status,
            item.officialSource,
          ].filter((value): value is string => Boolean(value)),
        };
      })}
    />
  );
}
