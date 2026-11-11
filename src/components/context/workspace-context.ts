export type WorkspaceContextOption = {
  id: string;
  label: string;
  caption: string;
  description: string;
  audience: "employeur" | "salarie";
};

export const fallbackWorkspaceContexts: WorkspaceContextOption[] = [
  {
    id: "demo:employeur",
    label: "Employeur / RH",
    caption: "Contexte organisationnel",
    description:
      "Prépare l’accès aux espaces de suivi d’une organisation lorsque votre délégation est confirmée.",
    audience: "employeur",
  },
  {
    id: "demo:salarie",
    label: "Salarié / assuré",
    caption: "Contexte personnel",
    description:
      "Prépare l’accès à un espace personnel. Ses données ne sont pas partagées avec un employeur par défaut.",
    audience: "salarie",
  },
] as const;

export type WorkspaceContextId = string;

export function getWorkspaceDashboardHref(context: WorkspaceContextOption | WorkspaceContextId) {
  const id = typeof context === "string" ? context : context.id;
  const audience = typeof context === "string" ? undefined : context.audience;

  return audience === "employeur" || id.startsWith("organization:") || id === "demo:employeur"
    ? "/employeur"
    : "/salarie";
}

export function isWorkspaceContextId(value: string | null): value is WorkspaceContextId {
  return Boolean(value?.trim());
}
