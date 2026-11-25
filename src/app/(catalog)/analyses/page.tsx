import { CatalogPage } from "@/components/catalog/CatalogPage";
import { formatContentDate, formatPublicationStatus } from "@/lib/content-formatters";
import { laravelApi, loadLaravelCollection } from "@/server/laravel/client";

export const instant = false;

export default async function AnalysesPage() {
  const result = await loadLaravelCollection(() => laravelApi.listAnalyses());

  return (
    <CatalogPage
      eyebrow="ANALYSES D'EXPERTS • DOCTRINE & JURISPRUDENCE"
      title="Analyses & Décryptages du Droit Social"
      description="Notes de doctrine approfondies, commentaires d'arrêts et analyses pratiques rédigées par des juristes et praticiens du droit ivoirien."
      state={result.state}
      items={result.items.map((item) => ({
        id: item.id,
        bookmarkType: "analysis",
        href: item.isLocked ? undefined : `/analyses/${item.id}`,
        title: item.title,
        description: item.excerpt,
        availability: item.isLocked ? "restricted" : "available",
        badge: item.status === "published" ? "DOCTRINE" : "ANALYSE PRATIQUE",
        tag: `${item.readingTimeMinutes || 5} min de lecture`,
        ref: formatContentDate(item.publishedAt) || "Jurisprudence & Pratique RH",
        metadata: [
          item.isLocked ? "Contenu Restreint" : "En libre accès",
          formatPublicationStatus(item.status),
          formatContentDate(item.publishedAt),
          `${item.readingTimeMinutes} min`,
        ].filter((value): value is string => Boolean(value)),
      }))}
    />
  );
}
