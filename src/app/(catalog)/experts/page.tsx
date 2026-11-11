import { CatalogPage } from "@/components/catalog/CatalogPage";
import { laravelApi, loadLaravelCollection } from "@/server/laravel/client";

export const instant = false;

export default async function ExpertsPage() {
  const result = await loadLaravelCollection(() => laravelApi.listExperts());

  return (
    <CatalogPage
      eyebrow="EXPERTS"
      title="Intervenants référencés"
      description="Les profils proviennent du backend Laravel partagé. Seules les informations destinées à être publiques sont affichées ici."
      state={result.state}
      items={result.items.map((item) => ({
        id: item.id,
        title: [item.firstName, item.lastName].filter(Boolean).join(" ") || "Expert Socialeg",
        description: item.bio,
        metadata: [item.titleRole, item.domain?.name].filter((val): val is string => Boolean(val)),
        href: `/experts/${item.id}`,
      }))}
    />
  );
}
