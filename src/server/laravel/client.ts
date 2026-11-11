import type {
  LaravelAnalysis,
  LaravelCollection,
  LaravelDocumentNode,
  LaravelDomain,
  LaravelExpert,
  LaravelLegalArticle,
  LaravelLegalDocument,
  LaravelMagazine,
  LaravelNews,
  LaravelResource,
  LaravelAuthResponse,
  LaravelUser,
  LaravelBookmark,
  LaravelLexiconEntry,
  LaravelNotification,
  LaravelOrganization,
  LaravelOrganizationMembership,
  LaravelWorkspaceCase,
  LaravelWorkspaceCaseMessage,
  LaravelWorkspaceContext,
  LaravelWorkspaceDocument,
  LaravelWorkspaceAccessGrant,
} from "./types";

type LaravelRequestOptions = {
  accessToken?: string;
  search?: Record<string, string | undefined>;
};

type LaravelItem<T> = { data: T };

export class LaravelApiConfigurationError extends Error {}

export class LaravelApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
  }
}

export type LaravelLoadState<T> = {
  items: T[];
  state: "ready" | "configuration_required" | "unavailable";
};

export function isLaravelApiConfigured() {
  return Boolean(process.env.LARAVEL_API_BASE_URL?.trim());
}

function getApiBaseUrl() {
  const value = process.env.LARAVEL_API_BASE_URL?.trim();

  if (!value) {
    throw new LaravelApiConfigurationError(
      "LARAVEL_API_BASE_URL is not configured for this environment.",
    );
  }

  return value.endsWith("/") ? value : `${value}/`;
}

