import { NextResponse } from "next/server";
import { laravelApi } from "@/server/laravel/client";
import { sessionCookieName, sessionUserCookieName } from "@/server/auth/web-session";

export async function POST(request: Request) {
  const accessToken = request.headers
    .get("cookie")
    ?.match(new RegExp(`${sessionCookieName}=([^;]+)`))?.[1];

  if (accessToken) {
    try {
      await laravelApi.logout(decodeURIComponent(accessToken));
    } catch {
      // The browser session must still be cleared if Laravel is unavailable.
    }
  }

  const response = NextResponse.json({ success: true });
  response.cookies.delete(sessionCookieName);
  response.cookies.delete(sessionUserCookieName);
  return response;
}
