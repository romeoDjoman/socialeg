import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  LaravelApiConfigurationError,
  LaravelApiError,
  laravelApi,
} from "@/server/laravel/client";
import { sessionCookieName } from "@/server/auth/web-session";

function getString(value: unknown) {
  return typeof value === "string" ? value : "";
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
      { error: { message: "Le mot de passe actuel est incorrect ou la modification a été refusée." } },
      { status: error.status },
    );
  }

  return NextResponse.json(
    { error: { message: "Le service est momentanément indisponible." } },
    { status: 503 },
  );
}

export async function POST(request: Request) {
  const accessToken = (await cookies()).get(sessionCookieName)?.value;

  if (!accessToken) {
    return NextResponse.json({ error: { message: "Connexion requise." } }, { status: 401 });
  }

  const body = (await request.json()) as Record<string, unknown>;
  const currentPassword = getString(body.currentPassword);
  const password = getString(body.password);
  const passwordConfirmation = getString(body.passwordConfirmation);

  if (!currentPassword || password.length < 6 || password !== passwordConfirmation) {
    return NextResponse.json(
      { error: { message: "Vérifiez le mot de passe actuel et la confirmation du nouveau mot de passe." } },
      { status: 400 },
    );
  }

  try {
    await laravelApi.changePassword({ currentPassword, password }, accessToken);
    return NextResponse.json({ success: true });
  } catch (error) {
    return errorResponse(error);
  }
}
