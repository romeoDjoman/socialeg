import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { WorkspaceOrganizationDetail } from "@/components/workspace/WorkspaceOrganizationDetail";
import { sessionCookieName } from "@/server/auth/web-session";
import { isLaravelApiConfigured, laravelApi } from "@/server/laravel/client";
import type { LaravelOrganizationMembership } from "@/server/laravel/types";

export default async function OrganizationDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  if (!isLaravelApiConfigured()) {
    redirect("/organisations");
  }

  const accessToken = (await cookies()).get(sessionCookieName)?.value;

  if (!accessToken) {
    redirect("/connexion");
  }

  const { id } = await params;
  const orgId = Number(id);

  if (!Number.isInteger(orgId) || orgId <= 0) {
    notFound();
  }

  let memberships: LaravelOrganizationMembership[] = [];
  try {
    memberships = await laravelApi.listOrganizations(accessToken);
  } catch {
    redirect("/organisations");
  }

  const currentMembership = memberships.find((m) => m.organization_id === orgId);

  if (!currentMembership) {
    notFound();
  }

  let members: LaravelOrganizationMembership[] = [currentMembership];
  if (currentMembership.role === "owner" || currentMembership.role === "rh_manager") {
    try {
      members = await laravelApi.listOrganizationMembers(orgId, accessToken);
    } catch {
      // Fallback to current membership
    }
  }

  return (
    <WorkspaceOrganizationDetail
      currentMembership={currentMembership}
      members={members}
    />
  );
}

