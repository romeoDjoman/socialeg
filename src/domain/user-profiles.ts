export const mobileRegistrationProfileOptions = [
  { value: "Particular", label: "Particulier / Salarié" },
  { value: "Enterprise", label: "Entreprise / Employeur" },
  { value: "Lawyer", label: "Avocat / Juriste" },
  { value: "Student", label: "Étudiant / Chercheur" },
] as const;

export type MobileRegistrationProfileType =
  (typeof mobileRegistrationProfileOptions)[number]["value"];

const profileLabels = new Map(mobileRegistrationProfileOptions.map((profile) => [profile.value, profile.label]));

const legacyProfileTypeMap: Record<string, MobileRegistrationProfileType> = {
  employeur_rh: "Enterprise",
  salarie_assure: "Particular",
};

export function isMobileRegistrationProfileType(value: string): value is MobileRegistrationProfileType {
  return mobileRegistrationProfileOptions.some((profile) => profile.value === value);
}

export function getNormalizedProfileType(value: string | null | undefined) {
  if (!value) {
    return null;
  }

  return isMobileRegistrationProfileType(value) ? value : legacyProfileTypeMap[value] ?? null;
}

export function getProfileTypeLabel(value: string | null | undefined) {
  const normalized = getNormalizedProfileType(value);

  return normalized ? profileLabels.get(normalized) ?? normalized : value?.trim() || "Non renseigné";
}

export function getPersonalWorkspaceAudience(value: string | null | undefined) {
  return getNormalizedProfileType(value) === "Enterprise" ? "employeur" : "salarie";
}
