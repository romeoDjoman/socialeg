import { cookies } from "next/headers";
import { WorkspaceNotifications } from "@/components/workspace/WorkspaceNotifications";
import { sessionCookieName } from "@/server/auth/web-session";
import { isLaravelApiConfigured, laravelApi } from "@/server/laravel/client";
import type { LaravelNotification } from "@/server/laravel/types";

export default async function NotificationsPage() {
  if (!isLaravelApiConfigured()) {
    return <WorkspaceNotifications notifications={[]} state="configuration_required" />;
  }

  const accessToken = (await cookies()).get(sessionCookieName)?.value;

  if (!accessToken) {
    return <WorkspaceNotifications notifications={[]} state="unavailable" />;
  }

  let notifications: LaravelNotification[] = [];
  let state: "ready" | "unavailable" = "ready";

  try {
    notifications = await laravelApi.listNotifications(accessToken);
  } catch {
    state = "unavailable";
  }

  return <WorkspaceNotifications notifications={notifications} state={state} />;
}
