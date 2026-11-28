import { nameJeremyInDropTeaser } from "@/lib/config";

export const heroHeadline = "God is. We are not.";

export const heroSubhead =
  'SOVRGN (pronounced "Sovereign") is streetwear for Christians learning to rest in the One who holds it all together.';

export const emailPlaceholder = "Your email";

export const submitLabel = "Get launch alerts";

/** Header label from the design brief. No launch date is set. */
export const headerDropLabel = "DROP 001 · DATE TBA";

export const dropKicker = "DROP 001";

export const dropTitle = "Drop 01: Always Look to the Cross";

const dropNamed =
  "Jeremy ends every Instagram post the same way: Always look to the cross. Whatever the question is, the answer keeps landing there. Coming soon.";

const dropUnnamed =
  "It started with a caption: Always look to the cross. Whatever the question is, the answer keeps landing there. Coming soon.";

export const dropBody = nameJeremyInDropTeaser ? dropNamed : dropUnnamed;

export const belief = [
  "God is sovereign. We aren't.",
  "Pride doesn't get fixed by trying harder. It gets brought down at the cross.",
  "No performing. No pretending to have it together.",
  "Just a reminder you can wear.",
] as const;

export const successMessage =
  "You're in. We'll email you when the first drop is ready. Until then, look to the cross.";

export const footerTagline = "Always look to the cross.";

export const pageTitle =
  "SOVRGN (say it Sovereign) | Always Look to the Cross";

export const pageDescription =
  'SOVRGN (pronounced "Sovereign") is streetwear for Christians learning to rest in the One who holds it all together. Get launch alerts for the first drop.';

export const confirmationSubject =
  "You're on the list (it's pronounced Sovereign)";

export const confirmationLines = [
  "Thanks for signing up for SOVRGN launch alerts.",
  "We'll email you when Always Look to the Cross drops. No date yet, and we won't fake one.",
  "Until then: God is sovereign. We aren't. That's good news.",
] as const;

export const confirmationText = confirmationLines.join("\n\n");

/** Slots the final copy file does not fill. Shown on the page as notes. */
export const placeholders = {
  formNote: "Placeholder: line under the email field",
  instagram: "Placeholder: Instagram handle",
  contact: "Placeholder: contact email",
  privacy: "Placeholder: privacy line",
  photos: [
    "Placeholder: tee front",
    "Placeholder: tee back",
    "Placeholder: cap",
    "Placeholder: print detail",
  ],
} as const;

/** Functional UI strings for the form. Not brand copy. */
export const formErrors = {
  invalid: "Enter a valid email.",
  unavailable: "We couldn't add you just yet. Try again in a moment.",
  rate: "Too many attempts. Wait a moment and try again.",
} as const;

export type FormError = (typeof formErrors)[keyof typeof formErrors];

const knownErrors = new Set<string>(Object.values(formErrors));

export function knownFormError(value: unknown): FormError {
  if (typeof value === "string" && knownErrors.has(value)) {
    return value as FormError;
  }
  return formErrors.unavailable;
}
