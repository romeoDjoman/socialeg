import type { ReactNode } from "react";
import { cookies } from "next/headers";
import { connection } from "next/server";
import { redirect } from "next/navigation";
import { WorkspaceContextProvider } from "@/components/context/WorkspaceContextProvider";
import {
  fallbackWorkspaceContexts,
  type WorkspaceContextOption,
} from "@/components/context/workspace-context";
import { WorkspaceShell } from "@/components/layouts/WorkspaceShell";
import { getPersonalWorkspaceAudience, getProfileTypeLabel } from "@/domain/user-profiles";
import { sessionCookieName } from "@/server/auth/web-session";
import { isLaravelApiConfigured, laravelApi } from "@/server/laravel/client";

export const instant = false;

export default async function WorkspaceLayout({ children }: { children: ReactNode }) {
  await connection();

  let workspaceContexts: WorkspaceContextOption[] = fallbackWorkspaceContexts;

  if (isLaravelApiConfigured()) {
    const accessToken = (await cookies()).get(sessionCookieName)?.value;

    if (!accessToken) {
      redirect("/connexion");
    }

    try {
      const [user, contexts] = await Promise.all([
        laravelApi.getCurrentUser(accessToken),
        laravelApi.listContexts(accessToken),
      ]);

      workspaceContexts = contexts.map((context) => {
        if (context.type === "organization") {
          return {
            id: context.id,
            label: context.label,
            caption: context.role ? `Organisation · ${context.role}` : "Contexte organisationnel",
            description:
              "Navigation organisationnelle. Les accès effectifs aux dossiers et documents restent vérifiés côté serveur.",
            audience: "employeur" as const,
          };
        }

        return {
          id: context.id,
          label: "Espace personnel",
          caption: getProfileTypeLabel(user.profileType),
          description:
            "Espace distinct de toute organisation. Vos données personnelles ne sont pas partagées par défaut.",
          audience: getPersonalWorkspaceAudience(user.profileType),
        };
      });
    } catch {
      redirect("/connexion");
    }
  }

  return (
    <WorkspaceContextProvider contexts={workspaceContexts}>
      <WorkspaceShell>{children}</WorkspaceShell>
    </WorkspaceContextProvider>
  );
}
