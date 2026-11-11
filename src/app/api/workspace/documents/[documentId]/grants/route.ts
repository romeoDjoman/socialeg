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

export async function POST(
  request: Request,
  { params }: { params: Promise<{ documentId: string }> },
) {
  const accessToken = await getAccessToken();

  if (!accessToken) {
    return NextResponse.json(
      { error: { code: "SESSION_REQUIRED", message: "Connexion requise." } },
      { status: 401 },
    );
  }

  const { documentId } = await params;
  const id = Number(documentId);

  if (!Number.isInteger(id) || id <= 0) {
    return NextResponse.json(
      { error: { code: "INVALID_ID", message: "Identifiant de document invalide." } },
      { status: 400 },
    );
  }

  const body = (await request.json()) as {
    recipientUserId?: number;
    permission?: "read" | "contribute";
    expiresAt?: string;
  };

  if (!body.recipientUserId || !body.permission) {
    return NextResponse.json(
      { error: { code: "INVALID_INPUT", message: "L'identifiant du destinataire et la permission sont requis." } },
      { status: 400 },
    );
  }

  try {
    const grant = await laravelApi.createDocumentGrant(
      id,
      {
        recipientUserId: body.recipientUserId,
        permission: body.permission,
        ...(body.expiresAt ? { expiresAt: body.expiresAt } : {}),
      },
      accessToken,
    );
    return NextResponse.json({ data: grant }, { status: 201 });
  } catch (error) {
    return errorResponse(error);
  }
}

