import { cookies } from "next/headers";
import { WorkspaceDashboard } from "@/components/dashboard/WorkspaceDashboard";
import { sessionCookieName } from "@/server/auth/web-session";
import { isLaravelApiConfigured, laravelApi } from "@/server/laravel/client";

export default async function EmployerWorkspacePage() {
  const accessToken = (await cookies()).get(sessionCookieName)?.value;
  let stats: Array<{ label: string; value: number | string }> | undefined;

  if (isLaravelApiConfigured() && accessToken) {
    try {
      const [cases, documents, orgs, notifications] = await Promise.all([
        laravelApi.listWorkspaceCases(accessToken),
        laravelApi.listWorkspaceDocuments(accessToken),
        laravelApi.listOrganizations(accessToken),
        laravelApi.listNotifications(accessToken),
      ]);
      const unreadCount = notifications.filter((n) => !n.is_read).length;

      stats = [
        { label: "Dossiers accessibles", value: cases.length },
        { label: "Documents privés", value: documents.length },
        { label: "Organisations rattachées", value: orgs.length },
        { label: "Notifications non lues", value: unreadCount },
      ];
    } catch {
      // Graceful fallback if backend is momentarily slow
    }
  }

  return (
    <WorkspaceDashboard
      audience="Employeur / RH"
      title="Votre espace organisationnel"
      description="Préparez le suivi des demandes, des documents et de l’accompagnement associés à votre organisation."
      stats={stats}
      cards={[
        {
          title: "Dossiers d’organisation",
          description:
            "Créez et suivez les dossiers accessibles pour votre organisation selon vos autorisations.",
          href: "/dossiers",
        },
        {
          title: "Bibliothèque documentaire",
          description:
            "Déposez des pièces dans un stockage privé et consultez uniquement celles qui vous sont autorisées.",
          href: "/documents",
        },
        {
          title: "Organisations & Rôles RH",
          description:
            "Consultez les organisations auxquelles vous appartenez et les délégations actives.",
          href: "/organisations",
        },
        {
          title: "Repères CNPS & Cotisations",
          description:
            "Consultez les fiches explicatives et méthodologies de calculs sociaux en vigueur.",
          href: "/outils",
        },
        {
          title: "Codes & Textes officiels",
          description:
            "Accédez au Code du travail, Code de prévoyance sociale et décrets d’application.",
          href: "/textes",
        },
        {
          title: "Prestations d’assistance RH",
          description:
            "Consultez le catalogue de prestations et sollicitez un accompagnement expert.",
          href: "/services",
        },
      ]}
    />
  );
}
