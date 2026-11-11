export type MembershipRole =
  | "organization_owner"
  | "rh_manager"
  | "authorized_representative"
  | "practitioner";

export type ActiveMembership = {
  organizationId: string;
  role: MembershipRole;
  status: "active";
};

export type AuthenticatedSession = {
  userId: string;
  memberships: ActiveMembership[];
};

export type PersonalContext = {
  type: "personal";
  subjectUserId: string;
};

export type OrganizationContext = {
  type: "organization";
  organizationId: string;
};

export type AuthorizedContext = PersonalContext | OrganizationContext;

export type ExplicitAccessGrant = {
  resourceId: string;
  resourceType: "case" | "document";
  recipientUserId: string;
  permission: "read" | "contribute";
  status: "active";
  expiresAt: Date | null;
};
