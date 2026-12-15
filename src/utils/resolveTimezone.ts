const resolved = new Map<string, string>();

// Cache invalid names too, so each typo produces only one warning.
export function resolveTimezone(zone: string | undefined): string {
  if (!zone) return "UTC";

  const cached = resolved.get(zone);
  if (cached) return cached;

  try {
    new Intl.DateTimeFormat("en-US", { timeZone: zone });
    resolved.set(zone, zone);
    return zone;
  } catch (error) {
    if (!(error instanceof RangeError)) throw error;
    // eslint-disable-next-line no-console
    console.warn(`Unknown timezone "${zone}". Falling back to UTC.`);
    resolved.set(zone, "UTC");
    return "UTC";
  }
}
