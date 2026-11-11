import type { LaravelUser } from "@/server/laravel/types";

export const sessionCookieName = "socialeg_sanctum_token";
export const sessionUserCookieName = "socialeg_user_hint";

export function sessionCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 14,
  };
}

export function serializeSessionUser(user: LaravelUser) {
  return JSON.stringify({
    id: user.id,
    email: user.email,
    firstName: user.firstName,
    lastName: user.lastName,
    profileType: user.profileType,
  });
}
