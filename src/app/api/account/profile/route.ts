import { cookies } from "next/headers";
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

function errorResponse(error: unknown) {
  if (error instanceof LaravelApiConfigurationError) {
    return NextResponse.json(
      { error: { message: "Le backend Laravel n’est pas configuré." } },
      { status: 503 },
    );
  }

  if (error instanceof LaravelApiError && error.status < 500) {
    return NextResponse.json(
      { error: { message: "Les informations du profil n’ont pas pu être enregistrées." } },
      { status: error.status },
    );
  }

  return NextResponse.json(
    { error: { message: "Le service est momentanément indisponible." } },
    { status: 503 },
  );
}

export async function PUT(request: Request) {
  const accessToken = (await cookies()).get(sessionCookieName)?.value;

  if (!accessToken) {
    return NextResponse.json({ error: { message: "Connexion requise." } }, { status: 401 });
  }

  const body = (await request.json()) as Record<string, unknown>;
  const input = {
    firstName: getString(body.firstName),
    lastName: getString(body.lastName),
    phone: getString(body.phone),
    profileType: getString(body.profileType),
  };

  if (!input.firstName || !input.lastName || (input.profileType && !isMobileRegistrationProfileType(input.profileType))) {
    return NextResponse.json(
      { error: { message: "Renseignez le prénom, le nom et un profil reconnu." } },
      { status: 400 },
    );
  }

  try {
    const user = await laravelApi.updateCurrentUser(
      {
        firstName: input.firstName,
        lastName: input.lastName,
        phone: input.phone,
        ...(input.profileType ? { profileType: input.profileType } : {}),
      },
      accessToken,
    );
    const response = NextResponse.json({ data: user });
    response.cookies.set(sessionUserCookieName, serializeSessionUser(user), sessionCookieOptions());
    return response;
  } catch (error) {
    return errorResponse(error);
  }
}
