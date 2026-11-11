const knownPublicationStatuses: Record<string, string> = {
  published: "Publié",
};

export function formatContentDate(value: string | null | undefined) {
  if (!value) {
    return null;
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("fr-FR", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(date);
}

export function formatPublicationStatus(value: string | null | undefined) {
  if (!value) {
    return null;
  }

  return knownPublicationStatuses[value.toLocaleLowerCase("fr")] ?? value;
}
