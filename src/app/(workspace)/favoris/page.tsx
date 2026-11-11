import { cookies } from "next/headers";
import {
  WorkspaceBookmarks,
  type WorkspaceBookmarkItem,
} from "@/components/workspace/WorkspaceBookmarks";
import { sessionCookieName } from "@/server/auth/web-session";
import { isLaravelApiConfigured, laravelApi } from "@/server/laravel/client";
import type { LaravelBookmark } from "@/server/laravel/types";

const fallbackPaths: Record<LaravelBookmark["resource_type"], string> = {
  analysis: "/analyses",
  legal_document: "/textes",
  resource: "/ressources",
  news: "/actualites",
};

export default async function BookmarksPage() {
  if (!isLaravelApiConfigured()) {
    return <WorkspaceBookmarks items={[]} state="configuration_required" />;
  }

  const accessToken = (await cookies()).get(sessionCookieName)?.value;

  if (!accessToken) {
    return <WorkspaceBookmarks items={[]} state="unavailable" />;
  }

  let items: WorkspaceBookmarkItem[] = [];
  let state: "ready" | "unavailable" = "ready";

  try {
    const [bookmarks, news, analyses, legalDocuments, resources] = await Promise.all([
      laravelApi.listBookmarks(accessToken),
      laravelApi.listNews(),
      laravelApi.listAnalyses(undefined, accessToken),
      laravelApi.listLegalDocuments(),
      laravelApi.listResources(undefined, accessToken),
    ]);

    const labels = new Map<string, string>();
    news.forEach((item) => labels.set(`news:${item.id}`, item.title));
    analyses.forEach((item) => labels.set(`analysis:${item.id}`, item.title));
    legalDocuments.forEach((item) => labels.set(`legal_document:${item.id}`, item.title));
    resources.forEach((item) => labels.set(`resource:${item.id}`, item.title));

    items = bookmarks.map((bookmark) => ({
      ...bookmark,
      label: labels.get(`${bookmark.resource_type}:${bookmark.resource_id}`) ?? `Contenu #${bookmark.resource_id}`,
      href: fallbackPaths[bookmark.resource_type],
    }));
  } catch {
    state = "unavailable";
  }

  return <WorkspaceBookmarks items={items} state={state} />;
}
