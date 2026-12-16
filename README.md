# Jacob's Roofing — Premium Business Website

> **Tibay. Ganda. Sigurado.**

A production-ready, conversion-focused website for **Jacob's Roofing**, a roofing materials supplier at 809 Commercial Building, National Road, Mulawin, Orani, Bataan, Philippines.

Built with Next.js (App Router), React, TypeScript, Tailwind CSS v4, Motion for React, Lucide React, React Hook Form and Zod.

## Live site

- **Production (Vercel):** https://jacobs-roofing-rouge.vercel.app
- **GitHub repository:** https://github.com/chaze05/jacobs-roofing
- **Vercel project:** `chaze05s-projects/jacobs-roofing` (connected to the GitHub repo; `main` is the production branch)
- **Verify deployment:** `npx vercel ls jacobs-roofing`

---

## What's included

- **Premium industrial design system** — deep charcoal `#15191F`, navy `#172536`, roofing orange `#F28C28`, white and light gray `#F4F5F7`, with Barlow Condensed headings and Manrope body text.
- **Full single-page homepage** — sticky adaptive navigation, full-screen parallax hero, trust/introduction section, filterable 12-product catalog, featured Tile Span spotlight, Why Choose Us, masonry gallery with lightbox, contact hub with Google Map, quotation form and footer.
- **Lead generation flows** — product-aware "Request a Quote" buttons preselect the product in the form; click-to-call links, WhatsApp/Viber deep links, Facebook link, floating contact widget and back-to-top button.
- **Functional inquiry form** — React Hook Form + Zod validation on the client and server, `POST /api/inquiry` route, honeypot spam field, loading/success/error states, and an honest WhatsApp/Viber handoff when email delivery is not configured.
- **Resend-ready email delivery** — optional Resend REST integration through environment variables (no SDK dependency).
- **Motion & accessibility** — Motion for React animations throughout, `prefers-reduced-motion` support, keyboard-operable modals/lightbox/mobile menu, focus restoration, semantic landmarks and a skip link.
- **SEO** — optimized title/description/keywords, canonical URL, Open Graph + Twitter metadata, generated `og-image.jpg`, `sitemap.xml`, `robots.txt`, web manifest and `RoofingContractor` JSON-LD built only from verified information.
- **Unit tests** — Vitest coverage for validation schemas, catalog data, contact helpers and email/message builders.

---

## Tech stack

| Layer | Package |
| --- | --- |
| Framework | Next.js `16.5.2` (App Router, Cache Components, Partial Prefetching) |
| UI | React `19.3.1`, React DOM `19.3.1` |
| Language | TypeScript `5` |
| Styling | Tailwind CSS `4.3.x` via `@tailwindcss/postcss` |
| Animation | Motion for React `15.x` (`motion/react`) |
| Icons | Lucide React `1.x` |
| Forms | React Hook Form `7.x`, Zod `4.x`, `@hookform/resolvers` `7.x` |
| Utilities | `clsx`, `tailwind-merge` |
| Tests | Vitest `5.x` |
| Linting | ESLint `10.x` + `eslint-config-next` |

---

## Project structure

```text
jacobs-roofing/
├─ app/
│  ├─ api/
│  │  └─ inquiry/
│  │     └─ route.ts          # POST /api/inquiry (Zod validation + Resend delivery)
│  ├─ globals.css             # Tailwind v4 theme tokens, base styles, utilities
│  ├─ icon.svg                # Favicon / app icon
│  ├─ layout.tsx              # Fonts, metadata, viewport, skip link, MotionProvider
│  ├─ manifest.ts             # Web app manifest
│  ├─ page.tsx                # Homepage assembly + JSON-LD script
│  ├─ robots.ts               # /robots.txt
│  └─ sitemap.ts              # /sitemap.xml
├─ components/
│  ├─ about.tsx               # "Roofing Solutions You Can Count On." trust section
│  ├─ back-to-top.tsx         # Animated back-to-top button
│  ├─ contact.tsx             # Contact info, map, hours, socials + form container
│  ├─ featured-product.tsx    # Tile Span spotlight with specs and color swatches
│  ├─ floating-contact.tsx    # Expandable WhatsApp / Viber / call widget
│  ├─ footer.tsx              # Footer with quick links, product links, contact info
│  ├─ gallery.tsx             # Masonry gallery + keyboard-accessible lightbox
│  ├─ hero.tsx                # Full-screen parallax hero
│  ├─ icons.tsx               # WhatsApp, Facebook and Viber SVG icons
│  ├─ inquiry-form.tsx        # Quotation form with validation and handoff states
│  ├─ logo.tsx                # Logo mark + wordmark
│  ├─ motion-provider.tsx     # MotionConfig reducedMotion="user"
│  ├─ navbar.tsx              # Sticky nav, active section indicator, mobile menu
│  ├─ product-card.tsx        # Product card with hover effects and actions
│  ├─ product-grid.tsx        # Category filters + animated product grid
│  ├─ product-modal.tsx       # Accessible product details modal
│  ├─ reveal.tsx              # Reveal / Stagger / StaggerItem scroll animations
│  └─ why-choose-us.tsx       # Value pillars section
├─ data/
│  ├─ business.ts             # Verified business info, contacts, hours, map URLs
│  ├─ gallery.ts              # Gallery items (illustrative references)
│  └─ products.ts             # 12-product catalog + Tile Span specs and colors
├─ lib/
│  ├─ inquiry.ts              # WhatsApp/message/email builders + API response types
│  ├─ schema.ts               # RoofingContractor JSON-LD builder
│  ├─ site.ts                 # Site URL resolution (env / Vercel / localhost)
│  ├─ utils.ts                # cn helper, shell class, smooth scroll + quote events
│  └─ validations.ts          # Zod inquiry schema + product options
├─ public/
│  ├─ og-image.jpg            # 1200×630 social share image
│  └─ images/
│     ├─ CREDITS.md           # Sources, licenses and placeholder notice
│     ├─ hero.jpg
│     ├─ about-roofing.jpg
│     ├─ why-choose-us.jpg
│     ├─ featured/
│     ├─ gallery/
│     └─ products/
├─ tests/
│  └─ inquiry.test.ts         # Vitest unit tests
├─ .env.example               # Documented environment variables
├─ next.config.ts             # Cache Components, partial prefetching, image formats
├─ postcss.config.mjs         # Tailwind CSS PostCSS plugin
├─ vitest.config.mts          # Vitest config with "@" alias
└─ package.json
```

