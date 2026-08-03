# Asad Mughal Studio — Premium Portfolio Website

A production-ready, premium graphic design & creative freelance portfolio built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**. Black & gold theme, glassmorphism UI, scroll animations, and full SEO out of the box.

---

## 1. Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 14 (App Router, Server Components) |
| Language | TypeScript (strict mode) |
| Styling | Tailwind CSS (custom black/gold/ivory design tokens) |
| Animation | Framer Motion |
| Icons | lucide-react |
| Fonts | Fraunces (display serif) · Inter (body) · IBM Plex Mono (labels) — via `next/font/google` |

No external UI kit — every component is hand-built for this brand.

---

## 2. Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Copy environment variables
cp .env.example .env.local
# then fill in NEXT_PUBLIC_SITE_URL, WhatsApp number, contact email, etc.

# 3. Run the dev server
npm run dev
# → http://localhost:3000

# 4. Production build
npm run build
npm run start
```

Requires **Node.js 18.17+** (Node 20 LTS recommended).

---

## 3. Folder Structure

```
asad-mughal-studio/
├── app/                        # Next.js App Router — one folder per route
│   ├── layout.tsx              # Root layout: fonts, JSON-LD, Navbar/Footer, chat/WhatsApp widgets
│   ├── page.tsx                 # Home
│   ├── globals.css              # Design system (glassmorphism, gold-foil, buttons, etc.)
│   ├── sitemap.ts               # Auto-generated sitemap.xml (includes blog posts)
│   ├── robots.ts                # Auto-generated robots.txt
│   ├── icon.png                 # App favicon (auto-detected by Next.js)
│   ├── about/page.tsx
│   ├── services/page.tsx
│   ├── portfolio/page.tsx
│   ├── pricing/page.tsx
│   ├── testimonials/page.tsx
│   ├── blog/page.tsx
│   ├── blog/[slug]/page.tsx     # Static-generated blog post pages
│   ├── faq/page.tsx
│   ├── contact/page.tsx
│   ├── privacy-policy/page.tsx
│   ├── terms-conditions/page.tsx
│   └── api/
│       ├── contact/route.ts     # Contact form handler (honeypot + validation)
│       └── newsletter/route.ts  # Newsletter signup handler
│
├── components/
│   ├── layout/                  # Navbar, Footer, WhatsAppButton, LiveChatPlaceholder
│   ├── home/                    # Hero, Stats, ServicesPreview, FeaturedPortfolio, Testimonials, ContactCTA
│   ├── portfolio/                # PortfolioGrid, PortfolioCard, Lightbox, BeforeAfter (slider)
│   ├── pricing/                  # PricingTable
│   ├── faq/                      # FaqAccordion
│   ├── contact/                  # ContactForm, NewsletterForm, MapSection
│   └── ui/                       # Reveal (scroll animation), SectionHeading, StatCounter, SignatureMark
│
├── lib/
│   ├── data/                     # services.ts, portfolio.ts, testimonials.ts, pricing.ts, blog.ts, faq.ts
│   ├── seo.ts                    # buildMetadata() helper used by every page
│   ├── icon-map.ts               # string → lucide icon lookup for data-driven icons
│   └── utils.ts                  # cn(), formatUSD(), slugify()
│
├── types/index.ts                # Shared TypeScript interfaces
├── public/images/                 # Portfolio, blog, testimonial and brand imagery
├── tailwind.config.ts             # Black/gold/ivory design tokens, gold-foil gradient, custom shadows
└── next.config.mjs                # Image optimization + security headers
```

---

## 4. Content & CMS

All content lives in typed data files under `lib/data/` — **no hardcoded content inside components**. To edit copy, prices, portfolio items, or blog posts, edit the corresponding file:

- `lib/data/services.ts` — the 9 services, pricing, features, delivery time
- `lib/data/portfolio.ts` — portfolio items, categories, before/after images, case studies
- `lib/data/pricing.ts` — pricing plan tables
- `lib/data/testimonials.ts` — client reviews
- `lib/data/blog.ts` — **CMS-ready**: `getAllPosts()` / `getPostBySlug()` are the only two functions the app calls. Swap their internals for a real headless CMS (Sanity, Contentful, WordPress REST API, Notion) without touching any page or component.
- `lib/data/faq.ts` — FAQ questions, grouped by category

### Replacing placeholder images
Every image under `public/images/` is a generated placeholder in the brand's black/gold palette so the site runs immediately. Replace them 1:1 with real photography/designs at the same file names, or update the paths in `lib/data/*.ts`.

---

## 5. Wiring Up Real Functionality

The site works end-to-end out of the box with sensible fallbacks (`console.log`) so it's fully demoable. For production, connect:

### Contact form (`app/api/contact/route.ts`)
Uncomment and configure the [Resend](https://resend.com) example inside the route (or swap for SendGrid/Postmark/Nodemailer + SMTP). Add `RESEND_API_KEY` and `CONTACT_TO_EMAIL` to your environment.

### Newsletter (`app/api/newsletter/route.ts`)
Uncomment and configure the Mailchimp/ConvertKit example, or swap for your provider of choice. Add `NEWSLETTER_API_KEY`.

### WhatsApp button
Set `NEXT_PUBLIC_WHATSAPP_NUMBER` in `.env.local` (international format, no `+` or spaces, e.g. `923001234567`).

### Live chat
`components/layout/LiveChatPlaceholder.tsx` is a fully functional placeholder UI. To connect a real provider (Crisp, Tawk.to, Intercom, Tidio), replace its contents with the provider's script embed inside a `useEffect`.

### Google Maps
`components/contact/MapSection.tsx` uses a public embed URL. Replace `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_SRC` in `.env.local` with your own embed URL from Google Maps → Share → Embed a map.

---

## 6. SEO

- **Per-page metadata** via `lib/seo.ts` → `buildMetadata()` — title, description, Open Graph, Twitter cards, canonical URLs on every route.
- **Structured data (JSON-LD)**: `ProfessionalService` schema in the root layout, `BlogPosting` schema on every blog post, `FAQPage` schema on the FAQ page.
- **`app/sitemap.ts`** — dynamically includes every static page plus every blog post; served at `/sitemap.xml`.
- **`app/robots.ts`** — served at `/robots.txt`, disallows `/api/`, points to the sitemap.
- **Semantic HTML** — proper heading hierarchy, `alt` text on every image, accessible focus states, skip-to-content link.
- Update `NEXT_PUBLIC_SITE_URL` in your environment before deploying — every canonical URL and sitemap entry is derived from it.

---

## 7. Performance

- Next/Image on every image (automatic AVIF/WebP, responsive `sizes`, lazy loading below the fold, `priority` only on the hero/LCP images).
- Fonts loaded via `next/font/google` (self-hosted, zero layout shift, no external font requests).
- Framer Motion animations use `whileInView` with `once: true` so they never re-trigger unnecessarily, and respect `prefers-reduced-motion`.
- No heavy UI kit dependency — the entire design system is Tailwind utility classes + a handful of `@layer components` primitives in `globals.css`.

---

## 8. Deployment Guide

### Option A — Vercel (recommended, zero-config)
1. Push this project to a GitHub/GitLab/Bitbucket repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel auto-detects Next.js — no build config needed.
4. Add environment variables from `.env.example` in **Project Settings → Environment Variables**.
5. Deploy. Every push to `main` redeploys automatically.
6. Add your custom domain under **Project Settings → Domains**.

### Option B — Netlify
1. Push to a Git repository and import into Netlify.
2. Build command: `npm run build`
3. Publish directory: `.next` (Netlify's Next.js runtime plugin handles this automatically — it's added by default when it detects Next.js).
4. Add the same environment variables in **Site Settings → Environment Variables**.

### Option C — Self-hosted (Docker / VPS / Node server)
```bash
npm run build
npm run start   # serves on port 3000 by default
```
Put this behind a reverse proxy (Nginx/Caddy) with HTTPS (Let's Encrypt), and set `PORT` if needed. A minimal `Dockerfile` (multi-stage) can be added on request — the app has no server-side dependencies beyond Node itself.

### Post-deploy checklist
- [ ] Set `NEXT_PUBLIC_SITE_URL` to the real production domain
- [ ] Connect the contact form + newsletter to real providers (see §5)
- [ ] Replace placeholder images with real portfolio/photography assets
- [ ] Verify `/sitemap.xml` and `/robots.txt` resolve correctly
- [ ] Submit the sitemap in Google Search Console
- [ ] Run Lighthouse / PageSpeed Insights and confirm Core Web Vitals are green
- [ ] Update social share preview by regenerating `public/images/og-cover.jpg`

---

## 9. Design Notes

- **Theme**: The site is dark-native by design (black + gold + ivory) as specified in the brief — this *is* the "dark mode" experience, built as the primary and only theme so the premium brand identity stays consistent everywhere rather than being diluted by a light variant.
- **Signature element**: An animated hand-drawn gold signature stroke (`components/ui/SignatureMark.tsx`) draws itself into view on the Hero and About page — a small but distinctive brand touch appropriate for a designer's own studio.
- **Typography**: Fraunces (a characterful display serif) for headlines paired with Inter for body copy and IBM Plex Mono for small uppercase labels — avoids the generic "AI startup" look of an all-sans-serif system font stack.

---

## 10. Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start local dev server with hot reload |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint (Next.js core-web-vitals ruleset) |
