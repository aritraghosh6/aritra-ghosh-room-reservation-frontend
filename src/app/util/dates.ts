export function formatInstant(iso: string): string {
  try {
    return new Date(iso).toLocaleString(undefined, {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
  } catch {
    return iso;
  }
}

/** Convert datetime-local value to ISO string for the API */
export function localDateTimeToIso(localValue: string): string {
  return new Date(localValue).toISOString();
}
