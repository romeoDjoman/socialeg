import { CatalogPage } from "@/components/catalog/CatalogPage";
import { laravelApi, loadLaravelCollection } from "@/server/laravel/client";

export const instant = false;

export default async function ResourcesPage() {
  const result = await loadLaravelCollection(() => laravelApi.listResources());

  return (
    <CatalogPage
      eyebrow="RESSOURCES PRATIQUES"
      title="Ressources disponibles"
      description="Cette sélection reprend les ressources gérées dans Laravel. Les tarifs et paiements sont volontairement hors périmètre."
      state={result.state}
      items={result.items.map((item) => ({
        id: item.id,
        bookmarkType: "resource",
        href: item.isLocked ? undefined : `/ressources/${item.id}`,
        title: item.title,
        description: item.description,
        availability: item.isLocked ? "restricted" : "available",
        metadata: [item.type, item.category, item.author].filter(
          (value): value is string => Boolean(value),
        ),
      }))}
    />
  );
}
