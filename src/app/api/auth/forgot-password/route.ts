import { NextResponse } from "next/server";
import {
  LaravelApiConfigurationError,
  LaravelApiError,
  laravelApi,
} from "@/server/laravel/client";

function getEmail(value: unknown) {
  return typeof value === "string" ? value.trim().toLowerCase() : "";
}

export async function POST(request: Request) {
  const body = (await request.json()) as Record<string, unknown>;
  const email = getEmail(body.email);

  if (!email || !email.includes("@")) {
    return NextResponse.json(
      { error: { message: "Saisissez une adresse e-mail valide." } },
      { status: 400 },
    );
  }

  try {
    await laravelApi.requestPasswordReset(email);
  } catch (error) {
    if (error instanceof LaravelApiConfigurationError) {
      return NextResponse.json(
        { error: { message: "Le backend Laravel n’est pas configuré." } },
        { status: 503 },
      );
    }

    if (!(error instanceof LaravelApiError) || error.status >= 500) {
      return NextResponse.json(
        { error: { message: "Le service est momentanément indisponible." } },
        { status: 503 },
      );
    }
  }

  return NextResponse.json({
    message: "Si cette adresse correspond à un compte, un lien de réinitialisation vient d’être envoyé.",
  });
}
