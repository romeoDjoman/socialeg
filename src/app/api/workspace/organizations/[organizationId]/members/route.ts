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
      { error: { code: "REQUEST_REJECTED", message: "Action non autorisée ou permissions insuffisantes." } },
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
  { params }: { params: Promise<{ organizationId: string }> },
) {
  const accessToken = await getAccessToken();

  if (!accessToken) {
    return NextResponse.json(
      { error: { code: "SESSION_REQUIRED", message: "Connexion requise." } },
      { status: 401 },
    );
  }

  const { organizationId } = await params;
  const id = Number(organizationId);

  if (!Number.isInteger(id) || id <= 0) {
    return NextResponse.json(
      { error: { code: "INVALID_ID", message: "Identifiant d'organisation invalide." } },
      { status: 400 },
    );
  }

  try {
    const members = await laravelApi.listOrganizationMembers(id, accessToken);
    return NextResponse.json({ data: members });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ organizationId: string }> },
) {
  const accessToken = await getAccessToken();

  if (!accessToken) {
    return NextResponse.json(
      { error: { code: "SESSION_REQUIRED", message: "Connexion requise." } },
      { status: 401 },
    );
  }

  const { organizationId } = await params;
  const id = Number(organizationId);

  if (!Number.isInteger(id) || id <= 0) {
    return NextResponse.json(
      { error: { code: "INVALID_ID", message: "Identifiant d'organisation invalide." } },
      { status: 400 },
    );
  }

  const body = (await request.json()) as {
    userId?: number;
    role?: "owner" | "rh_manager" | "authorized_representative";
  };

  if (!body.userId || !body.role) {
    return NextResponse.json(
      { error: { code: "INVALID_INPUT", message: "L'identifiant de l'utilisateur et le rôle sont obligatoires." } },
      { status: 400 },
    );
  }

  try {
    const member = await laravelApi.addOrganizationMember(
      id,
      {
        userId: body.userId,
        role: body.role,
      },
      accessToken,
    );
    return NextResponse.json({ data: member }, { status: 201 });
  } catch (error) {
    return errorResponse(error);
  }
}

