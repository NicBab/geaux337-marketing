# Geaux337 Marketing

Standalone Next.js 16 App Router, strict TypeScript/TSX and Tailwind 4
website, migrated from the owner-supplied Lovable design. The desktop website
uses the same Clerk instance and Express/PostgreSQL backend as the mobile client.

## Local development

Use Node.js 22 or 24. Copy .env.example to .env.local if it does not already
exist. Use the existing Geaux337 Clerk development keys, never a new instance.
Use the same API URL, admin/organizer URLs and browser Geoapify key as the
consumer app. Ensure http://localhost:3000 is present in the server's
CLERK_AUTHORIZED_PARTIES. Do not expose the Resend API key in this repository.

```sh
npm ci
npm run dev
```

Visit http://localhost:3000. The existing API must be running on port 5001.
Clerk dashboard settings control SMS verification, names, and enabled social
connections. Registration and login route to the website Profile, with the
same server-authorized admin, organizer, and staff access. For production use
the same Clerk production instance and configure the real HTTPS origins and
Clerk domain/session settings for the web and app subdomains.

## Live data and feature scope

- Homepage weekend listings and Events use /api/v1/events, all pages fetched
  without a production sample fallback. Results respect Central time, lifecycle
  archive dates, server-approved featured placement and existing categories.
- Event details use stable server IDs and show real R2 images, details,
  venue directions, organizer website and external ticket links.
- Saved events are persisted by the authenticated API, use the same account
  as the mobile client, and disappear when archived. Map uses Geoapify.
- Contact sends validated messages directly to the server; Resend receives
  only from the server. No mailto draft or client-side provider key.
- Native ticket purchases/check-in and online merch store are not live.
  The merch collection is an explicitly labeled preview.
- No Lovable/TanStack/Vite runtime or database remains. The four existing
  application repositories remain independent.

## Missing photographs in supplied Lovable export

The export contains .asset.json pointers, not the actual image bytes. The
supplied fleur-de-lis favicon is included. Until the original photos are
provided, the existing design's image regions use a neutral brand gradient.
To restore exact source imagery, copy the original files below to public/marketing/
and restart development (rebuild for production):
hero.jpg, music.jpg, food.jpg, festival.jpg, nightlife.jpg, family.jpg,
outdoor.jpg, merch.jpg, market.jpg.
The full-size logo can be supplied as acadiana-transparent-logo.png. The current
header uses the supplied 64px favicon. Real event images remain unaffected.

## Verification

```sh
npm run lint
npm run typecheck
npm run build
npm run start
```

The server contact patch must also be applied. For initial contact testing,
submit General question and confirm Resend delivery plus inbox receipt at
contact@geaux337.com. Reply should address the visitor, not the sending domain.
