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
      { error: { code: "REQUEST_REJECTED", message: "Action non autorisée sur ce dossier." } },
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
    const messages = await laravelApi.listCaseMessages(id, accessToken);
    return NextResponse.json({ data: messages });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function POST(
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

  const body = (await request.json()) as { content?: string };
  const content = body.content?.trim();

  if (!content) {
    return NextResponse.json(
      { error: { code: "INVALID_INPUT", message: "Le contenu du message ne peut pas être vide." } },
      { status: 400 },
    );
  }

  try {
    const createdMessage = await laravelApi.createCaseMessage(
      id,
      { content },
      accessToken,
    );
    return NextResponse.json({ data: createdMessage }, { status: 201 });
  } catch (error) {
    return errorResponse(error);
  }
}

