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
      { error: { code: "REQUEST_REJECTED", message: "Cette action n’est pas autorisée ou les données sont incomplètes." } },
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

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ caseId: string }> },
) {
  const accessToken = await getAccessToken();

  if (!accessToken) {
    return NextResponse.json(
      { error: { code: "SESSION_REQUIRED", message: "Connexion requise." } },
      { status: 401 },
    );
  }

  const { caseId } = await params;
  const id = Number(caseId);

  if (!Number.isInteger(id) || id <= 0) {
    return NextResponse.json(
      { error: { code: "INVALID_ID", message: "Identifiant de dossier invalide." } },
      { status: 400 },
    );
  }

  try {
    const workspaceCase = await laravelApi.getWorkspaceCase(id, accessToken);
    return NextResponse.json({ data: workspaceCase }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ caseId: string }> },
) {
  const accessToken = await getAccessToken();

  if (!accessToken) {
    return NextResponse.json(
      { error: { code: "SESSION_REQUIRED", message: "Connexion requise." } },
      { status: 401 },
    );
  }

  const { caseId } = await params;
  const id = Number(caseId);

  if (!Number.isInteger(id) || id <= 0) {
    return NextResponse.json(
      { error: { code: "INVALID_ID", message: "Identifiant de dossier invalide." } },
      { status: 400 },
    );
  }

  const body = (await request.json()) as {
    title?: string;
    description?: string;
    status?: "draft" | "submitted" | "in_review" | "closed";
  };

  try {
    const updated = await laravelApi.updateWorkspaceCase(
      id,
      {
        ...(body.title ? { title: body.title.trim() } : {}),
        ...(typeof body.description === "string" ? { description: body.description.trim() } : {}),
        ...(body.status ? { status: body.status } : {}),
      },
      accessToken,
    );
    return NextResponse.json({ data: updated });
  } catch (error) {
    return errorResponse(error);
  }
}

