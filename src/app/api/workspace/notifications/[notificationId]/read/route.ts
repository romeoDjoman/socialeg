import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { LaravelApiError, laravelApi } from "@/server/laravel/client";
import { sessionCookieName } from "@/server/auth/web-session";

type NotificationRouteContext = {
  params: Promise<{ notificationId: string }>;
};

export async function PATCH(_request: Request, context: NotificationRouteContext) {
  const notificationId = Number((await context.params).notificationId);
  const accessToken = (await cookies()).get(sessionCookieName)?.value;

  if (!accessToken) {
    return NextResponse.json({ error: { message: "Connexion requise." } }, { status: 401 });
  }

  if (!Number.isInteger(notificationId) || notificationId < 1) {
    return NextResponse.json({ error: { message: "Notification invalide." } }, { status: 400 });
  }

  try {
    const notification = await laravelApi.markNotificationRead(notificationId, accessToken);
    return NextResponse.json({ data: notification });
  } catch (error) {
    const status = error instanceof LaravelApiError && error.status < 500 ? error.status : 503;
    return NextResponse.json(
      { error: { message: status === 503 ? "Le service est momentanément indisponible." : "Cette action n’est pas autorisée." } },
      { status },
    );
  }
}
