import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { LaravelApiError, laravelApi } from "@/server/laravel/client";
import { sessionCookieName } from "@/server/auth/web-session";

export async function GET() {
  const accessToken = (await cookies()).get(sessionCookieName)?.value;

  if (!accessToken) {
    return NextResponse.json({ error: { message: "Connexion requise." } }, { status: 401 });
  }

  try {
    const notifications = await laravelApi.listNotifications(accessToken);
    return NextResponse.json({ data: notifications }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    const status = error instanceof LaravelApiError && error.status < 500 ? error.status : 503;
    return NextResponse.json(
      { error: { message: status === 503 ? "Le service est momentanément indisponible." : "Cette action n’est pas autorisée." } },
      { status },
    );
  }
}