---

## Getting started

### Prerequisites

- Node.js **20.9+** (Node 22 LTS or 26 recommended)
- npm (bundled with Node.js)
- Git

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy the example file:

```bash
# Windows (PowerShell / CMD)
copy .env.example .env.local

# macOS / Linux
cp .env.example .env.local
```

The site runs without any environment variables. Configure them for production:

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Optional | Canonical site URL, e.g. `https://jacobs-roofing-rouge.vercel.app` or `https://yourdomain.com`. On Vercel, `VERCEL_PROJECT_PRODUCTION_URL` is detected automatically if unset. |
| `RESEND_API_KEY` | Optional | Resend API key. Required for email delivery of inquiries. |
| `INQUIRY_TO_EMAIL` | Optional | Recipient inbox for submitted inquiries (required with `RESEND_API_KEY`). |
| `INQUIRY_FROM_EMAIL` | Optional | Verified Resend sender, e.g. `Jacob's Roofing Website <inquiries@yourdomain.com>`. Defaults to `Jacob's Roofing Website <onboarding@resend.dev>`. |

> **Inquiry delivery behaviour:** When `RESEND_API_KEY` and `INQUIRY_TO_EMAIL` are both set, the API route sends the inquiry via Resend and returns a success state. When they are **not** set, the route returns `503 DELIVERY_NOT_CONFIGURED` and the UI honestly presents a **Send your inquiry directly** panel with a prefilled WhatsApp message, Viber chat link and click-to-call actions. No inquiries are silently stored or logged, and the form never pretends to deliver an email when it cannot.

### 3. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> **Local Windows note:** This project uses the standard Next.js build (`next build`). If a machine blocks native SWC/Turbopack binaries (for example, an Application Control policy), use `npm run build:webpack` and `npx next dev --webpack` for local verification. Vercel builds use the standard `next build` with native bindings.

---

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server (Turbopack) |
| `npm run build` | Create a production build (used by Vercel) |
| `npm run build:webpack` | Production build using Webpack (fallback for restricted Windows environments) |
| `npm run start` | Serve the production build locally |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript with `--noEmit` |
| `npm run test` | Run Vitest unit tests |

---

## Customizing content

All business content is centralized:

- **Business details, phone numbers, WhatsApp/Viber, hours, Facebook, map links** → `data/business.ts`
- **Products, categories, descriptions, highlights, specs, Tile Span colors** → `data/products.ts`
- **Gallery captions and image dimensions** → `data/gallery.ts`

### Replacing placeholder imagery

The images currently in `public/images/` are **temporary illustrative reference photos** from free-license sources (see `public/images/CREDITS.md`). They are clearly labelled as illustrative references in the UI and must not be represented as actual Jacob's Roofing customer projects.

To use genuine Jacob's Roofing photos:

1. Add optimized photos to `public/images/products/`, `public/images/gallery/`, `public/images/featured/` or the root `public/images/` folder.
2. Update the paths, alt text and (for gallery) dimensions in `data/products.ts` / `data/gallery.ts`.
3. Remove the "Reference photo" / "Illustrative reference" labels and gallery placeholder notice once real photos are in place.
4. Update `public/images/CREDITS.md`.

### Enabling Resend email delivery

