# SOVRGN

Pre-launch page for [sovrgn.store](https://sovrgn.store). Nothing is for sale. The page teases Drop 001, Always Look to the Cross, and collects email addresses for launch alerts.

## Develop

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env.local` when you want to test the waitlist against Resend. The page still builds and runs if those variables are empty. The form then shows a friendly error, and the server logs which variables are missing.

## Waitlist

The form posts to `POST /api/waitlist`. The route checks the email, ignores a filled honeypot field, and adds the address to a Resend contact list. It then sends the confirmation email. `RESEND_API_KEY` is read only on the server.

Resend renamed Audiences to Segments in November 2025. Create a Segment (the SOVRGN contact list) and put its id in `RESEND_AUDIENCE_ID`. The route sends that id to the current Contacts API. If Resend still treats the id as a legacy Audience, the route falls back to the Audiences endpoint.

### Create the list

1. In Resend, open Segments. Older dashboards still say Audiences.
2. Create a segment named SOVRGN.
3. Copy its id into `RESEND_AUDIENCE_ID`.

### Verify sovrgn.store

1. In Resend, add the domain `sovrgn.store`.
2. Resend shows the DNS records it needs, usually DKIM and SPF.
3. DNS for sovrgn.store is at Wideworks, Jeremy's registrar. Add the Resend records there. Leave the records that already point the website at Vercel alone.
4. Wait until Resend marks the domain verified.
5. Set `RESEND_FROM_EMAIL` to a sender on that domain, for example `SOVRGN <alerts@sovrgn.store>`.

### Vercel environment variables

In the Vercel project named sovrgn, set these for Production and Preview. Do not commit real values.

| Name | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Server-side Resend API key |
| `RESEND_AUDIENCE_ID` | Segment id, or a legacy audience id |
| `RESEND_FROM_EMAIL` | Verified from address for the confirmation email |
| `NEXT_PUBLIC_STORE_URL` | Future store URL. Leave unset for now |

If any of the three Resend variables is missing, the route logs a clear message and the form shows: "We couldn't add you just yet. Try again in a moment."

A repeat signup is treated as success. The confirmation email is sent again. If the contact is saved but the email fails (for example the domain is not verified yet), the signup still succeeds and the server log says the confirmation failed.

## Wordmark font

The hero wordmark is Cinzel 700. Bright letters read SOV R GN. The E, E, and I are faint, so a closer look spells SOVEREIGN. Nav and favicon use plain SOVRGN.

To swap the face, change `wordmarkFont` in `lib/config.ts`.

- `cinzel` (current): Cinzel 700
- `archivo-wide` (documented alternate): Archivo at weight 800 and width 125

That one value sets `data-wordmark` on `<html>`. CSS points `--font-wordmark` at the matching family.

## Store link

`NEXT_PUBLIC_STORE_URL` in `lib/config.ts` is the only store destination. While it is unset, the page does not render a store link. When it is set, the footer links there with the label Store. The waitlist stays the launch action until a store exists.

## Drop teaser

`nameJeremyInDropTeaser` in `lib/config.ts` is `true`, so the teaser names Jeremy. Set it to `false` and the first sentence becomes: "It started with a caption: Always look to the cross."

## Deploy

The app is Next.js App Router with the default `create-next-app` config (`cacheComponents` and `partialPrefetching`). Vercel builds it with the default Next.js settings. Production branch is `main`.
