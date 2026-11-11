import { CatalogPage } from "@/components/catalog/CatalogPage";
import { formatContentDate, formatPublicationStatus } from "@/lib/content-formatters";
import { laravelApi, loadLaravelCollection } from "@/server/laravel/client";

export const instant = false;

export default async function AnalysesPage() {
  const result = await loadLaravelCollection(() => laravelApi.listAnalyses());

  return (
    <CatalogPage
      eyebrow="ANALYSES"
      title="Analyses publiées"
      description="Les analyses sont chargées depuis Laravel. Les contenus restreints restent signalés sans afficher de parcours de paiement."
      state={result.state}
      items={result.items.map((item) => ({
        id: item.id,
        bookmarkType: "analysis",
        href: item.isLocked ? undefined : `/analyses/${item.id}`,
        title: item.title,
        description: item.excerpt,
        availability: item.isLocked ? "restricted" : "available",
        metadata: [formatPublicationStatus(item.status), formatContentDate(item.publishedAt), `${item.readingTimeMinutes} min`].filter(
          (value): value is string => Boolean(value),
        ),
      }))}
    />
  );
}
