import { cookies } from "next/headers";
import { WorkspaceOrganizations } from "@/components/workspace/WorkspaceOrganizations";
import { sessionCookieName } from "@/server/auth/web-session";
import { isLaravelApiConfigured, laravelApi } from "@/server/laravel/client";
import type { LaravelOrganizationMembership } from "@/server/laravel/types";

export default async function OrganizationsPage() {
  if (!isLaravelApiConfigured()) {
    return <WorkspaceOrganizations memberships={[]} state="configuration_required" />;
  }

  const accessToken = (await cookies()).get(sessionCookieName)?.value;

  if (!accessToken) {
    return <WorkspaceOrganizations memberships={[]} state="unavailable" />;
  }

  let memberships: LaravelOrganizationMembership[] = [];
  let state: "ready" | "unavailable" = "ready";

  try {
    memberships = await laravelApi.listOrganizations(accessToken);
  } catch {
    state = "unavailable";
  }

  return <WorkspaceOrganizations memberships={memberships} state={state} />;
}
