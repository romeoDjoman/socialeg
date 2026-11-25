import { CatalogPage } from "@/components/catalog/CatalogPage";
import { formatContentDate } from "@/lib/content-formatters";
import { laravelApi, loadLaravelCollection } from "@/server/laravel/client";

export const instant = false;

export default async function NewsPage() {
  const result = await loadLaravelCollection(() => laravelApi.listNews());

  return (
    <CatalogPage
      eyebrow="ACTUALITÉ SOCIALE • VEILLE & DÉCRYPTAGES"
      title="Actualité Sociale & Veille Juridique"
      description="Suivez en temps réel les réformes législatives, les accords collectifs, la jurisprudence sociale et les évolutions de prévoyance en Côte d'Ivoire."
      state={result.state}
      items={result.items.map((item) => ({
        id: item.id,
        bookmarkType: "news",
        href: `/actualites/${item.id}`,
        title: item.title,
        description: item.excerpt,
        badge: item.category || "Actualité Sociale",
        tag: formatContentDate(item.publishDate) || "Flash Info",
        ref: "Socialeg Veille Direct",
        metadata: [item.category, formatContentDate(item.publishDate)].filter(
          (value): value is string => Boolean(value),
        ),
      }))}
    />
  );
}
