import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  LaravelApiConfigurationError,
  LaravelApiError,
  laravelApi,
} from "@/server/laravel/client";
import { sessionCookieName } from "@/server/auth/web-session";

type DownloadRouteContext = {
  params: Promise<{ documentId: string }>;
};

function unavailableResponse(status: number, message: string) {
  return NextResponse.json({ error: { message } }, { status });
}

export async function GET(_request: Request, context: DownloadRouteContext) {
  const documentId = Number((await context.params).documentId);
  const accessToken = (await cookies()).get(sessionCookieName)?.value;

  if (!accessToken) {
    return unavailableResponse(401, "Connexion requise.");
  }

  if (!Number.isInteger(documentId) || documentId < 1) {
    return unavailableResponse(400, "Document invalide.");
  }

  try {
    const upstream = await laravelApi.downloadWorkspaceDocument(documentId, accessToken);
    const headers = new Headers();
    const contentType = upstream.headers.get("content-type");
    const contentDisposition = upstream.headers.get("content-disposition");

    if (contentType) headers.set("content-type", contentType);
    if (contentDisposition) headers.set("content-disposition", contentDisposition);
    headers.set("cache-control", "private, no-store");

    return new NextResponse(upstream.body, { headers });
  } catch (error) {
    if (error instanceof LaravelApiError && error.status < 500) {
      return unavailableResponse(error.status, "Document indisponible ou accès non autorisé.");
    }

    if (error instanceof LaravelApiConfigurationError) {
      return unavailableResponse(503, "Le backend Laravel n’est pas configuré.");
    }

    return unavailableResponse(503, "Le service est momentanément indisponible.");
  }
}
