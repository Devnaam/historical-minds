import type { LicenceStatus } from "@historical-minds/types";

// ─── Date Helpers ─────────────────────────────────────────────────────────────
export function getLicenceStatus(licenceEnd: string): LicenceStatus {
  const now = new Date();
  const end = new Date(licenceEnd);
  const daysUntilExpiry = Math.ceil(
    (end.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)
  );

  if (daysUntilExpiry < 0) return "expired";
  if (daysUntilExpiry <= 30) return "expiring_soon";
  return "active";
}

export function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}m ${s}s`;
}

export function formatDate(isoString: string): string {
  return new Date(isoString).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

// ─── Text Helpers ─────────────────────────────────────────────────────────────

/** Split AI streamed text into complete sentences for TTS chunking */
export function splitIntoSentences(text: string): string[] {
  return text
    .split(/(?<=[.?!])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
}

/** Truncate text with ellipsis */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength - 3) + "...";
}

// ─── API Helpers ──────────────────────────────────────────────────────────────
export function isApiError(response: unknown): response is { success: false; error: string } {
  return (
    typeof response === "object" &&
    response !== null &&
    "success" in response &&
    (response as { success: boolean }).success === false
  );
}