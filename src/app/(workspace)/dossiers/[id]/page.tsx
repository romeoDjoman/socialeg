import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { WorkspaceCaseDetail } from "@/components/workspace/WorkspaceCaseDetail";
import { sessionCookieName } from "@/server/auth/web-session";
import { isLaravelApiConfigured, laravelApi, LaravelApiError } from "@/server/laravel/client";

export default async function CaseDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  if (!isLaravelApiConfigured()) {
    redirect("/dossiers");
  }

  const accessToken = (await cookies()).get(sessionCookieName)?.value;

  if (!accessToken) {
    redirect("/connexion");
  }

  const { id } = await params;
  const caseId = Number(id);

  if (!Number.isInteger(caseId) || caseId <= 0) {
    notFound();
  }

  let workspaceCase;
  let caseDocuments;
  let caseMessages: Awaited<ReturnType<typeof laravelApi.listCaseMessages>> = [];

  try {
    const [fetchedCase, allDocuments, fetchedMessages] = await Promise.all([
      laravelApi.getWorkspaceCase(caseId, accessToken),
      laravelApi.listWorkspaceDocuments(accessToken),
      laravelApi.listCaseMessages(caseId, accessToken).catch(() => []),
    ]);

    workspaceCase = fetchedCase;
    caseDocuments = allDocuments.filter(
      (doc) => doc.workspace_case_id === caseId,
    );
    caseMessages = fetchedMessages;
  } catch (error) {
    if (error instanceof LaravelApiError && (error.status === 404 || error.status === 403)) {
      notFound();
    }
    throw error;
  }

  return (
    <WorkspaceCaseDetail
      workspaceCase={workspaceCase}
      documents={caseDocuments}
      messages={caseMessages}
    />
  );
}
