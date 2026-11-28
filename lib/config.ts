/**
 * Single place for decisions Jeremy may flip without a redesign.
 *
 * Wordmark face
 * - "cinzel" (current): Cinzel 700.
 * - "archivo-wide" (documented alternate): Archivo, weight 800, width axis 125.
 * Change `wordmarkFont` only. The layout sets data-wordmark on <html>,
 * and CSS points --font-wordmark at the matching family.
 * Nav and favicon always use plain SOVRGN, never the ghost-letter lockup.
 */
export type WordmarkFont = "cinzel" | "archivo-wide";

export const wordmarkFont: WordmarkFont = "cinzel";

/**
 * Drop teaser. True uses the line that names Jeremy.
 * False switches the first sentence to:
 * "It started with a caption: Always look to the cross."
 */
export const nameJeremyInDropTeaser = true;

/** Production origin. Preview deploys keep this as the canonical URL. */
export const siteUrl = "https://sovrgn.store";

/**
 * Future store destination (likely Shopify with print-on-demand).
 * Leave NEXT_PUBLIC_STORE_URL unset until a store exists.
 * This is the only href used for a store link.
 */
export const storeUrl = process.env.NEXT_PUBLIC_STORE_URL?.trim() ?? "";

export const storeLinkLabel = "Store";
