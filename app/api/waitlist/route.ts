import { formErrors } from "@/lib/copy";
import { isHoneypotTripped, isValidEmail, normalizeEmail, sanitizeSource } from "@/lib/email";
import { allowRequest, clientKey } from "@/lib/rate-limit";
import { saveToAudience, sendConfirmation } from "@/lib/resend";

function json(body: { ok: true } | { ok: false; error: string }, status: number) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

function missingEnv(): string[] {
  return ["RESEND_API_KEY", "RESEND_AUDIENCE_ID", "RESEND_FROM_EMAIL"].filter(
    (key) => !process.env[key]?.trim(),
  );
}

function sameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  const host = request.headers.get("host");
  if (!host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) {
    console.error("[waitlist] Rejected a cross-origin signup.");
    return json({ ok: false, error: formErrors.unavailable }, 403);
  }

  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return json({ ok: false, error: formErrors.invalid }, 415);
  }

  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (contentLength > 4000) {
    return json({ ok: false, error: formErrors.invalid }, 400);
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return json({ ok: false, error: formErrors.invalid }, 400);
  }

  if (!payload || typeof payload !== "object") {
    return json({ ok: false, error: formErrors.invalid }, 400);
  }

  const record = payload as Record<string, unknown>;

  if (isHoneypotTripped(record.sovrgn_hp)) {
    console.info("[waitlist] Ignored a honeypot submission.");
    return json({ ok: true }, 200);
  }

  if (!allowRequest(clientKey(request))) {
    console.info("[waitlist] Rate limit reached.");
    return json({ ok: false, error: formErrors.rate }, 429);
  }

  if (typeof record.email !== "string" || !isValidEmail(record.email)) {
    return json({ ok: false, error: formErrors.invalid }, 400);
  }

  const missing = missingEnv();
  if (missing.length > 0) {
    console.error(
      `[waitlist] Missing Resend environment variables: ${missing.join(", ")}. Set them in the Vercel project and redeploy.`,
    );
    return json({ ok: false, error: formErrors.unavailable }, 503);
  }

  const email = normalizeEmail(record.email);
  const source = sanitizeSource(record.source);
  const apiKey = process.env.RESEND_API_KEY?.trim() ?? "";
  const audienceId = process.env.RESEND_AUDIENCE_ID?.trim() ?? "";
  const fromEmail = process.env.RESEND_FROM_EMAIL?.trim() ?? "";

  try {
    const saved = await saveToAudience(email, audienceId, apiKey);
    if (saved === "failed") {
      return json({ ok: false, error: formErrors.unavailable }, 503);
    }

    await sendConfirmation(email, fromEmail, apiKey);
    console.info(
      `[waitlist] Saved a launch alert signup${saved === "exists" ? " (already on the list)" : ""}. source=${source}`,
    );
    return json({ ok: true }, 200);
  } catch (error) {
    const name = error instanceof Error ? error.name : "Error";
    console.error(`[waitlist] Resend request failed (${name}).`);
    return json({ ok: false, error: formErrors.unavailable }, 503);
  }
}
