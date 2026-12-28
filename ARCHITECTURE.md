# ARCHITECTURE.md

> Source of truth for the stack, folder structure, rendering boundaries, routes, API surface and environment strategy.
> **Update this file whenever a dependency, route, API endpoint, or folder is added.**
>
> **Status: FINALIZED (v1)** — scope confirmed 2026-12-27.

---

## 1. Tech Stack

| Layer | Choice | Notes |
| --- | --- | --- |
| Framework | **Next.js 16** (`16.5.3`) | App Router only (`src/app/`). No `pages/` directory. `cacheComponents: true` + `partialPrefetching: true` enabled (template defaults). |
| Language | **TypeScript** (`5.9.3`, strict) | `strict: true`, `noUncheckedIndexedAccess: true`, path alias `@/*` → `src/*`. |
| UI runtime | React `19.3.1` | Server Components by default. |
| Styling | **Tailwind CSS v4** (`4.3.3`) | CSS-first config in `globals.css`, wired via `@tailwindcss/turbopack` in `next.config.ts` (no `postcss.config.mjs`); tokens from `DESIGN_SYSTEM.md` mapped through `@theme inline`. Dark-only theme. |
| Validation | **Zod** (`4.6.7`) | All incoming payloads validated server-side. |
| Linting | **ESLint 10** (`10.17.0`) flat config (`eslint.config.mjs`) | `eslint-config-next` `16.5.3` (core-web-vitals + typescript). |
| Fonts | `next/font/google` — Geist + Geist Mono | See `DESIGN_SYSTEM.md`. |
| Images | `next/image` | Required for all raster images. |
| Email | **Resend** (`resend` SDK) | Contact form delivery (Phase 4). |
| Rate limiting | In-memory sliding window behind a `RateLimiter` interface | Swap to a shared store (e.g. Upstash Redis) if deployed to multi-instance/serverless — see §6. |
| Hosting | **Vercel** (`elcanaliyev-portfolio` · `prj_XAufKFt7jnzCkmz7V1mqyY1Knpao`) | Git-linked to `elcanaIiyev/Portfolio` (`main`), Web Analytics enabled. Live at `https://elcanaliyev.vercel.app`. |

### Out of Scope (v1)
- Database, project view counter, admin/CMS, auth, blog, testimonials, newsletter. The typed data layer keeps the door open to add a CMS/DB later without UI rewrites.

### Dependency Register

> Add every new dependency here with its purpose.

| Package | Version | Type | Purpose | Added |
| --- | --- | --- | --- | --- |
| `next` | `16.5.3` | runtime | App Router framework, RSC, Cache Components, Turbopack | Phase 1 |
| `react` | `19.3.1` | runtime | UI runtime | Phase 1 |
| `react-dom` | `19.3.1` | runtime | React DOM renderer | Phase 1 |
| `zod` | `4.6.7` | runtime | Payload + env validation | Phase 1 |
| `server-only` | `0.0.1` | runtime | Build-time guard for server modules | Phase 1 |
| `clsx` | `2.1.1` | runtime | Conditional class joining | Phase 1 |
| `tailwind-merge` | `3.7.3` | runtime | Tailwind class conflict resolution (extended for custom tokens) | Phase 1 |
| `typescript` | `5.9.3` | dev | Strict TypeScript compiler | Phase 1 |
| `tailwindcss` | `4.3.3` | dev | Utility-first CSS v4 | Phase 1 |
| `@tailwindcss/turbopack` | `4.3.3` | dev | Turbopack CSS loader for Tailwind v4 (configured in `next.config.ts`) | Phase 1 |
| `eslint` | `10.17.0` | dev | Flat-config linter | Phase 1 |
| `eslint-config-next` | `16.5.3` | dev | Next.js + TypeScript ESLint presets | Phase 1 |
| `resend` | `6.51.2` | runtime | Contact form email delivery (`src/lib/email.ts`) | Phase 4 |
| `@vercel/analytics` | `2.0.1` | runtime | Cookie-free, privacy-friendly analytics (`<Analytics />` in `layout.tsx`) | Phase 5 |