1. Create a [Resend](https://resend.com) account and API key.
2. Verify a sending domain (or use `onboarding@resend.dev` to send to your Resend account email while testing).
3. Set `RESEND_API_KEY`, `INQUIRY_TO_EMAIL` and `INQUIRY_FROM_EMAIL` in `.env.local` (or in Vercel → Project → Settings → Environment Variables).
4. Redeploy and submit a test inquiry.

---

## Testing & quality checks

```bash
npm run test        # 15 Vitest unit tests
npm run typecheck   # TypeScript strict check
npm run lint        # ESLint
npm run build       # Production build (use build:webpack locally if needed)
```

Manual QA checklist covered during development:

- Sticky navbar transitions from transparent to solid; active section indicator updates; mobile menu opens, locks scroll, closes with Escape/link and scrolls to sections.
- Hero parallax, staggered entrance and scroll indicator respect reduced motion.
- Product category filters return 4 roofing sheets, 5 steel products and 3 accessories; "All Products" returns all 12.
- "View Details" opens the accessible product modal (Escape closes it; focus returns to the trigger).
- "Request a Quote" preselects the product in the form and scrolls to `#quote`.
- Gallery lightbox opens, navigates with arrow keys/buttons and closes with Escape.
- Form shows required-field errors on empty submit; valid submit shows either success (Resend configured) or the honest direct-contact fallback; API returns 400 for invalid payloads, 503 when delivery is unconfigured, and silently accepts honeypot submissions.
- All phone (`tel:`), WhatsApp, Viber, Facebook, Google Maps links and the embedded map are present.
- No broken images, no horizontal overflow at 1440px desktop and 390px mobile, and zero runtime console/page errors.

---

## SEO

- **Title:** `Jacob's Roofing | Roofing Supplier in Orani, Bataan`
- **Target terms:** roofing supplier Orani Bataan, roofing materials Orani, long span roofing Bataan, tile span roofing Orani, steel decking Bataan, rib-type roofing Bataan, Jacob's Roofing Orani.
- **Structured data:** `RoofingContractor` JSON-LD with verified name, address, phones, hours, Facebook page, area served and product catalog (no invented ratings, prices, certifications or founding date).
- **Files:** `app/sitemap.ts` → `/sitemap.xml`, `app/robots.ts` → `/robots.txt`, `app/manifest.ts` → `/manifest.webmanifest`, `public/og-image.jpg` → Open Graph / Twitter preview.

Set `NEXT_PUBLIC_SITE_URL` to your final production domain so canonical, Open Graph, sitemap and JSON-LD URLs all point to the custom domain.

---

## GitHub repository setup

The project is already a Git repository with remote `origin` pointing to `https://github.com/chaze05/jacobs-roofing.git` on branch `main`.

To recreate or connect another remote:

```bash
git init -b main
git add .
git commit -m "[setup] Initial commit"
git remote add origin https://github.com/<your-account>/jacobs-roofing.git
git push -u origin main
```

---

## Deploying to Vercel

### Option A — Vercel CLI (used for this project)

```bash
npx vercel login
npx vercel link --yes --project jacobs-roofing
npx vercel --prod
```

When prompted to link, confirm the Git repository and keep the auto-detected Next.js settings:

- Framework Preset: **Next.js**
- Build Command: **`next build`** (default)
- Output Directory: **`.next`** (default)
- Install Command: **`npm install`** (default)
- Root Directory: **`./`**

### Option B — Vercel Dashboard

1. Go to [vercel.com/new](https://vercel.com/new) and import the `chaze05/jacobs-roofing` GitHub repository.
2. Vercel auto-detects Next.js — keep the default build settings.
3. Add environment variables (optional, see table above):
   - `NEXT_PUBLIC_SITE_URL` = your production URL
   - `RESEND_API_KEY`, `INQUIRY_TO_EMAIL`, `INQUIRY_FROM_EMAIL` when email delivery is ready.
4. Click **Deploy**.

Every push to `main` triggers a new production deployment; other branches/PRs get preview deployments.

### Environment variables in Vercel

**Project → Settings → Environment Variables** → add variables for Production (and Preview/Development as needed) → **Redeploy** the project for changes to take effect.

No secrets are committed to this repository. `.env*` files are ignored except `.env.example`.

---

## Custom domain setup

1. Open the project in Vercel → **Settings → Domains** → **Add**.
2. Enter your domain (e.g. `jacobsroofing.ph` or `www.jacobsroofing.ph`).
3. Configure DNS at your registrar as instructed by Vercel:
   - Apex domain: `A` record to Vercel's provided IP (or `ALIAS`/`ANAME` if supported).
   - `www` subdomain: `CNAME` to `cname.vercel-dns.com`.
   - Alternatively, delegate DNS to Vercel nameservers.
4. Wait for DNS verification and automatic SSL certificate issuance.
5. Add/update `NEXT_PUBLIC_SITE_URL=https://yourdomain.com` in Vercel environment variables and redeploy so canonical URLs, sitemap, JSON-LD and social metadata use the custom domain.
6. Optionally update the Google Maps listing and Facebook page with the new website URL.

---

## Notes

- No prices, warranties, certifications, stock availability, ratings, awards or years of experience are invented anywhere in the UI or structured data. Tile Span specs and colors use only the published values provided for the project.
- The Tile Span section notes that color/length availability may vary and swatches are visual references.
- Gallery and product photos are labelled illustrative references until genuine Jacob's Roofing photos are supplied.
- No local filesystem dependencies or hardcoded development URLs are used in production code.
