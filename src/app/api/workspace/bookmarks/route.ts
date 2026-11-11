import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  LaravelApiConfigurationError,
  LaravelApiError,
  laravelApi,
} from "@/server/laravel/client";
import type { LaravelBookmark } from "@/server/laravel/types";
import { sessionCookieName } from "@/server/auth/web-session";

const resourceTypes = new Set<LaravelBookmark["resource_type"]>([
  "analysis",
  "legal_document",
  "resource",
  "news",
]);

function errorResponse(error: unknown) {
  if (error instanceof LaravelApiConfigurationError) {
    return NextResponse.json(
      { error: { message: "Le backend Laravel n’est pas configuré." } },
      { status: 503 },
    );
  }

  if (error instanceof LaravelApiError && error.status < 500) {
    return NextResponse.json(
      { error: { message: "Cette action n’est pas autorisée." } },
      { status: error.status },
    );
  }

  return NextResponse.json(
    { error: { message: "Le service est momentanément indisponible." } },
    { status: 503 },
  );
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
    const bookmarks = await laravelApi.listBookmarks(accessToken);
    return NextResponse.json({ data: bookmarks }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function POST(request: Request) {
  const accessToken = await getAccessToken();

  if (!accessToken) {
    return NextResponse.json({ error: { message: "Connectez-vous pour enregistrer un contenu." } }, { status: 401 });
  }

  const body = (await request.json()) as Record<string, unknown>;
  const resourceType = body.resourceType;
  const resourceId = body.resourceId;

  if (
    typeof resourceType !== "string" ||
    !resourceTypes.has(resourceType as LaravelBookmark["resource_type"]) ||
    typeof resourceId !== "number" ||
    !Number.isInteger(resourceId) ||
    resourceId < 1
  ) {
    return NextResponse.json({ error: { message: "Contenu invalide." } }, { status: 400 });
  }

  try {
    const bookmark = await laravelApi.createBookmark(
      { resource_type: resourceType as LaravelBookmark["resource_type"], resource_id: resourceId },
      accessToken,
    );
    return NextResponse.json({ data: bookmark }, { status: 201 });
  } catch (error) {
    return errorResponse(error);
  }
}