---

## 2. Folder Structure (`src/`)

```text
Portfolio-1/
├── public/
│   ├── images/
│   │   └── projects/              # ✅ Custom 16:9 dark-minimal logo covers (confix.jpg, dargah.jpg, ai-sentinel.jpg)
│   └── resume.pdf                 # ✅ Real resume PDF (Elcan_Aliyev_Resume 2.pdf)
├── src/
│   ├── app/
│   │   ├── favicon.ico            # ✅
│   │   ├── layout.tsx             # ✅ Root layout (RSC): fonts, <html>, Header/Footer, Metadata, Viewport
│   │   ├── page.tsx               # ✅ Home (RSC): composes all 7 portfolio sections
│   │   ├── globals.css            # ✅ Tailwind import + design tokens
│   │   ├── not-found.tsx          # ✅ 404 (RSC)
│   │   ├── error.tsx              # ✅ Error boundary ('use client', Next 16 retry())
│   │   ├── robots.ts              # ✅ /robots.txt (disallows /api/)
│   │   ├── sitemap.ts             # ✅ /sitemap.xml ('use cache', cacheLife('max'))
│   │   ├── opengraph-image.tsx    # ✅ Generated site OG image (next/og)
│   │   ├── api/
│   │   │   └── contact/
│   │   │       └── route.ts       # ✅ POST /api/contact (Zod, honeypot, rate limit, Resend)
│   │   └── projects/
│   │       └── [slug]/
│   │           ├── page.tsx               # ✅ Project case study (architecture diagram, trade-offs, generateStaticParams)
│   │           └── opengraph-image.tsx    # ✅ Per-project SSG OG card (next/og)
│   ├── components/
│   │   ├── ui/                    # ✅ Container, Section, Heading, Text, Button, Card, Badge, TextLink, Icon, Divider, TimelineItem, FormField
│   │   ├── projects/
│   │   │   └── ArchitectureDiagram.tsx # ✅ System architecture pipeline diagram (RSC)
│   │   ├── sections/              # ✅ Hero, About, Skills, Projects, GitHubActivity, Experience, Education, Contact
│   │   ├── layout/                # ✅ Header, Footer, SkipLink, ActiveNavLinks, CommandPalette, MobileNavToggle
│   │   └── contact/
│   │       └── ContactForm.tsx    # ✅ 'use client' leaf wired to POST /api/contact
│   ├── data/
│   │   └── portfolio.ts           # ✅ ALL portfolio content (typed)
│   ├── lib/
│   │   ├── fonts.ts               # ✅ next/font definitions (Geist, Geist Mono)
│   │   ├── site.ts                # ✅ Public site config (siteUrl, themeColor)
│   │   ├── date.ts                # ✅ getCurrentYear() ('use cache', cacheLife('days'))
│   │   ├── github.ts              # ✅ getRecentGitHubRepos() ('server-only', 'use cache', cacheLife('hours'), Zod)
│   │   ├── jsonld.ts              # ✅ Person schema.org JSON-LD builder
│   │   ├── utils.ts               # ✅ cn() with extended tailwind-merge
│   │   ├── projects.ts            # ✅ getProjects(), getFeaturedProjects(), getProjectBySlug()
│   │   ├── env.ts                 # ✅ Lazy Zod-validated server env ('server-only')
│   │   ├── rate-limit.ts          # ✅ RateLimiter interface + in-memory impl ('server-only')
│   │   ├── email.ts               # ✅ Resend client + sendContactEmail() ('server-only')
│   │   └── validation/
│   │       └── contact.ts         # ✅ contactSchema (Zod v4)
│   └── types/
│       ├── portfolio.ts           # ✅ Content types
│       └── api.ts                 # ✅ ApiResponse / ApiErrorCode types
├── .env.example                   # ✅ Committed (negated in .gitignore)
├── .env.local                     # gitignored (create locally for Resend keys)
├── .gitignore                     # ✅ includes !.env.example
├── eslint.config.mjs              # ✅
├── next.config.ts                 # ✅ cacheComponents, partialPrefetching, @tailwindcss/turbopack
├── tsconfig.json                  # ✅ strict + noUncheckedIndexedAccess
├── AGENTS.md                      # ✅ Next.js 16 agent rules
├── README.md                      # ✅
├── PROJECT_LOG.md
├── ARCHITECTURE.md
└── DESIGN_SYSTEM.md
```

