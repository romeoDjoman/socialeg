import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  LaravelApiConfigurationError,
  LaravelApiError,
  laravelApi,
} from "@/server/laravel/client";
import {
  serializeSessionUser,
  sessionCookieName,
  sessionCookieOptions,
  sessionUserCookieName,
} from "@/server/auth/web-session";

const maxAvatarSize = 2 * 1024 * 1024;

function errorResponse(error: unknown) {
  if (error instanceof LaravelApiConfigurationError) {
    return NextResponse.json(
      { error: { message: "Le backend Laravel n’est pas configuré." } },
      { status: 503 },
    );
  }

  if (error instanceof LaravelApiError && error.status < 500) {
    return NextResponse.json(
      { error: { message: "La photo n’a pas pu être enregistrée." } },
      { status: error.status },
    );
  }

  return NextResponse.json(
    { error: { message: "Le service est momentanément indisponible." } },
    { status: 503 },
  );
}

export async function POST(request: Request) {
  const accessToken = (await cookies()).get(sessionCookieName)?.value;

  if (!accessToken) {
    return NextResponse.json({ error: { message: "Connexion requise." } }, { status: 401 });
  }

  const body = await request.formData();
  const avatar = body.get("avatar");

  if (!(avatar instanceof File) || !avatar.type.startsWith("image/") || avatar.size > maxAvatarSize) {
    return NextResponse.json(
      { error: { message: "Choisissez une image de 2 Mo maximum." } },
      { status: 400 },
    );
  }

  const laravelFormData = new FormData();
  laravelFormData.set("files", avatar, avatar.name);

  try {
    const user = await laravelApi.uploadCurrentUserAvatar(laravelFormData, accessToken);
    const response = NextResponse.json({ data: user });
    response.cookies.set(sessionUserCookieName, serializeSessionUser(user), sessionCookieOptions());
    return response;
  } catch (error) {
    return errorResponse(error);
  }
}
