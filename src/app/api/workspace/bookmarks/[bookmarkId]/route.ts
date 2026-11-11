import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { LaravelApiError, laravelApi } from "@/server/laravel/client";
import { sessionCookieName } from "@/server/auth/web-session";

type BookmarkRouteContext = {
  params: Promise<{ bookmarkId: string }>;
};

export async function DELETE(_request: Request, context: BookmarkRouteContext) {
  const bookmarkId = Number((await context.params).bookmarkId);
  const accessToken = (await cookies()).get(sessionCookieName)?.value;

  if (!accessToken) {
    return NextResponse.json({ error: { message: "Connexion requise." } }, { status: 401 });
  }

  if (!Number.isInteger(bookmarkId) || bookmarkId < 1) {
    return NextResponse.json({ error: { message: "Favori invalide." } }, { status: 400 });
  }

  try {
    await laravelApi.deleteBookmark(bookmarkId, accessToken);
    return new NextResponse(null, { status: 204 });
  } catch (error) {
    const status = error instanceof LaravelApiError && error.status < 500 ? error.status : 503;
    return NextResponse.json(
      { error: { message: status === 503 ? "Le service est momentanément indisponible." : "Cette action n’est pas autorisée." } },
      { status },
    );
  }
}
