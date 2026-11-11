import { CatalogPage } from "@/components/catalog/CatalogPage";
import { laravelApi, loadLaravelCollection } from "@/server/laravel/client";

export const instant = false;

export default async function MagazinesPage() {
  const result = await loadLaravelCollection(() => laravelApi.listMagazines());

  return (
    <CatalogPage
      eyebrow="MAGAZINES"
      title="Éditions Socialeg"
      description="Les éditions publiées dans Laravel seront accessibles ici. Les parcours d’abonnement restent volontairement désactivés."
      state={result.state}
      items={result.items.map((item) => ({
        id: item.id,
        title: item.title,
        description: item.description,
        availability: item.isPremium ? "restricted" : "available",
        metadata: [item.issueNumber, item.publishedDate].filter(
          (value): value is string => Boolean(value),
        ),
      }))}
    />
  );
}
