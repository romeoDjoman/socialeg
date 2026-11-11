import { NextResponse } from "next/server";
import {
  LaravelApiConfigurationError,
  LaravelApiError,
  laravelApi,
} from "@/server/laravel/client";
import {
  serializeSessionUser,
  sessionCookieName,
  sessionCookieOptions,
  sessionUserCookieName,
} from "@/server/auth/web-session";

function getString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  const body = (await request.json()) as Record<string, unknown>;
  const email = getString(body.email);
  const password = getString(body.password);

  if (!email || !password) {
    return NextResponse.json(
      { error: { code: "INVALID_INPUT", message: "E-mail et mot de passe requis." } },
      { status: 400 },
    );
  }

  try {
    const session = await laravelApi.login(email, password);
    const response = NextResponse.json({ user: session.user });

    response.cookies.set(sessionCookieName, session.jwt, sessionCookieOptions());
    response.cookies.set(
      sessionUserCookieName,
      serializeSessionUser(session.user),
      sessionCookieOptions(),
    );

    return response;
  } catch (error) {
    if (error instanceof LaravelApiConfigurationError) {
      return NextResponse.json(
        { error: { code: "BACKEND_NOT_CONFIGURED", message: "Le backend Laravel n’est pas configuré." } },
        { status: 503 },
      );
    }

    if (error instanceof LaravelApiError && error.status < 500) {
      return NextResponse.json(
        { error: { code: "INVALID_CREDENTIALS", message: "Identifiants invalides." } },
        { status: 401 },
      );
    }

    return NextResponse.json(
      { error: { code: "BACKEND_UNAVAILABLE", message: "Le service est momentanément indisponible." } },
      { status: 503 },
    );
  }
}