async function getJson<T>(path: string, accessToken?: string): Promise<T> {
  const response = await fetch(new URL(path, getApiBaseUrl()), {
    cache: "no-store",
    headers: {
      Accept: "application/json",
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
    },
  });

  if (!response.ok) {
    throw new LaravelApiError(
      `Laravel API request failed for ${path}.`,
      response.status,
    );
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}

async function sendJson<T>(
  path: string,
  method: "POST" | "PUT" | "PATCH" | "DELETE",
  body: Record<string, unknown> | undefined,
  accessToken?: string,
) {
  const response = await fetch(new URL(path, getApiBaseUrl()), {
    method,
    cache: "no-store",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });

  if (!response.ok) {
    throw new LaravelApiError(
      `Laravel API request failed for ${path}.`,
      response.status,
    );
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}

async function postJson<T>(path: string, body: Record<string, unknown>, accessToken?: string) {
  return sendJson<T>(path, "POST", body, accessToken);
}

async function sendFormData<T>(path: string, formData: FormData, accessToken: string) {
  const response = await fetch(new URL(path, getApiBaseUrl()), {
    method: "POST",
    cache: "no-store",
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${accessToken}`,
    },
    body: formData,
  });

  if (!response.ok) {
    throw new LaravelApiError(
      `Laravel API request failed for ${path}.`,
      response.status,
    );
  }

  return (await response.json()) as T;
}

async function getResponse(path: string, accessToken: string) {
  const response = await fetch(new URL(path, getApiBaseUrl()), {
    cache: "no-store",
    headers: {
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
    },
  });

  if (!response.ok) {
    throw new LaravelApiError(
      `Laravel API request failed for ${path}.`,
      response.status,
    );
  }

  return response;
}

async function getItem<T>(path: string, accessToken?: string): Promise<T> {
  const payload = await getJson<T | LaravelItem<T>>(path, accessToken);

  if (typeof payload === "object" && payload !== null && "data" in payload) {
    return (payload as LaravelItem<T>).data;
  }

  return payload as T;
}

function getArray<T>(payload: LaravelCollection<T> | T[]): T[] {
  return Array.isArray(payload) ? payload : payload.data;
}

async function getCollection<T>(
  path: string,
  options: LaravelRequestOptions = {},
): Promise<T[]> {
  const url = new URL(path, getApiBaseUrl());

  for (const [key, value] of Object.entries(options.search ?? {})) {
    if (value) {
      url.searchParams.set(key, value);
    }
  }

  const response = await fetch(url, {
    cache: "no-store",
    headers: {
      Accept: "application/json",
      ...(options.accessToken
        ? { Authorization: `Bearer ${options.accessToken}` }
        : {}),
    },
  });

  if (!response.ok) {
    throw new LaravelApiError(
      `Laravel API request failed for ${path}.`,
      response.status,
    );
  }

  const payload = (await response.json()) as LaravelCollection<T> | T[];
  return getArray(payload);
}

export const laravelApi = {
  listDomains: () => getCollection<LaravelDomain>("domains"),
  listNews: (search?: string) =>
    getCollection<LaravelNews>("news", { search: { query: search } }),
  getNews: (newsId: number) => getItem<LaravelNews>(`news/${newsId}`),
  listAnalyses: (search?: string, accessToken?: string) =>
    getCollection<LaravelAnalysis>("analyses", {
      accessToken,
      search: { query: search },
    }),
  getAnalysis: (analysisId: number, accessToken?: string) =>
    getItem<LaravelAnalysis>(`analyses/${analysisId}`, accessToken),
  listLegalDocuments: (search?: string) =>
    getCollection<LaravelLegalDocument>("legal-documents", {
      search: { query: search },
    }),
  getLegalDocument: (documentId: number) =>
    getItem<LaravelLegalDocument>(`legal-documents/${documentId}`),
  listDocumentNodes: (documentId: number) =>
    getCollection<LaravelDocumentNode>("document-nodes", {
      search: { documentId: String(documentId) },
    }),
  listLegalArticles: (documentId: number, accessToken?: string) =>
    getCollection<LaravelLegalArticle>("legal-articles", {
      accessToken,
      search: { documentId: String(documentId), size: "5000" },
    }),
  listResources: (search?: string, accessToken?: string) =>
    getCollection<LaravelResource>("resources", {
      accessToken,
      search: { query: search },
    }),
  getResource: (resourceId: number, accessToken?: string) =>
    getItem<LaravelResource>(`resources/${resourceId}`, accessToken),
  listExperts: () => getCollection<LaravelExpert>("experts"),
  getExpert: (expertId: number) => getItem<LaravelExpert>(`experts/${expertId}`),
  listMagazines: (accessToken?: string) =>
    getCollection<LaravelMagazine>("magazines", { accessToken }),
  login: (email: string, password: string) =>
    postJson<LaravelAuthResponse>("auth/local", {
      identifier: email,
      password,
    }),
  register: (input: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    password: string;
    profileType: string;
  }) => postJson<LaravelAuthResponse>("auth/local/register", input),
  requestPasswordReset: (email: string) =>
    postJson<{ message: string }>("auth/forgot-password", { email }),
  resetPassword: (input: {
    email: string;
    token: string;
    password: string;
    passwordConfirmation: string;
  }) =>
    postJson<{ message: string }>("auth/reset-password", {
      email: input.email,
      token: input.token,
      password: input.password,
      password_confirmation: input.passwordConfirmation,
    }),
  getCurrentUser: (accessToken: string) =>
    getJson<LaravelUser>("users/me", accessToken),
  updateCurrentUser: (
    input: Pick<LaravelUser, "firstName" | "lastName" | "phone"> & Partial<Pick<LaravelUser, "profileType">>,
    accessToken: string,
  ) => sendJson<LaravelUser>("users/me", "PUT", input, accessToken),
  uploadCurrentUserAvatar: async (formData: FormData, accessToken: string) => {
    const payload = await sendFormData<{ user: LaravelUser }>("upload", formData, accessToken);
    return payload.user;
  },
  changePassword: (
    input: { currentPassword: string; password: string },
    accessToken: string,
  ) => postJson<{ message: string }>("auth/change-password", input, accessToken),
  logout: (accessToken: string) => postJson<{ success: boolean }>("logout", {}, accessToken),
  listContexts: async (accessToken: string) => {
    const payload = await getJson<LaravelCollection<LaravelWorkspaceContext>>("contexts", accessToken);
    return payload.data;
  },
  listOrganizations: (accessToken: string) =>
    getCollection<LaravelOrganizationMembership>("organizations", { accessToken }),
  createOrganization: (
    input: { legalName: string; identifier?: string },
    accessToken: string,
  ) => postJson<LaravelOrganization>("organizations", input, accessToken),
  listOrganizationMembers: (organizationId: number, accessToken: string) =>
    getCollection<LaravelOrganizationMembership>(`organizations/${organizationId}/members`, { accessToken }),
  addOrganizationMember: (
    organizationId: number,
    input: {
      userId: number;
      role: "owner" | "rh_manager" | "authorized_representative";
    },
    accessToken: string,
  ) =>
    postJson<LaravelOrganizationMembership>(
      `organizations/${organizationId}/members`,
      input,
      accessToken,
    ),
  listWorkspaceCases: (accessToken: string) =>
    getCollection<LaravelWorkspaceCase>("workspace-cases", { accessToken }),
  createWorkspaceCase: (
    input: {
      scope: "personal" | "organization";
      organizationId?: number;
      title: string;
      description?: string;
    },
    accessToken: string,
  ) => postJson<LaravelWorkspaceCase>("workspace-cases", input, accessToken),
  getWorkspaceCase: (caseId: number, accessToken: string) =>
    getItem<LaravelWorkspaceCase>(`workspace-cases/${caseId}`, accessToken),
  updateWorkspaceCase: (
    caseId: number,
    input: {
      title?: string;
      description?: string;
      status?: "draft" | "submitted" | "in_review" | "closed";
    },
    accessToken: string,
  ) => sendJson<LaravelWorkspaceCase>(`workspace-cases/${caseId}`, "PATCH", input, accessToken),
  listCaseMessages: (caseId: number, accessToken: string) =>
    getCollection<LaravelWorkspaceCaseMessage>(`workspace-cases/${caseId}/messages`, { accessToken }),
  createCaseMessage: (
    caseId: number,
    input: { content: string },
    accessToken: string,
  ) =>
    postJson<LaravelWorkspaceCaseMessage>(
      `workspace-cases/${caseId}/messages`,
      input,
      accessToken,
    ),
  listWorkspaceDocuments: (accessToken: string) =>
    getCollection<LaravelWorkspaceDocument>("workspace-documents", { accessToken }),
  uploadWorkspaceDocument: (formData: FormData, accessToken: string) =>
    sendFormData<LaravelWorkspaceDocument>("workspace-documents/upload", formData, accessToken),
  downloadWorkspaceDocument: (documentId: number, accessToken: string) =>
    getResponse(`workspace-documents/${documentId}/download`, accessToken),
  createDocumentGrant: (
    documentId: number,
    input: {
      recipientUserId: number;
      permission: "read" | "contribute";
      expiresAt?: string;
    },
    accessToken: string,
  ) =>
    postJson<LaravelWorkspaceAccessGrant>(
      `workspace-documents/${documentId}/grants`,
      input,
      accessToken,
    ),
  revokeDocumentGrant: (
    documentId: number,
    grantId: number,
    accessToken: string,
  ) =>
    sendJson<LaravelWorkspaceAccessGrant>(
      `workspace-documents/${documentId}/grants/${grantId}`,
      "PATCH",
      {},
      accessToken,
    ),
  listNotifications: (accessToken: string) =>
    getCollection<LaravelNotification>("notifications", { accessToken }),
  markNotificationRead: (notificationId: number, accessToken: string) =>
    sendJson<LaravelNotification>(`notifications/${notificationId}/read`, "PATCH", {}, accessToken),
  listBookmarks: (accessToken: string) =>
    getCollection<LaravelBookmark>("bookmarks", { accessToken }),
  createBookmark: (
    input: Pick<LaravelBookmark, "resource_type" | "resource_id">,
    accessToken: string,
  ) => postJson<LaravelBookmark>("bookmarks", input, accessToken),
  deleteBookmark: (bookmarkId: number, accessToken: string) =>
    sendJson<void>(`bookmarks/${bookmarkId}`, "DELETE", undefined, accessToken),
  listLexicon: (search?: string) =>
    getCollection<LaravelLexiconEntry>("lexicon", { search: { query: search } }),
};

export async function loadLaravelCollection<T>(
  loader: () => Promise<T[]>,
): Promise<LaravelLoadState<T>> {
  try {
    return { items: await loader(), state: "ready" };
  } catch (error) {
    if (error instanceof LaravelApiConfigurationError) {
      return { items: [], state: "configuration_required" };
    }

    return { items: [], state: "unavailable" };
  }
}
