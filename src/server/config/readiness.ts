type ServerEnvironment = Record<string, string | undefined>;

const requiredEnvironmentNames = ["LARAVEL_API_BASE_URL"] as const;

export type BackendReadiness = {
  ready: boolean;
  missing: readonly string[];
};

export function getBackendReadiness(
  environment: ServerEnvironment = process.env,
): BackendReadiness {
  const missing = requiredEnvironmentNames.filter((name) => !environment[name]);

  return {
    ready: missing.length === 0,
    missing,
  };
}