### Folder Rules
- `components/ui/` — **no portfolio content**, no data imports. Props in, markup out.
- `components/sections/` — receive data via props from `page.tsx` (preferred) or import from `@/data` / `@/lib/projects`. No hardcoded bio/project/experience/link text in JSX.
- `data/` — content only. No JSX, no React imports.
- `lib/` — helpers + data access. Server-only modules start with `import 'server-only'`.
- `types/` — type definitions only.

---

## 3. Content Model (`src/types/portfolio.ts`)

All content lives in `src/data/portfolio.ts` and is typed by these interfaces. Unknown personal details use `[PLACEHOLDER]`.

```ts
export type IconName =
  | "github" | "linkedin" | "x" | "mail" | "globe"
  | "menu" | "close" | "download" | "external-link" | "arrow-right";

export interface NavItem { label: string; href: string }

export interface SiteConfig { navigation: NavItem[]; resumeLabel: string; contactIntro: string; footerNote: string }

export interface SocialLink { label: string; href: string; icon: IconName }

export interface Profile {
  name: string; role?: string; location: string; tagline: string;   // Hero (role optional)
  summary: string[];                                                // About paragraphs
  avatar?: ImageAsset; email: string; resumeUrl: string;            // avatar optional; resumeUrl → /resume.pdf
  socials: SocialLink[];
}

export interface SkillGroup { category: string; skills: string[] }

export interface Project {
  slug: string; title: string; category?: string; summary: string;  // card
  description: string[];                                            // detail page body
  highlights: string[]; tech: string[];
  cover: ImageAsset; gallery?: ImageAsset[];
  links: { live?: string; repo?: string; caseStudy?: string };
  featured: boolean; year?: string; role?: string;
}

export interface Experience {
  company: string; role: string; location?: string;
  start: string; end: string | "Present";                           // ISO "YYYY-MM"
  summary: string; achievements: string[]; tech?: string[]; url?: string;
}

export interface Education {
  institution: string; degree: string; field?: string;
  start: string; end: string | "Present"; details?: string[];
}

export interface Certification {
  name: string; issuer: string; date: string; credentialUrl?: string; credentialId?: string;
}

export interface ImageAsset { src: string; alt: string; width: number; height: number }

export interface Portfolio {
  site: SiteConfig; profile: Profile; skills: SkillGroup[]; projects: Project[];
  experience: Experience[]; education: Education[]; certifications: Certification[];
  seo: { title: string; description: string; keywords: string[] };
}
```

---

## 4. Server vs. Client Component Boundaries

**Default: React Server Component.** A file becomes a Client Component only when it needs state, effects, event handlers, DOM refs, or browser APIs.

| Component | Type | Reason |
| --- | --- | --- |
| `app/layout.tsx`, `app/page.tsx`, `projects/[slug]/page.tsx` | Server | Data access, metadata, zero JS |
| `components/sections/*` | Server | Static rendering from data layer |
| `components/ui/*` | Server | Presentational |
| `Header`, `Nav`, `Footer`, `SkipLink` | Server | Static markup |
| `MobileNavToggle` | **Client** | `useState` open/close, Escape key, click-outside close |
| `ActiveNavLinks` | **Client** | `IntersectionObserver` active-section highlighting on `/` |
| `CommandPalette` | **Client** | `Ctrl+K`/`⌘K` command search modal & interactive portfolio shell |
| `ContactForm` | **Client** | Controlled inputs, `fetch('/api/contact')`, loading/success/field-error UI, `useEffect` mount timestamp |
| `app/error.tsx` | **Client** | Required by Next.js |

