import { cookies } from "next/headers";
import { WorkspaceDashboard } from "@/components/dashboard/WorkspaceDashboard";
import { sessionCookieName } from "@/server/auth/web-session";
import { isLaravelApiConfigured, laravelApi } from "@/server/laravel/client";

export default async function EmployeeWorkspacePage() {
  const accessToken = (await cookies()).get(sessionCookieName)?.value;
  let stats: Array<{ label: string; value: number | string }> | undefined;

  if (isLaravelApiConfigured() && accessToken) {
    try {
      const [cases, documents, bookmarks, notifications] = await Promise.all([
        laravelApi.listWorkspaceCases(accessToken),
        laravelApi.listWorkspaceDocuments(accessToken),
        laravelApi.listBookmarks(accessToken),
        laravelApi.listNotifications(accessToken),
      ]);
      const unreadCount = notifications.filter((n) => !n.is_read).length;

      stats = [
        { label: "Mes démarches", value: cases.length },
        { label: "Documents personnels", value: documents.length },
        { label: "Favoris enregistrés", value: bookmarks.length },
        { label: "Notifications", value: unreadCount },
      ];
    } catch {
      // Graceful fallback
    }
  }

  return (
    <WorkspaceDashboard
      audience="Salarié / assuré"
      title="Votre espace personnel"
      description="Préparez vos démarches, vos documents et vos demandes d’accompagnement dans un espace distinct et confidentiel."
      stats={stats}
      cards={[
        {
          title: "Mes démarches & Dossiers",
          description:
            "Créez des dossiers personnels et suivez vos démarches en toute discrétion.",
          href: "/dossiers",
        },
        {
          title: "Mes documents privés",
          description:
            "Vos contrats et bulletins restent strictement personnels. Aucun accès employeur par défaut.",
          href: "/documents",
        },
        {
          title: "Repères de calcul & Droits",
          description:
            "Consultez les méthodes de calcul des congés, des préavis et des indemnités légales.",
          href: "/outils",
        },
        {
          title: "Mes favoris & Ma Boîte",
          description:
            "Retrouvez tous les textes, actualités et ressources que vous avez mis de côté.",
          href: "/favoris",
        },
        {
          title: "Code du travail & Prévoyance",
          description:
            "Consultez les lois, règlements et la jurisprudence en droit social ivoirien.",
          href: "/textes",
        },
        {
          title: "Demander une assistance",
          description:
            "Consultez notre catalogue de services et sollicitez l’accompagnement d’un juriste.",
          href: "/services",
        },
      ]}
    />
  );
}
