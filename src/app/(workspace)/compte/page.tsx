import { cookies } from "next/headers";
import { AccountPanel } from "@/components/workspace/AccountPanel";
import { sessionCookieName } from "@/server/auth/web-session";
import { isLaravelApiConfigured, laravelApi } from "@/server/laravel/client";
import type { LaravelUser } from "@/server/laravel/types";

export default async function AccountPage() {
  if (!isLaravelApiConfigured()) {
    return <AccountPanel state="configuration_required" user={null} />;
  }

  const accessToken = (await cookies()).get(sessionCookieName)?.value;

  if (!accessToken) {
    return <AccountPanel state="unavailable" user={null} />;
  }

  let user: LaravelUser | null = null;
  let state: "ready" | "unavailable" = "ready";

  try {
    user = await laravelApi.getCurrentUser(accessToken);
  } catch {
    state = "unavailable";
  }

  return <AccountPanel state={state} user={user} />;
}
