const EMAIL_PATTERN =
  /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/i;

export function normalizeEmail(value: string): string {
  return value.trim().toLowerCase();
}

export function isValidEmail(value: string): boolean {
  const email = normalizeEmail(value);
  if (email.length < 3 || email.length > 320) return false;
  if (email.includes("..")) return false;
  return EMAIL_PATTERN.test(email);
}

export function isHoneypotTripped(value: unknown): boolean {
  if (typeof value !== "string") return value != null;
  return value.trim().length > 0;
}

/** Optional signup source. Logged only. Not sent to Resend. */
export function sanitizeSource(value: unknown): string {
  if (typeof value !== "string") return "direct";
  const clean = value.trim().slice(0, 64);
  if (!/^[\w.-]{1,64}$/.test(clean)) return "direct";
  return clean;
}
