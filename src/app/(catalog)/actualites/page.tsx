import { CatalogPage } from "@/components/catalog/CatalogPage";
import { formatContentDate } from "@/lib/content-formatters";
import { laravelApi, loadLaravelCollection } from "@/server/laravel/client";

export const instant = false;

export default async function NewsPage() {
  const result = await loadLaravelCollection(() => laravelApi.listNews());

  return (
    <CatalogPage
      eyebrow="ACTUALITÉS"
      title="Les publications Socialeg"
      description="Retrouvez les actualités publiées par l’équipe dans l’application Mobile et le backend Laravel commun."
      state={result.state}
      items={result.items.map((item) => ({
        id: item.id,
        bookmarkType: "news",
        href: `/actualites/${item.id}`,
        title: item.title,
        description: item.excerpt,
        metadata: [item.category, formatContentDate(item.publishDate)].filter(
          (value): value is string => Boolean(value),
        ),
      }))}
    />
  );
}
