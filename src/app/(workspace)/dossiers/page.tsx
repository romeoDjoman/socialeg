import { cookies } from "next/headers";
import { WorkspaceCases } from "@/components/workspace/WorkspaceCases";
import { sessionCookieName } from "@/server/auth/web-session";
import { isLaravelApiConfigured, laravelApi } from "@/server/laravel/client";
import type {
  LaravelOrganizationMembership,
  LaravelWorkspaceCase,
} from "@/server/laravel/types";

export default async function CasesPage() {
  if (!isLaravelApiConfigured()) {
    return <WorkspaceCases cases={[]} memberships={[]} state="configuration_required" />;
  }

  const accessToken = (await cookies()).get(sessionCookieName)?.value;

  if (!accessToken) {
    return <WorkspaceCases cases={[]} memberships={[]} state="unavailable" />;
  }

  let cases: LaravelWorkspaceCase[] = [];
  let memberships: LaravelOrganizationMembership[] = [];
  let state: "ready" | "unavailable" = "ready";

  try {
    [cases, memberships] = await Promise.all([
      laravelApi.listWorkspaceCases(accessToken),
      laravelApi.listOrganizations(accessToken),
    ]);
  } catch {
    state = "unavailable";
  }

  return <WorkspaceCases cases={cases} memberships={memberships} state={state} />;
}
