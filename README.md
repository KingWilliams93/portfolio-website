# KyFi Creative

Portfolio website for **KyFi Creative** — a two-person photo and video
production team (Kyle and Fiona) serving hospitality, tourism, and luxury
brands.

Single-page scrolling site with smooth anchor navigation and an interactive
multi-step inquiry questionnaire.

## Stack

- **Framework:** Next.js 14 (App Router) + TypeScript
- **Styling:** Tailwind CSS
- **Animation:** Framer Motion
- **Fonts:** Cormorant Garamond + Inter (via `next/font/google`)
- **Hosting target:** Vercel

## Run locally

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

Other scripts:

```bash
npm run build   # production build
npm run start   # start the production server (after build)
npm run lint    # next lint
```

## Project structure

```
app/
  layout.tsx        # Root layout, fonts, metadata
  page.tsx          # Single-page composition
  globals.css       # Tailwind base + small custom utilities
components/
  Nav.tsx
  Hero.tsx
  WhoWeAre.tsx
  WhatWeDo.tsx
  SelectedWork.tsx
  ProblemWeSolve.tsx
  Inquiry.tsx       # Multi-step questionnaire (mailto: submission)
  Footer.tsx
  Reveal.tsx        # Scroll-reveal motion wrapper
tailwind.config.ts  # Brand palette (cream / espresso / terracotta / olive / taupe)
```

## Replacing placeholder media

All hero, team, and portfolio visuals are CSS gradient placeholders. When real
media is ready:

- **Hero background** — replace the gradient div in
  [`components/Hero.tsx`](components/Hero.tsx) with a `<video>` or
  `next/image` block.
- **Team portrait** — replace the placeholder div in
  [`components/WhoWeAre.tsx`](components/WhoWeAre.tsx).
- **Portfolio** — the `projects` array in
  [`components/SelectedWork.tsx`](components/SelectedWork.tsx) currently
  carries `gradient` keys; swap each entry for an `image` (or `video`) field
  and render with `next/image` / a `<video>` tag.

## Inquiry form behavior

The `Inquiry` section is a 6-step conversational form:

1. Company / website / industry
2. Project type (multi-select)
3. Goal (free-text)
4. Budget range
5. Contact (name, email, phone)
6. Review screen → **Send to KyFi** opens the user's default mail client
   with a clean, human-readable message addressed to
   `hello@kyficreative.com`

No backend is required — submissions go through `mailto:`. To switch to a
hosted form provider (Formspree, Resend, etc.) later, replace the `mailtoHref`
logic and "Send" anchor in [`components/Inquiry.tsx`](components/Inquiry.tsx).

## Deploy to Vercel

The fastest path:

```bash
npm i -g vercel
vercel        # follow prompts to link/create the project
vercel --prod # deploy to production
```

Or push the repo to GitHub and click **Import Project** at
[vercel.com/new](https://vercel.com/new) — Vercel autodetects the Next.js
config; no build settings need to be customized.

### Custom domain

Add `kyficreative.com` (or any custom domain) through the Vercel dashboard:
**Project → Settings → Domains**.

## Brand notes

- **Palette:** warm cream (`#F5F1EA`) base, deep espresso (`#1F1A15`)
  primary dark, terracotta and olive used sparingly as accents.
- **Type:** elegant serif (Cormorant Garamond) for headlines, modern
  sans-serif (Inter) for body.
- **Voice:** elevated, confident, casually approachable. Restraint over flash.

## License

© 2025 KyFi Creative. All rights reserved.
