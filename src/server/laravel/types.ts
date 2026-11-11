export type LaravelCollection<T> = {
  data: T[];
};

export type LaravelDomain = {
  id: number;
  name: string;
  slugId: string;
  description: string | null;
  icon: string | null;
  color: string | null;
};

export type LaravelUser = {
  id: number;
  username: string;
  email: string;
  phone: string | null;
  firstName: string | null;
  lastName: string | null;
  profileType: string | null;
  subscriptionStatus: string | null;
  avatar: { url: string | null } | null;
};

export type LaravelAuthResponse = {
  jwt: string;
  user: LaravelUser;
};

export type LaravelNews = {
  id: number;
  title: string;
  excerpt: string | null;
  content: string | null;
  category: string | null;
  imageUrl: string | null;
  publishDate: string | null;
  colorHex: string | null;
  isPremium: boolean;
};

export type LaravelAnalysis = {
  id: number;
  title: string;
  slug: string | null;
  excerpt: string | null;
  content: string | null;
  status: string;
  publishedAt: string | null;
  readingTimeMinutes: number;
  imageUrl: string | null;
  isPremium: boolean;
  isLocked: boolean;
  lockReason: string | null;
  category: {
    id: number;
    name: string;
    slug: string | null;
    colorCode: string | null;
  } | null;
  expert: {
    id: number;
    fullName: string;
    titleRole: string;
    bio: string;
    avatarUrl: string | null;
  } | null;
};

export type LaravelLegalDocument = {
  id: number;
  type: string | null;
  title: string;
  status: string | null;
  officialSource: string | null;
  promulgationDate: string | null;
  lastRevisionDate: string | null;
  description: string | null;
  isPremium: boolean;
};

export type LaravelDocumentNode = {
  id: number;
  documentId: number;
  parentNodeId: number | null;
  levelType: string | null;
  title: string | null;
  slug: string | null;
  orderIndex: number;
};

export type LaravelLegalArticle = {
  id: number;
  documentId: number;
  nodeId: number | null;
  number: string | null;
  title: string | null;
  excerpt: string | null;
  content: string | null;
  effectiveDate: string | null;
  tags: string[];
  status: string | null;
  isPremium: boolean;
  isLocked: boolean;
  lockReason: string | null;
};

export type LaravelResource = {
  id: number;
  title: string;
  description: string | null;
  type: string | null;
  accessType: string | null;
  author: string | null;
  content: string | null;
  category: string | null;
  isPremium: boolean;
  isLocked: boolean;
  lockReason: string | null;
};

export type LaravelExpert = {
  id: number;
  firstName: string | null;
  lastName: string | null;
  bio: string | null;
  titleRole?: string | null;
  domain?: {
    id: number;
    name: string;
    slug: string;
  } | null;
  avatar: { url: string | null } | null;
};

export type LaravelMagazine = {
  id: number;
  title: string;
  description: string | null;
  issueNumber: string | null;
  publishedDate: string | null;
  coverImageUrl: string | null;
  pdfFileUrl: string | null;
  isPremium: boolean;
};

export type LaravelWorkspaceContext = {
  type: "personal" | "organization";
  id: string;
  label: string;
  role?: "owner" | "rh_manager" | "authorized_representative";
};

export type LaravelOrganization = {
  id: number;
  legal_name: string;
  identifier: string | null;
  status: string;
  created_by_user_id: number;
  created_at: string;
  updated_at: string;
};

export type LaravelOrganizationMembership = {
  id: number;
  organization_id: number;
  user_id: number;
  role: "owner" | "rh_manager" | "authorized_representative";
  status: "active" | "revoked";
  organization: LaravelOrganization;
};

export type LaravelWorkspaceCase = {
  id: number;
  scope: "personal" | "organization";
  organization_id: number | null;
  owner_user_id: number | null;
  created_by_user_id: number;
  title: string;
  description: string | null;
  status: "draft" | "submitted" | "in_review" | "closed";
  submitted_at: string | null;
  created_at: string;
  updated_at: string;
  participants?: Array<{
    id: number;
    workspace_case_id: number;
    user_id: number;
    access_level: "owner" | "contributor" | "viewer";
    created_at?: string;
  }>;
};

export type LaravelWorkspaceCaseMessage = {
  id: number;
  workspace_case_id: number;
  user_id: number;
  content: string;
  created_at: string;
  updated_at: string;
  user?: {
    id: number;
    first_name: string | null;
    last_name: string | null;
    email: string;
  } | null;
};

export type LaravelWorkspaceDocument = {
  id: number;
  workspace_case_id: number | null;
  owner_user_id: number;
  storage_path: string;
  original_name: string;
  mime_type: string;
  byte_size: number | null;
  classification: "restricted" | "confidential";
  created_at: string;
  updated_at: string;
};

export type LaravelWorkspaceAccessGrant = {
  id: number;
  granted_by_user_id: number;
  recipient_user_id: number;
  resource_type: string;
  resource_id: number;
  permission: "read" | "contribute";
  status: "active" | "revoked";
  expires_at: string | null;
  revoked_at: string | null;
  created_at: string;
  updated_at: string;
};

export type LaravelNotification = {
  id: number;
  user_id: number;
  title: string;
  message: string;
  type: string;
  is_read: boolean;
  created_at: string;
  updated_at: string;
};

export type LaravelBookmark = {
  id: number;
  user_id: number;
  resource_type: "analysis" | "legal_document" | "resource" | "news";
  resource_id: number;
  created_at: string;
  updated_at: string;
};

export type LaravelLexiconEntry = {
  id: number;
  term: string;
  definition: string;
  status: "draft" | "published";
  created_at: string;
  updated_at: string;
};
