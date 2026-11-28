import { confirmationSubject, confirmationText } from "@/lib/copy";

const RESEND_API = "https://api.resend.com";

type Outcome = "added" | "exists" | "failed";

function headers(apiKey: string): HeadersInit {
  return {
    Authorization: `Bearer ${apiKey}`,
    "Content-Type": "application/json",
  };
}

async function readJson(response: Response): Promise<unknown> {
  return response.json().catch(() => null);
}

function isDuplicate(status: number, payload: unknown): boolean {
  if (status === 409) return true;
  if (status !== 400 && status !== 422) return false;
  if (!payload || typeof payload !== "object") return false;
  const record = payload as Record<string, unknown>;
  const name = typeof record.name === "string" ? record.name.toLowerCase() : "";
  const message =
    typeof record.message === "string" ? record.message.toLowerCase() : "";
  return (
    name.includes("already") ||
    name.includes("duplicate") ||
    message.includes("already") ||
    message.includes("duplicate")
  );
}

async function addToSegment(
  email: string,
  audienceId: string,
  apiKey: string,
): Promise<Outcome> {
  const response = await fetch(
    `${RESEND_API}/contacts/${encodeURIComponent(email)}/segments/${encodeURIComponent(audienceId)}`,
    {
      method: "POST",
      headers: headers(apiKey),
      cache: "no-store",
      signal: AbortSignal.timeout(12000),
    },
  );

  if (response.ok) return "added";
  const body = await readJson(response);
  if (isDuplicate(response.status, body)) return "exists";
  console.error(
    `[waitlist] Adding the contact to the segment failed (${response.status}).`,
  );
  return "failed";
}

async function addToLegacyAudience(
  email: string,
  audienceId: string,
  apiKey: string,
): Promise<Outcome> {
  const response = await fetch(
    `${RESEND_API}/audiences/${encodeURIComponent(audienceId)}/contacts`,
    {
      method: "POST",
      headers: headers(apiKey),
      cache: "no-store",
      signal: AbortSignal.timeout(12000),
      body: JSON.stringify({ email, unsubscribed: false }),
    },
  );

  if (response.ok) return "added";
  const body = await readJson(response);
  if (isDuplicate(response.status, body)) return "exists";
  console.error(
    `[waitlist] Legacy audience add failed (${response.status}). Check RESEND_AUDIENCE_ID.`,
  );
  return "failed";
}

/**
 * Resend renamed Audiences to Segments in November 2025.
 * RESEND_AUDIENCE_ID is tried as a segment id first, then as a legacy audience id.
 */
export async function saveToAudience(
  email: string,
  audienceId: string,
  apiKey: string,
): Promise<Outcome> {
  const response = await fetch(`${RESEND_API}/contacts`, {
    method: "POST",
    headers: headers(apiKey),
    cache: "no-store",
    signal: AbortSignal.timeout(12000),
    body: JSON.stringify({
      email,
      unsubscribed: false,
      segments: [{ id: audienceId }],
    }),
  });

  if (response.status === 401 || response.status === 403) {
    console.error(
      `[waitlist] Resend rejected the API key (${response.status}). Check RESEND_API_KEY.`,
    );
    return "failed";
  }

  if (response.ok) {
    await addToSegment(email, audienceId, apiKey);
    return "added";
  }

  const body = await readJson(response);

  if (isDuplicate(response.status, body)) {
    const segment = await addToSegment(email, audienceId, apiKey);
    if (segment !== "failed") return "exists";
    const legacy = await addToLegacyAudience(email, audienceId, apiKey);
    return legacy === "failed" ? "failed" : "exists";
  }

  console.error(
    `[waitlist] Contacts API returned ${response.status}. Trying the legacy Audiences endpoint.`,
  );
  return addToLegacyAudience(email, audienceId, apiKey);
}

export async function sendConfirmation(
  email: string,
  fromEmail: string,
  apiKey: string,
): Promise<void> {
  const response = await fetch(`${RESEND_API}/emails`, {
    method: "POST",
    headers: headers(apiKey),
    cache: "no-store",
    signal: AbortSignal.timeout(12000),
    body: JSON.stringify({
      from: fromEmail,
      to: [email],
      subject: confirmationSubject,
      text: confirmationText,
      html: confirmationText
        .split("\n\n")
        .map((line) => `<p>${line}</p>`)
        .join(""),
    }),
  });

  if (!response.ok) {
    console.error(
      `[waitlist] The contact was saved, but the confirmation email failed (${response.status}). Check that RESEND_FROM_EMAIL is a verified sender on sovrgn.store.`,
    );
  }
}
