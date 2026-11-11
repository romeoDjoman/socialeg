import { getBackendReadiness } from "@/server/config/readiness";

export function GET() {
  const readiness = getBackendReadiness();

  return Response.json(
    {
      service: "socialeg-web",
      status: readiness.ready ? "ready" : "configuration_required",
      missingConfiguration: readiness.missing,
    },
    {
      status: readiness.ready ? 200 : 503,
      headers: { "Cache-Control": "no-store" },
    },
  );
}
