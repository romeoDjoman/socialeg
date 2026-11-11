import { cookies } from "next/headers";
import { WorkspaceDocuments } from "@/components/workspace/WorkspaceDocuments";
import { sessionCookieName } from "@/server/auth/web-session";
import { isLaravelApiConfigured, laravelApi } from "@/server/laravel/client";
import type {
  LaravelWorkspaceCase,
  LaravelWorkspaceDocument,
} from "@/server/laravel/types";

export default async function DocumentsPage() {
  if (!isLaravelApiConfigured()) {
    return <WorkspaceDocuments cases={[]} documents={[]} state="configuration_required" />;
  }

  const accessToken = (await cookies()).get(sessionCookieName)?.value;

  if (!accessToken) {
    return <WorkspaceDocuments cases={[]} documents={[]} state="unavailable" />;
  }

  let documents: LaravelWorkspaceDocument[] = [];
  let cases: LaravelWorkspaceCase[] = [];
  let state: "ready" | "unavailable" = "ready";

  try {
    [documents, cases] = await Promise.all([
      laravelApi.listWorkspaceDocuments(accessToken),
      laravelApi.listWorkspaceCases(accessToken),
    ]);
  } catch {
    state = "unavailable";
  }

  return <WorkspaceDocuments cases={cases} documents={documents} state={state} />;
}
