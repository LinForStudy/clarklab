export function publicApiBaseUrl(): string {
  return process.env.NEXT_PUBLIC_CLARKLAB_API_BASE_URL || "/api";
}

export function normalizeDate(value: unknown): string {
  if (typeof value !== "string") return "";
  return value.slice(0, 10);
}