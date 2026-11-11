import { NextResponse } from "next/server";
import { isMobileRegistrationProfileType } from "@/domain/user-profiles";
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
  const input = {
    firstName: getString(body.firstName),
    lastName: getString(body.lastName),
    email: getString(body.email),
    phone: getString(body.phone),
    password: getString(body.password),
    profileType: getString(body.profileType),
  };

  if (
    !input.firstName ||
    !input.lastName ||
    !input.email ||
    !input.phone ||
    input.password.length < 6 ||
    !isMobileRegistrationProfileType(input.profileType)
  ) {
    return NextResponse.json(
      {
        error: {
          code: "INVALID_INPUT",
          message: "Veuillez renseigner tous les champs requis.",
        },
      },
      { status: 400 },
    );
  }

  try {
    const session = await laravelApi.register(input);
    const response = NextResponse.json({ user: session.user }, { status: 201 });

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
        { error: { code: "REGISTRATION_REJECTED", message: "Impossible de créer le compte avec ces informations." } },
        { status: 422 },
      );
    }

    return NextResponse.json(
      { error: { code: "BACKEND_UNAVAILABLE", message: "Le service est momentanément indisponible." } },
      { status: 503 },
    );
  }
}
