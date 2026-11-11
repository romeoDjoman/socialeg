import type {
  AuthenticatedSession,
  AuthorizedContext,
  ExplicitAccessGrant,
} from "@/server/auth/types";

export class AccessDeniedError extends Error {
  code = "ACCESS_DENIED";
}

export function canActivateContext(
  session: AuthenticatedSession,
  context: AuthorizedContext,
) {
  if (context.type === "personal") {
    return session.userId === context.subjectUserId;
  }

  return session.memberships.some(
    (membership) =>
      membership.organizationId === context.organizationId &&
      membership.status === "active",
  );
}

export function canReadPersonalResource(
  session: AuthenticatedSession,
  resourceOwnerUserId: string,
  grant: ExplicitAccessGrant | null,
  now = new Date(),
) {
  if (session.userId === resourceOwnerUserId) {
    return true;
  }

  return Boolean(
    grant &&
      grant.recipientUserId === session.userId &&
      grant.permission === "read" &&
      grant.status === "active" &&
      (grant.expiresAt === null || grant.expiresAt > now),
  );
}

export function requireContextAccess(
  session: AuthenticatedSession,
  context: AuthorizedContext,
) {
  if (!canActivateContext(session, context)) {
    throw new AccessDeniedError("The active session cannot access this context.");
  }
}
