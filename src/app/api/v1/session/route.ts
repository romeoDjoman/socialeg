import { NextResponse } from "next/server";
import {
  LaravelApiConfigurationError,
  LaravelApiError,
  laravelApi,
} from "@/server/laravel/client";
import { sessionCookieName } from "@/server/auth/web-session";

export async function GET(request: Request) {
  const accessToken = request.headers
    .get("cookie")
    ?.match(new RegExp(`${sessionCookieName}=([^;]+)`))?.[1];

  if (!accessToken) {
    return NextResponse.json(
      { error: { code: "SESSION_REQUIRED", message: "Connexion requise." } },
      { status: 401, headers: { "Cache-Control": "no-store" } },
    );
  }

  try {
    const user = await laravelApi.getCurrentUser(decodeURIComponent(accessToken));
    return NextResponse.json({ user }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    const status =
      error instanceof LaravelApiError && error.status < 500
        ? 401
        : error instanceof LaravelApiConfigurationError
          ? 503
          : 503;

    return NextResponse.json(
      {
        error: {
          code: status === 401 ? "SESSION_INVALID" : "BACKEND_UNAVAILABLE",
          message:
            status === 401
              ? "Votre session n’est plus valide."
              : "Le service est momentanément indisponible.",
        },
      },
      { status, headers: { "Cache-Control": "no-store" } },
    );
  }
}
