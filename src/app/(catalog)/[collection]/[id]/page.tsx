import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { ContentDetail } from "@/components/catalog/ContentDetail";
import { LegalDocumentReader } from "@/components/catalog/LegalDocumentReader";
import { formatContentDate } from "@/lib/content-formatters";
import { sessionCookieName } from "@/server/auth/web-session";
import {
  LaravelApiConfigurationError,
  LaravelApiError,
  laravelApi,
} from "@/server/laravel/client";

export const instant = false;

type DetailPageProps = {
  params: Promise<{ collection: string; id: string }>;
  searchParams: Promise<{ q?: string }>;
};

type DetailData = {
  attribution?: {
    name: string;
    role: string;
  } | null;
  backHref: string;
  backLabel: string;
  body: string | null;
  disclaimer?: string;
  eyebrow: string;
  locked: boolean;
  metadata: string[];
  summary?: string | null;
  title: string;
};

export default async function DetailPage({ params, searchParams }: DetailPageProps) {
  const { collection, id } = await params;
  const searchQuery = (await searchParams).q?.trim().slice(0, 120) ?? "";
  const itemId = Number(id);

  if (!Number.isInteger(itemId) || itemId < 1) {
    notFound();
  }

  const accessToken = (await cookies()).get(sessionCookieName)?.value;
  let detail: DetailData | null = null;
  let legalDocumentReaderData: {
    articles: Awaited<ReturnType<typeof laravelApi.listLegalArticles>>;
    document: Awaited<ReturnType<typeof laravelApi.getLegalDocument>>;
    nodes: Awaited<ReturnType<typeof laravelApi.listDocumentNodes>>;
  } | null = null;

  try {
    if (collection === "textes") {
      const [document, nodes, articles] = await Promise.all([
        laravelApi.getLegalDocument(itemId),
        laravelApi.listDocumentNodes(itemId),
        laravelApi.listLegalArticles(itemId, accessToken),
      ]);

      legalDocumentReaderData = { articles, document, nodes };
    }

    if (collection === "actualites") {
      const item = await laravelApi.getNews(itemId);
      detail = {
        backHref: "/actualites",
        backLabel: "Actualités",
        body: item.content ?? item.excerpt,
        eyebrow: "ACTUALITÉ",
        locked: false,
        metadata: [item.category, formatContentDate(item.publishDate)].filter((value): value is string => Boolean(value)),
        title: item.title,
      };
    }

    if (collection === "analyses") {
      const item = await laravelApi.getAnalysis(itemId, accessToken);
      detail = {
        attribution: item.expert
          ? { name: item.expert.fullName, role: item.expert.titleRole }
          : null,
        backHref: "/analyses",
        backLabel: "Analyses",
        body: item.content ?? item.excerpt,
        disclaimer:
          "AVERTISSEMENT : Les analyses publiées sur Socialeg sont des opinions d’experts et ne constituent pas un conseil juridique engageant la responsabilité de la plateforme.",
        eyebrow: "ANALYSE",
        locked: item.isLocked,
        metadata: [item.category?.name, formatContentDate(item.publishedAt), `${item.readingTimeMinutes} min`].filter(
          (value): value is string => Boolean(value),
        ),
        summary: item.excerpt,
        title: item.title,
      };
    }

    if (collection === "ressources") {
      const item = await laravelApi.getResource(itemId, accessToken);
      detail = {
        backHref: "/ressources",
        backLabel: "Ressources",
        body: item.content ?? item.description,
        eyebrow: "RESSOURCE",
        locked: item.isLocked,
        metadata: [item.type, item.category, item.author].filter((value): value is string => Boolean(value)),
        title: item.title,
      };
    }

    if (collection === "experts") {
      const item = await laravelApi.getExpert(itemId);
      const fullName = [item.firstName, item.lastName].filter(Boolean).join(" ") || "Expert Socialeg";
      detail = {
        backHref: "/experts",
        backLabel: "Experts",
        body: item.bio ?? "Profil d'expert référencé sur Socialeg.",
        eyebrow: "EXPERT EN DROIT SOCIAL",
        locked: false,
        metadata: [item.titleRole, item.domain?.name].filter((value): value is string => Boolean(value)),
        title: fullName,
      };
    }
  } catch (error) {
    if (!(error instanceof LaravelApiConfigurationError) && !(error instanceof LaravelApiError && error.status === 404)) {
      throw error;
    }
  }

  if (!detail) {
    if (legalDocumentReaderData) {
      return <LegalDocumentReader {...legalDocumentReaderData} searchQuery={searchQuery} />;
    }

    notFound();
  }

  return <ContentDetail {...detail} />;
}