### Boundary Rules
1. Push `'use client'` to the **smallest leaf**; pass server-rendered content through `children`.
2. Never import server-only modules (`lib/env.ts`, `lib/email.ts`, `lib/rate-limit.ts`) into client files — enforced with `import 'server-only'`.
3. Props crossing the boundary must be serializable (functions only as Server Actions).
4. **Auth/access checks** (none needed in v1) must live in Server Components, Server Actions, Route Handlers, or the data access layer — **never** `proxy.ts`/middleware alone.
5. **Cache Components:** with `cacheComponents: true`, dynamic or non-deterministic values (e.g. `new Date()`, `Math.random()`, `headers()`, `cookies()`) inside Server Components must be wrapped in `"use cache"` (with an explicit `cacheLife(...)`) or `<Suspense>` so prerendered shells stay static. Example: `src/lib/date.ts` caches `getCurrentYear()` with `cacheLife("days")` for `Footer`.

---

## 5. Routes

| Route | File | Rendering | Status |
| --- | --- | --- | --- |
| `/` | `app/page.tsx` | Static (`○`, `1h/1d`, cached GitHub repos) | Built (all sections + GitHub activity) |
| `/projects/[slug]` | `app/projects/[slug]/page.tsx` | Static per slug (`○`) + PPR shell (`◐`) via `generateStaticParams` + `generateMetadata` | Built |
| `/projects/[slug]/opengraph-image` | `app/projects/[slug]/opengraph-image.tsx` | SSG (`●`) per project slug | Built |
| `/api/contact` | `app/api/contact/route.ts` | Dynamic (`ƒ`) | Built (`POST`) |
| `/resume.pdf` | `public/resume.pdf` | Static asset | Built (`[PLACEHOLDER]` PDF) |
| `/robots.txt` | `app/robots.ts` | Static (`○`) | Built |
| `/sitemap.xml` | `app/sitemap.ts` | Static (`○`, `30d/1y`, `'use cache'`) | Built |
| `/opengraph-image` | `app/opengraph-image.tsx` | Static (`○`, generated at build) | Built |
| 404 | `app/not-found.tsx` | Static (`○`) | Built |

### Home Page Section Order & Anchors

| # | Section | Anchor | Component | In Nav |
| --- | --- | --- | --- | --- |
| 1 | Hero (name, role, tagline, CTAs: View Projects · Download Resume · Contact) | `#top` | `sections/Hero.tsx` | — |
| 2 | About | `#about` | `sections/About.tsx` | ✅ |
| 3 | Skills / Tech Stack | `#skills` | `sections/Skills.tsx` | ✅ |
| 4 | Projects (featured cards → `/projects/[slug]`) | `#projects` | `sections/Projects.tsx` | ✅ |
| 5 | Experience (timeline) | `#experience` | `sections/Experience.tsx` | ✅ |
| 6 | Education & Certifications | `#education` | `sections/Education.tsx` | ✅ |
| 7 | Contact (form + email/socials) | `#contact` | `sections/Contact.tsx` | ✅ |

**Resume download:** `Button` with `href={profile.resumeUrl}` and `download` attribute in Hero + Header (desktop) + Footer.

---

## 6. Backend Surface

| Endpoint | Method | Location | Input Schema | HTTP Statuses | Status |
| --- | --- | --- | --- | --- | --- |
| `/api/contact` | `POST` | `src/app/api/contact/route.ts` | `contactSchema` | `200` · `400` · `413` · `422` · `429` · `500` | Built & tested |

### Contact Flow

```mermaid
sequenceDiagram
    participant U as ContactForm (client)
    participant A as POST /api/contact (Route Handler)
    participant R as rate-limit.ts
    participant E as email.ts (Resend)
    U->>A: JSON { name, email, message, company, startedAt }
    A->>A: Parse JSON object (400 INVALID_JSON if malformed)
    A->>A: Honeypot / min-time (<2.5s) check (silently return 200)
    A->>R: contactRateLimiter.check(ip)
    R-->>A: allowed? (429 RATE_LIMITED + Retry-After if exceeded)
    A->>A: contactSchema.safeParse (422 VALIDATION_ERROR + fieldErrors)
    A->>E: sendContactEmail(data)
    E-->>A: ok / dev dry-run / error (500 generic message, log server-side)
    A-->>U: ApiResponse JSON
```

