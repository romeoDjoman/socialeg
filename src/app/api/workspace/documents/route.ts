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
    return NextResponse.json(
      { error: { code: "BACKEND_NOT_CONFIGURED", message: "Le backend Laravel n’est pas configuré." } },
      { status: 503 },
    );
  }

  if (error instanceof LaravelApiError && error.status < 500) {
    return NextResponse.json(
      { error: { code: "REQUEST_REJECTED", message: "Le dépôt n’est pas autorisé ou le fichier est invalide." } },
      { status: error.status },
    );
  }

  return NextResponse.json(
    { error: { code: "BACKEND_UNAVAILABLE", message: "Le service est momentanément indisponible." } },
    { status: 503 },
  );
}

async function getAccessToken() {
  return (await cookies()).get(sessionCookieName)?.value;
}

export async function GET() {
  const accessToken = await getAccessToken();

  if (!accessToken) {
    return NextResponse.json(
      { error: { code: "SESSION_REQUIRED", message: "Connexion requise." } },
      { status: 401 },
    );
  }

  try {
    const documents = await laravelApi.listWorkspaceDocuments(accessToken);
    return NextResponse.json({ data: documents }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function POST(request: Request) {
  const accessToken = await getAccessToken();

  if (!accessToken) {
    return NextResponse.json(
      { error: { code: "SESSION_REQUIRED", message: "Connexion requise." } },
      { status: 401 },
    );
  }

  const formData = await request.formData();
  const file = formData.get("file");
  const classification = formData.get("classification");
  const workspaceCaseId = formData.get("workspaceCaseId");

  if (
    !(file instanceof File) ||
    file.size === 0 ||
    (classification !== "restricted" && classification !== "confidential")
  ) {
    return NextResponse.json(
      { error: { code: "INVALID_INPUT", message: "Veuillez sélectionner un fichier et une classification." } },
      { status: 400 },
    );
  }

  const upstreamFormData = new FormData();
  upstreamFormData.set("file", file);
  upstreamFormData.set("classification", classification);

  if (typeof workspaceCaseId === "string" && /^\d+$/.test(workspaceCaseId)) {
    upstreamFormData.set("workspaceCaseId", workspaceCaseId);
  }

  try {
    const document = await laravelApi.uploadWorkspaceDocument(upstreamFormData, accessToken);
    return NextResponse.json({ data: document }, { status: 201 });
  } catch (error) {
    return errorResponse(error);
  }
}
