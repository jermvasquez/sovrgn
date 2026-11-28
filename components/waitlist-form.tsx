"use client";

import { useRef, useState, type FormEvent } from "react";
import {
  emailPlaceholder,
  formErrors,
  knownFormError,
  placeholders,
  submitLabel,
  successMessage,
} from "@/lib/copy";
import { isValidEmail } from "@/lib/email";

type Status = "idle" | "submitting" | "success" | "error";

export function WaitlistForm({ instance }: { instance: "hero" | "close" }) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const sending = useRef(false);
  const done = useRef(false);
  const inputId = `${instance}-email`;
  const noteId = `${instance}-note`;
  const errorId = `${instance}-error`;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (done.current || sending.current) return;

    const data = new FormData(event.currentTarget);
    const emailValue = data.get("email");
    const companyValue = data.get("sovrgn_hp");
    const email = typeof emailValue === "string" ? emailValue : "";
    const company = typeof companyValue === "string" ? companyValue : "";

    if (!isValidEmail(email)) {
      setStatus("error");
      setError(formErrors.invalid);
      return;
    }

    sending.current = true;
    setStatus("submitting");
    setError("");

    const params = new URLSearchParams(window.location.search);
    const source = params.get("utm_source") ?? "direct";

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, sovrgn_hp: company, source }),
      });
      const body: unknown = await response.json().catch(() => null);
      const ok =
        response.ok &&
        !!body &&
        typeof body === "object" &&
        "ok" in body &&
        body.ok === true;

      if (ok) {
        done.current = true;
        setStatus("success");
        return;
      }

      const serverError =
        body && typeof body === "object" && "error" in body ? body.error : null;
      setStatus("error");
      setError(knownFormError(serverError));
    } catch {
      setStatus("error");
      setError(formErrors.unavailable);
    } finally {
      sending.current = false;
    }
  }

  if (status === "success") {
    return (
      <p className="success" role="status">
        {successMessage}
      </p>
    );
  }

  return (
    <form className="signup" onSubmit={onSubmit} noValidate aria-busy={status === "submitting"}>
      <div className="hp" aria-hidden="true">
        <label htmlFor={`${instance}-hp`}>Leave this empty</label>
        <input
          id={`${instance}-hp`}
          name="sovrgn_hp"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          defaultValue=""
        />
      </div>
      <label className="sr-only" htmlFor={inputId}>
        Email address
      </label>
      <div className="signup-row">
        <input
          id={inputId}
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder={emailPlaceholder}
          required
          maxLength={320}
          spellCheck={false}
          aria-invalid={status === "error"}
          aria-describedby={`${noteId} ${errorId}`}
          disabled={status === "submitting"}
        />
        <button type="submit" disabled={status === "submitting"}>
          {submitLabel}
        </button>
      </div>
      <p id={noteId} className="form-note">
        {placeholders.formNote}
      </p>
      <p id={errorId} className="form-error" role={status === "error" ? "alert" : undefined}>
        {status === "error" ? error : null}
      </p>
    </form>
  );
}
