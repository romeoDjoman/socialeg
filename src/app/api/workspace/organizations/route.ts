import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  LaravelApiConfigurationError,
  LaravelApiError,
  laravelApi,
} from "@/server/laravel/client";
import { sessionCookieName } from "@/server/auth/web-session";

function errorResponse(error: unknown) {
  if (error instanceof LaravelApiConfigurationError) {
    return NextResponse.json({ error: { message: "Le backend Laravel n’est pas configuré." } }, { status: 503 });
  }

  if (error instanceof LaravelApiError && error.status < 500) {
    return NextResponse.json({ error: { message: "Cette action n’est pas autorisée ou les données sont incomplètes." } }, { status: error.status });
  }

  return NextResponse.json({ error: { message: "Le service est momentanément indisponible." } }, { status: 503 });
}

async function getAccessToken() {
  return (await cookies()).get(sessionCookieName)?.value;
}

export async function GET() {
  const accessToken = await getAccessToken();

  if (!accessToken) {
    return NextResponse.json({ error: { message: "Connexion requise." } }, { status: 401 });
  }

  try {
    const organizations = await laravelApi.listOrganizations(accessToken);
    return NextResponse.json({ data: organizations }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function POST(request: Request) {
  const accessToken = await getAccessToken();

  if (!accessToken) {
    return NextResponse.json({ error: { message: "Connexion requise." } }, { status: 401 });
  }

  const body = (await request.json()) as Record<string, unknown>;
  const legalName = typeof body.legalName === "string" ? body.legalName.trim() : "";
  const identifier = typeof body.identifier === "string" ? body.identifier.trim() : "";

  if (!legalName) {
    return NextResponse.json({ error: { message: "Indiquez la dénomination de l’organisation." } }, { status: 400 });
  }

  try {
    const organization = await laravelApi.createOrganization(
      { legalName, ...(identifier ? { identifier } : {}) },
      accessToken,
    );
    return NextResponse.json({ data: organization }, { status: 201 });
  } catch (error) {
    return errorResponse(error);
  }
}
