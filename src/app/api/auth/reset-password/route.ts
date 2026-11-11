import { NextResponse } from "next/server";
import {
  LaravelApiConfigurationError,
  LaravelApiError,
  laravelApi,
} from "@/server/laravel/client";

function getString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  const body = (await request.json()) as Record<string, unknown>;
  const input = {
    email: getString(body.email).toLowerCase(),
    token: getString(body.token),
    password: getString(body.password),
    passwordConfirmation: getString(body.passwordConfirmation),
  };

  if (
    !input.email.includes("@") ||
    !input.token ||
    input.password.length < 8 ||
    input.password !== input.passwordConfirmation
  ) {
    return NextResponse.json(
      { error: { message: "Vérifiez l’adresse e-mail, le lien reçu et le nouveau mot de passe." } },
      { status: 400 },
    );
  }

  try {
    await laravelApi.resetPassword(input);
    return NextResponse.json({ message: "Mot de passe réinitialisé." });
  } catch (error) {
    if (error instanceof LaravelApiConfigurationError) {
      return NextResponse.json(
        { error: { message: "Le backend Laravel n’est pas configuré." } },
        { status: 503 },
      );
    }

    if (error instanceof LaravelApiError && error.status < 500) {
      return NextResponse.json(
        { error: { message: "Le lien est invalide ou a expiré." } },
        { status: 400 },
      );
    }

    return NextResponse.json(
      { error: { message: "Le service est momentanément indisponible." } },
      { status: 503 },
    );
  }
}
