import { NextResponse } from "next/server";
import { laravelApi } from "@/server/laravel/client";

export type SearchResult = {
  id: string;
  type: "document" | "news" | "analysis" | "tool";
  label: string;
  title: string;
  summary: string;
  href: string;
};

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.trim() || "";

  if (!q) {
    return NextResponse.json({ results: [] });
  }

  try {
    const [docsRes, newsRes, analysesRes, resourcesRes] = await Promise.allSettled([
      laravelApi.listLegalDocuments(q),
      laravelApi.listNews(q),
      laravelApi.listAnalyses(q),
      laravelApi.listResources(q),
    ]);

    const results: SearchResult[] = [];

    if (docsRes.status === "fulfilled") {
      for (const doc of docsRes.value.slice(0, 5)) {
        results.push({
          id: `doc-${doc.id}`,
          type: "document",
          label: doc.type || "Texte officiel",
          title: doc.title,
          summary: doc.officialSource || doc.description || "Texte juridique ivoirien",
          href: `/textes/${doc.id}`,
        });
      }
    }

    if (newsRes.status === "fulfilled") {
      for (const item of newsRes.value.slice(0, 4)) {
        results.push({
          id: `news-${item.id}`,
          type: "news",
          label: item.category || "Actualité",
          title: item.title,
          summary: item.excerpt || "Actualité du droit social",
          href: `/actualites/${item.id}`,
        });
      }
    }

    if (analysesRes.status === "fulfilled") {
      for (const item of analysesRes.value.slice(0, 4)) {
        results.push({
          id: `analysis-${item.id}`,
          type: "analysis",
          label: item.category?.name || "Analyse",
          title: item.title,
          summary: item.excerpt || "Décryptage juridique",
          href: `/analyses/${item.id}`,
        });
      }
    }

    if (resourcesRes.status === "fulfilled") {
      for (const item of resourcesRes.value.slice(0, 4)) {
        results.push({
          id: `res-${item.id}`,
          type: "tool",
          label: item.type || "Outil",
          title: item.title,
          summary: item.description || "Ressource pratique",
          href: `/outils/${item.id}`,
        });
      }
    }

    return NextResponse.json({ results });
  } catch (error) {
    return NextResponse.json(
      { error: { message: error instanceof Error ? error.message : "Erreur de recherche" } },
      { status: 500 },
    );
  }
}
