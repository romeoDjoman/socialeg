import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  LaravelApiConfigurationError,
  LaravelApiError,
  laravelApi,
} from "@/server/laravel/client";
import { sessionCookieName } from "@/server/auth/web-session";

function getString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function getOrganizationId(value: unknown) {
  return typeof value === "number" && Number.isInteger(value) && value > 0
    ? value
    : undefined;
}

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

export async function GET() {
  const accessToken = await getAccessToken();

  if (!accessToken) {
    return NextResponse.json(
      { error: { code: "SESSION_REQUIRED", message: "Connexion requise." } },
      { status: 401 },
    );
  }

  try {
    const cases = await laravelApi.listWorkspaceCases(accessToken);
    return NextResponse.json({ data: cases }, { headers: { "Cache-Control": "no-store" } });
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

  const body = (await request.json()) as Record<string, unknown>;
  const scope = body.scope === "organization" ? "organization" : body.scope === "personal" ? "personal" : null;
  const title = getString(body.title);
  const description = getString(body.description);
  const organizationId = getOrganizationId(body.organizationId);

  if (!scope || !title || (scope === "organization" && !organizationId)) {
    return NextResponse.json(
      { error: { code: "INVALID_INPUT", message: "Veuillez compléter les informations requises." } },
      { status: 400 },
    );
  }

  try {
    const workspaceCase = await laravelApi.createWorkspaceCase(
      {
        scope,
        ...(organizationId ? { organizationId } : {}),
        title,
        ...(description ? { description } : {}),
      },
      accessToken,
    );
    return NextResponse.json({ data: workspaceCase }, { status: 201 });
  } catch (error) {
    return errorResponse(error);
  }
}