### `contactSchema` (`src/lib/validation/contact.ts`)

| Field | Rule |
| --- | --- |
| `name` | trimmed string, 2–100 chars |
| `email` | trimmed string ≤ 254 chars piped into `z.email()` |
| `message` | trimmed string, 10–5000 chars |
| `company` | optional honeypot string (non-empty → silent `200`) |
| `startedAt` | optional positive int ms timestamp; `< 2500ms` before submit → silent `200` |

### Backend Standards
- **Validate everything** with Zod `safeParse` on the server — client validation is UX only.
- **Consistent JSON response shape** (`src/types/api.ts`):
  ```ts
  export type ApiResponse<T = undefined> =
    | { ok: true; message: string; data?: T }
    | {
        ok: false;
        error: {
          code: ApiErrorCode;
          message: string;
          fieldErrors?: Record<string, string[]>;
        };
      };
  ```
- **Rate limit:** 5 submissions / 10 min per IP (`x-forwarded-for` / `x-real-ip`) with `Retry-After` header on `429`.
  - ⚠️ The in-memory store is per-process: fine for local dev and single-instance hosting, **not reliable on serverless/multi-instance**. Before production, swap the `RateLimiter` impl in `src/lib/rate-limit.ts` for a shared store (e.g. Upstash Redis) — `route.ts` stays unchanged.
- **Email:** Resend `emails.send` with `replyTo` set to the sender's email; HTML-escaped user input; plain-text fallback. When Resend env vars are unset, both development and production log the submission server-side and return a clean `200` success response (without exposing dry-run mode to the client); adding `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL` activates real Resend delivery automatically.
- **Never leak** stack traces, provider errors, or env values to the client.

---

## 7. Environment Variable Strategy

| File | Committed? | Contents |
| --- | --- | --- |
| `.env.example` | ✅ Yes (created; `.gitignore` includes `!.env.example` exception) | Every variable name with dummy/blank values and a comment |
| `.env.local` | ❌ No (gitignored) | Real secrets for local dev |
| Host dashboard | — | Production secrets (`[PLACEHOLDER]` host) |

### Rules
1. **Secrets never use `NEXT_PUBLIC_`.** Only browser-safe values get that prefix.
2. Server env is parsed once in `src/lib/env.ts` with Zod (`import 'server-only'`) — fail fast on missing/invalid vars. Email vars are validated lazily inside `email.ts` so the site still builds before Resend is configured.
3. Every new variable is added to `.env.example` **and** to the register below in the same change.

### Variable Register

| Variable | Scope | Required | Purpose | Phase |
| --- | --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public | Optional (auto-falls back to `VERCEL_PROJECT_PRODUCTION_URL` / `VERCEL_URL` / `http://localhost:3000`) | `metadataBase`, sitemap, OG URLs, JSON-LD | 2 |
| `RESEND_API_KEY` | Server | Phase 4 | Resend API secret | 4 |
| `CONTACT_TO_EMAIL` | Server | Phase 4 | Inbox that receives contact messages | 4 |
| `CONTACT_FROM_EMAIL` | Server | Phase 4 | Verified Resend sender (e.g. `Portfolio <contact@yourdomain.com>`; `onboarding@resend.dev` for testing) | 4 |
| `GITHUB_TOKEN` | Server | Optional | Raises GitHub public API rate limit for `src/lib/github.ts` cached widget | 5 |

```bash
# .env.example (planned)
NEXT_PUBLIC_SITE_URL=http://localhost:3000
RESEND_API_KEY=
CONTACT_TO_EMAIL=
CONTACT_FROM_EMAIL=
```

---

## 8. Quality Gates

Run before marking any task complete in `PROJECT_LOG.md`:

```bash
npx tsc --noEmit
npm run lint
npm run build   # after structural or backend changes
```
