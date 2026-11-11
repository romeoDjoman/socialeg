import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ServiceRequestForm } from "@/components/workspace/ServiceRequestForm";
import { sessionCookieName } from "@/server/auth/web-session";
import { isLaravelApiConfigured, laravelApi } from "@/server/laravel/client";
import type { LaravelOrganizationMembership } from "@/server/laravel/types";

const serviceTitles: Record<string, string> = {
  "TRAV-01": "Consultation sur le contrat de travail",
  "TRAV-02": "Analyse d'un contrat de travail",
  "TRAV-03": "Rédaction ou révision de contrat sur mesure",
  "TRAV-04": "Analyse d'une rupture du contrat",
  "TRAV-05": "Vérification d'un calcul d'indemnités",
  "TRAV-06": "Assistance relative aux congés & absences",
  "TRAV-07": "Accompagnement à la procédure disciplinaire",
  "TRAV-08": "Assistance relative à un différend du travail",
  "PREV-01": "Assistance à l'immatriculation CNPS",
  "PREV-02": "Vérification indicative des cotisations CNPS",
  "PREV-03": "Assistance aux déclarations sociales (DISA)",
  "PREV-04": "Constitution de dossier de prestation CNPS",
  "PREV-05": "Analyse d'une situation d'affiliation",
  "PREV-06": "Accompagnement à une réclamation sociale",
};

export default async function ServiceRequestPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const serviceCode = (await searchParams).service?.trim() ?? "";
  const serviceTitle = serviceTitles[serviceCode] ?? "";

  if (!isLaravelApiConfigured()) {
    redirect("/services");
  }

  const accessToken = (await cookies()).get(sessionCookieName)?.value;
  if (!accessToken) {
    redirect(`/connexion?next=${encodeURIComponent(`/demande${serviceCode ? `?service=${serviceCode}` : ""}`)}`);
  }

  let memberships: LaravelOrganizationMembership[] = [];
  try {
    memberships = await laravelApi.listOrganizations(accessToken);
  } catch {
    // Continue with empty memberships
  }

  return (
    <ServiceRequestForm
      serviceCode={serviceCode}
      serviceTitle={serviceTitle}
      memberships={memberships}
    />
  );
}

