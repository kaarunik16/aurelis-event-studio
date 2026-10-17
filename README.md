# Aurelis Event Studio — Phase 1

A luxury editorial website starter for an event management studio in Pune. Built with Next.js App Router, TypeScript, Tailwind CSS v4, and Lucide icons.

## Requirements

- Node.js 20.9+ (recommended: current LTS)
- npm

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Before publishing

Edit `lib/site.ts`:

- Replace `tagline` with the approved studio tagline.
- Replace `email` with the real studio email.
- Replace `whatsappNumber` with country code + number, digits only (e.g. `919876543210`).
- Replace `instagramUrl` with the studio profile.

Edit `app/layout.tsx` and replace `https://example.com` in `metadataBase` with the deployed production URL.

Update concept imagery in `lib/site.ts` with owned/licensed photos when available. The current cards are explicitly labelled as concept directions; do not present them as completed client work.

## Build check

```bash
npm run build
```

## Deploy

1. Push this project to a GitHub repository.
2. Import the repository into a Next.js-compatible host (for example, Vercel) and select the free tier if current eligibility and terms fit your use.
3. Deploy, then replace `metadataBase` with the production URL.
4. Test the WhatsApp and email links on desktop and mobile.

## Notes

- No database, paid CMS, login, or custom backend is included in Phase 1.
- The WhatsApp CTA intentionally falls back to email until a valid phone number is configured.
- Google Fonts are loaded through `next/font/google`; the first build needs network access to fetch font files. If building in an offline environment, switch to system font stacks or add local font files.
