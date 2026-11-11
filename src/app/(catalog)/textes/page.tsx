import { CatalogPage } from "@/components/catalog/CatalogPage";
import { laravelApi, loadLaravelCollection } from "@/server/laravel/client";

export const instant = false;

export default async function LegalDocumentsPage() {
  const result = await loadLaravelCollection(() => laravelApi.listLegalDocuments());

  return (
    <CatalogPage
      eyebrow="TEXTES ET DOCUMENTS"
      title="Références documentaires"
      description="Les documents publiés par Laravel sont présentés avec leur source et leur statut lorsqu’ils sont renseignés."
      state={result.state}
      items={result.items.map((item) => ({
        id: item.id,
        bookmarkType: "legal_document",
        href: `/textes/${item.id}`,
        title: item.title,
        description: item.description,
        metadata: [item.type, item.status, item.officialSource].filter(
          (value): value is string => Boolean(value),
        ),
      }))}
    />
  );
}
