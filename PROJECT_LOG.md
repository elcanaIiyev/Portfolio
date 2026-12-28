# PROJECT_LOG.md

> Running memory for this project. Read this file **before** writing code and update it **after every completed task**.

---

## 🔁 Current Handoff State

| Field | Value |
| --- | --- |
| **Last Updated** | 2026-12-29 |
| **Current Phase** | Deployed to Production on Vercel (`https://elcanaliyev.vercel.app`) |
| **Last Completed Task** | Refined skills in `src/data/portfolio.ts`: renamed `AI & Machine Learning` to `AI Development` (removed ML libraries `NumPy & Pandas`, `Scikit-learn`; kept practical AI dev skills) and trimmed `Systems & Additional Skills` to `Systems` (`Linux Shell`, `Windows Server` only, no soft skills); verified `tsc` & `lint` and pushed to redeploy |
| **Next Task** | Optional enhancements when ready: add Resend env vars in Vercel to switch contact form from simulated send to live email, swap rate limiter to Upstash Redis if traffic grows, add repo/live links for Dargah & AI-Sentinel |
| **Remaining to Fill Later** | 1. `profile.role` & `profile.avatar` (optional — omitted for now) · 2. `experience` (hidden cleanly via `experience: []`, component kept intact) · 3. Remaining `live`/`repo` links for Dargah & AI-Sentinel · 4. Resend env vars (`RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`) in Vercel to enable live email delivery |
| **Blockers / Open Questions** | None — live in production |
| **Overall Status** | `Working` (live at `https://elcanaliyev.vercel.app`, 0 runtime errors) |

---

## 🎯 Project Goal

Build a fast, accessible, SEO-friendly personal portfolio using the **Next.js 16 App Router** (strict TypeScript, Tailwind CSS, Zod), where:

- All portfolio content (bio, projects, experience, links) lives in a typed data layer (`src/data/portfolio.ts` + `src/types/portfolio.ts`) so it can later move to a database or CMS without rewriting the UI.
- Pages and layouts are **React Server Components** by default; `'use client'` is limited to small interactive leaf components.
- Backend features (contact form, etc.) are implemented with **Route Handlers** or **Server Actions**, validated with **Zod**, with secrets kept server-side in `.env.local`.
- The visual layer follows a single token-driven design system (`DESIGN_SYSTEM.md`).

---

## ✅ Phased Build Checklist

### Phase 0 — Planning & Blueprints
- [x] Create `PROJECT_LOG.md`, `ARCHITECTURE.md`, `DESIGN_SYSTEM.md`
- [x] Confirm visual style/theme → finalize `DESIGN_SYSTEM.md` tokens (dark minimal)
- [x] Confirm exact sections → finalize route/section map in `ARCHITECTURE.md`
- [x] Confirm backend features → finalize Contact API plan in `ARCHITECTURE.md` (Route Handler `POST /api/contact`, Zod, Resend, rate limit, honeypot)

### Phase 1 — Next.js Scaffold, Tokens & Data Layer
- [x] Scaffold Next.js 16.5.3 (App Router, `src/` dir, TypeScript 5.9.3 strict, Tailwind CSS 4.3.3 via `@tailwindcss/turbopack`, ESLint 10.17.0 flat config, React 19.3.1)
- [x] Verify `tsconfig.json` strict flags (`strict: true`, `noUncheckedIndexedAccess: true`) and `@/*` path alias
- [x] Install `zod` (4.6.7), `server-only` (0.0.1), `clsx` (2.1.1), `tailwind-merge` (3.7.3)
- [x] Create folder structure per `ARCHITECTURE.md` (`src/components/ui`, `src/components/sections`, `src/components/layout`, `src/data`, `src/lib`, `src/types`, `src/app/api`)
- [x] Implement design tokens in `src/app/globals.css` (CSS variables + Tailwind `@theme inline` mapping with palette reset and `--color-canvas`)
- [x] Configure `next/font` (Geist + Geist Mono) in `src/lib/fonts.ts`
- [x] Define content types in `src/types/portfolio.ts`
- [x] Populate `src/data/portfolio.ts` with `[PLACEHOLDER]` content (site, profile, skills, projects, experience, education, certifications, seo)
- [x] Data access helpers in `src/lib/projects.ts`
- [x] Add `.env.example` (no real secrets) and confirm `.env*.local` is gitignored with `!.env.example` exception
- [x] Verify: `npx tsc --noEmit` · `npm run lint` · `npm run build`

### Phase 2 — Base Layout, Navigation & SEO Metadata
- [x] Root `layout.tsx` (fonts, `<html lang>`, body tokens, skip-to-content link)
- [x] Site-wide `Metadata` export (title template, description, Open Graph, Twitter, `metadataBase`) + `Viewport` export
- [x] `Header` / `Nav` with section anchors (Server Component) + `MobileNavToggle` (client leaf)
- [x] Resume download button in Header + Hero (`public/resume.pdf` placeholder added; replace with real resume in Phase 5)
- [x] `Footer` (social links from data layer, year via `"use cache"` helper)
- [x] `not-found.tsx`, `error.tsx` (client, using Next 16 `retry()`)
- [x] `robots.ts`, `sitemap.ts` (`"use cache"` + `cacheLife("max")`), `opengraph-image.tsx` (`next/og`)
- [x] Verify: `tsc` · `lint` · `build`

### Phase 3 — Core Frontend Sections
- [x] UI primitives in `components/ui/` (`Container`, `Section`, `Heading`, `Text`, `Button`, `Card`, `Badge`, `TextLink`, `Icon`, `Divider`, `TimelineItem`, `FormField`)
- [x] `Hero` section (CTAs: View Projects · Get in Touch · Download Resume)
- [x] `About` section
- [x] `Skills` / Tech Stack section
- [x] `Projects` section (cards linking to `/projects/[slug]`)
- [x] `/projects/[slug]` detail page (`generateStaticParams`, `generateMetadata`, `notFound()`)
- [x] `Experience` section (timeline)
- [x] `Education & Certifications` section
- [x] All content sourced from `src/data/portfolio.ts` — no hardcoded copy in JSX
- [x] All raster images via `next/image` (dark-minimal placeholder PNGs created in `public/images/`)
- [x] Verify: `tsc` · `lint` · `build`

### Phase 4 — Backend Features
- [x] Contact Zod schema in `src/lib/validation/contact.ts`
- [x] `ApiResponse` / `ApiErrorCode` types in `src/types/api.ts`
- [x] Contact Route Handler `POST /api/contact` (`src/app/api/contact/route.ts`)
- [x] Consistent HTTP status codes & structured JSON responses (`200`, `400`, `422` with `fieldErrors`, `429` with `Retry-After`, `500`)
- [x] Rate limiting (`src/lib/rate-limit.ts`, 5 req / 10 min / IP, swappable `RateLimiter` interface) + honeypot (`company`) + min-time check (`startedAt`, 2.5s)
- [x] Email delivery via Resend (`src/lib/email.ts`, `resend@6.51.2`, `replyTo` sender, HTML-escaped input, dev dry-run fallback when env vars unset)
- [x] Server env helper (`src/lib/env.ts`, `import "server-only"`, lazy Zod validation)
- [x] `ContactForm` client leaf (`src/components/contact/ContactForm.tsx` — loading, success, field-level and banner error states)
- [x] `Contact` section composing `ContactForm` + direct email/location/socials (`src/components/sections/Contact.tsx`)
- [x] `.env.example` verified with all server variables (`RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`)
- [x] Local endpoint testing (`400`, `422`, honeypot `200`, too-fast `200`, valid dev dry-run `200`, rate-limit `429`, prod missing-key `500`) + `tsc` · `lint` · `build`

### Phase 5 — Polish, Performance, Responsive QA & Deployment Prep
- [ ] Responsive QA at every breakpoint in `DESIGN_SYSTEM.md`
- [ ] Accessibility pass (keyboard nav, focus rings, contrast, `prefers-reduced-motion`, alt text)
- [ ] Lighthouse / Core Web Vitals pass (LCP image `priority`, font `display: swap`, bundle check)
- [x] Remove or flag all remaining `[PLACEHOLDER]` content (`src/data/portfolio.ts` now has zero `[PLACEHOLDER]` entries)
- [x] Final metadata / OG image review (root + per-project `opengraph-image.tsx`, Person JSON-LD, `@vercel/analytics`)
- [ ] Swap in-memory rate limiter for a shared store if host is serverless/multi-instance
- [x] Deployment config + environment variables on host (Vercel project `portfolio`, Git-linked to `elcanaIiyev/Portfolio`, Web Analytics enabled)
- [x] Verify: `tsc` · `lint` · `build` (production)

---

## 📜 Task History

> Newest entries first. Format: **Date — Task** · Files Changed · Key Decisions · Status (`Working` / `Needs Testing` / `Broken`).

### 2026-12-29 — Refine AI Development & Systems skill groups and redeploy
- **Files Changed:**
  - `src/data/portfolio.ts` (renamed `AI & Machine Learning` → `AI Development`, removed `NumPy & Pandas` and `Scikit-learn`, added `Structured Outputs & Function Calling`; renamed `Systems & Additional Skills` → `Systems` and removed soft skills leaving `Linux Shell` and `Windows Server`)
  - `PROJECT_LOG.md`
- **Key Decisions:**
  - Kept the AI card focused purely on practical starting AI developer skills (no ML libraries) and kept the Systems card technical-only per user feedback.
- **Verification:**
  - `npx tsc --noEmit` — exit 0
  - `npm run lint` — exit 0 (no warnings)
- **Status:** `Working`

### 2026-12-29 — Add Unity & entry-level AI developer skills and redeploy
- **Files Changed:**
  - `src/data/portfolio.ts` (added `Unity` to `Tools & Technologies`; added `AI & Machine Learning` skill group with `LLM APIs & Integration`, `Prompt Engineering`, `RAG`, `Embeddings & Vector Search`, `NumPy & Pandas`, `Scikit-learn`)
  - `PROJECT_LOG.md`
- **Key Decisions:**
  - Grouped foundational AI developer skills into a dedicated `AI & Machine Learning` card so they are immediately scannable alongside Languages, Tools (including `Unity`), Systems, and Spoken Languages.
- **Verification:**
  - `npx tsc --noEmit` — exit 0
  - `npm run lint` — exit 0 (no warnings)
  - `npm run build` — exit 0 (all 15 routes/assets generated cleanly)
- **Status:** `Working`

### 2026-12-28 — Rename Vercel project & switch domain to elcanaliyev.vercel.app
- **Files Changed:**
  - Vercel project `prj_XAufKFt7jnzCkmz7V1mqyY1Knpao`: renamed to `elcanaliyev-portfolio`, added & verified `elcanaliyev.vercel.app`, set Production env `NEXT_PUBLIC_SITE_URL=https://elcanaliyev.vercel.app`, redeployed production
  - `PROJECT_LOG.md`, `ARCHITECTURE.md`
- **Key Decisions:**
  - `elcanaliyev.vercel.app` was available and verified cleanly; setting `NEXT_PUBLIC_SITE_URL` + redeploying ensures `robots.txt`, `sitemap.xml`, canonical tags, OG URLs, and JSON-LD all reference `https://elcanaliyev.vercel.app`.
- **Verification:** Deployment `dpl_UHwBKKDy2hv44r1YQt6kS4yKL3A9` reached `READY` in 42s; verified live `https://elcanaliyev.vercel.app`, `robots.txt`, and `sitemap.xml` all resolve `https://elcanaliyev.vercel.app`.
- **Status:** `Working`

### 2026-12-28 — Production deployment to Vercel
- **Files Changed:**
  - Committed & pushed 70 files to `https://github.com/elcanaIiyev/Portfolio.git` (`main`, commit `d28c6d3`)
  - `PROJECT_LOG.md`, `ARCHITECTURE.md` (updated with live Vercel project & URL)
- **Key Decisions:**
  - Created Git-linked Vercel project `portfolio` (`prj_XAufKFt7jnzCkmz7V1mqyY1Knpao`) on team `elcanaiiyevs-projects` (`team_soUdOGys2tH5qS5UAx2NRCPw`) so future pushes to `main` auto-deploy to production and branch pushes create previews.
  - Enabled Vercel Web Analytics for `<Analytics />`.
- **Verification:**
  - Deployment `dpl_F2PLo4RqFSdDFtsAa25YSnFme9wc` reached `READY` in 45s.
  - Live HTTP checks on `https://portfolio-two-gilt-54.vercel.app`: `/`, `/projects/confix`, `/projects/dargah`, `/projects/ai-sentinel`, `/robots.txt`, `/sitemap.xml`, `/opengraph-image`, `/resume.pdf` all returned `200`; `robots.txt` and `sitemap.xml` auto-resolved the live Vercel production URL; `POST /api/contact` returned `200` with clean confirmation JSON.
  - Vercel runtime errors scan (`since: 1h`): 0 errors found.
- **Status:** `Working`

### 2026-12-28 — Deployment readiness & Resend-free contact dry-run
- **Files Changed:**
  - `src/lib/email.ts` (simulated dry-run send when Resend env vars are unset in both dev and production; logs message server-side and returns `{ ok: true, mode: "dry-run" }`; automatically uses Resend once env vars are added)
  - `src/app/api/contact/route.ts` (removed `data: { mode }` from JSON response so visitors see the normal confirmation with no dry-run leak)
  - `src/lib/site.ts` (auto-resolve `siteUrl`: `NEXT_PUBLIC_SITE_URL` → `VERCEL_PROJECT_PRODUCTION_URL` → `VERCEL_URL` → `http://localhost:3000`)
  - `next.config.ts` (added `poweredByHeader: false` and standard security headers: `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`)
  - Deleted unused `public/images/profile.png`
  - `PROJECT_LOG.md`, `ARCHITECTURE.md`
- **Key Decisions:**
  - Enabled seamless Resend-free contact submissions per user request so deployed visitors experience the full validated, rate-limited flow without receiving a `500` error before Resend is configured.
  - Added Vercel system URL fallbacks so canonical tags, Open Graph URLs, `robots.txt`, `sitemap.xml`, and JSON-LD work immediately on Vercel without requiring manual env setup first.
- **Verification:**
  - `npx tsc --noEmit` — exit 0
  - `npm run lint` — exit 0 (no warnings)
  - `npm run build` — exit 0 (all 15 static/SSG/dynamic routes compiled cleanly)
  - Production smoke test (`next start --port 3001`): `GET /` → `200` with security headers and no `X-Powered-By`; valid `POST /api/contact` without Resend keys → `200` `{ ok: true, message: "Thanks for reaching out! Your message has been sent." }`; invalid payload → `422 VALIDATION_ERROR`.
- **Status:** `Working`

### 2026-12-28 — Generate distinct minimalist logos for all 3 projects
- **Files Changed:**
  - `public/images/projects/confix.jpg`, `dargah.jpg`, `ai-sentinel.jpg` (created `1344×756` 16:9 dark-minimal geometric logo covers)
  - Deleted old placeholder PNGs: `public/images/projects/confix.png`, `dargah.png`, `ai-sentinel.png`
  - `src/data/portfolio.ts` (updated cover `src` to `.jpg`, `width: 1344`, `height: 756`, and descriptive `alt` text)
  - `PROJECT_LOG.md`, `ARCHITECTURE.md`
- **Key Decisions:**
  - Designed 3 visually distinct geometric emblems harmonized with the `#111113` dark-minimal surface: Confix (emerald interlocking hexagonal "C" on faint blueprint grid), Dargah (electric-blue architectural portal arch framing smart-city pillars & network nodes), AI-Sentinel (violet-indigo angular diamond-shield with sentinel eye & coral-red sensor dot).
  - Kept all 3 marks text-free so card titles never clash with embedded typography.
- **Verification:**
  - `npx tsc --noEmit` — exit 0
  - `npm run lint` — exit 0 (no warnings)
- **Status:** `Working`

### 2026-12-28 — Update Confix GitHub repository URL
- **Files Changed:**
  - `src/data/portfolio.ts` (updated `projects[0].links.repo` for Confix from `https://github.com/ace-az/Confix` to `https://github.com/elcanaIiyev/Confix`)
  - `PROJECT_LOG.md`
- **Key Decisions:**
  - Pointed Confix repository link to Elcan's personal GitHub fork/repo verbatim (`elcanaIiyev` with capital `I`).
- **Verification:**
  - `npx tsc --noEmit` — exit 0
  - `npm run lint` — exit 0 (no warnings)
- **Status:** `Working`

### 2026-12-28 — Hide Career/Experience section for now
- **Files Changed:**
  - `src/data/portfolio.ts` (cleared placeholder `experience: []` and removed `#experience` from `site.navigation`)
  - `src/app/page.tsx` (conditionally render `<Experience>` + `<Divider>` only when `experience.length > 0`)
  - `PROJECT_LOG.md`
- **Key Decisions:**
  - Kept `src/components/sections/Experience.tsx` intact so adding entries back to `portfolio.experience` (and the nav item) re-enables the section immediately without rewriting UI.
  - Confirmed `public/resume.pdf` already serves `Elcan_Aliyev_Resume 2.pdf` and zero `[PLACEHOLDER]` strings remain in `src/data/portfolio.ts`.
- **Verification:**
  - `npx tsc --noEmit` — exit 0
  - `npm run lint` — exit 0 (no warnings)
  - `Select-String src/data/portfolio.ts PLACEHOLDER` — 0 matches
- **Status:** `Working`

### 2026-12-28 — Sync portfolio & public/resume.pdf with Elcan_Aliyev_Resume 2.pdf
- **Files Changed:**
  - `src/types/portfolio.ts` (`Certification.date?`, `Certification.category?`, `Certification.description?`)
  - `src/components/sections/Education.tsx` (render optional certification category/date badge and description)
  - `src/data/portfolio.ts` (added Holberton CS Certificate & IELTS Academic 7.5 C1; updated Holberton to `2025–2026 (Graduated)`; added `German (A2)`; updated Confix to `AZCON x Holberton Hackathon`; ordered projects `Confix` → `Dargah` → `AI-Sentinel`)
  - `public/resume.pdf` (replaced placeholder with `Elcan_Aliyev_Resume 2.pdf`)
  - `PROJECT_LOG.md`
- **Key Decisions:**
  - Made `Certification.date` optional and added `category`/`description` so certificates match the CV faithfully without inventing dates.
  - Kept the user's custom tagline/summary intact (including game dev) and left `experience` placeholders intact rather than deleting the section without confirmation.
- **Verification:**
  - `npx tsc --noEmit` — exit 0
  - `npm run lint` — exit 0 (no warnings)
- **Status:** `Working`

### 2026-12-28 — Architecture case studies, Command Palette/Terminal, cached GitHub widget & polish
- **Files Changed:**
  - Dependencies: `package.json`, `package-lock.json` (installed `@vercel/analytics@2.0.1`)
  - Types & data: `src/types/portfolio.ts` (`ArchitectureNode`, `ProjectArchitecture`, `StackDecision`, new `IconName` entries), `src/data/portfolio.ts` (architecture flows & stack trade-offs for Confix, AI-Sentinel, and Dargah)
  - Project case studies & OG cards: `src/components/projects/ArchitectureDiagram.tsx`, `src/app/projects/[slug]/page.tsx`, `src/app/projects/[slug]/opengraph-image.tsx`
  - Interactive nav & palette leaves: `src/components/layout/CommandPalette.tsx`, `src/components/layout/ActiveNavLinks.tsx`, `src/components/layout/Header.tsx`, `src/components/ui/Icon.tsx`
  - Live cached GitHub widget: `src/lib/github.ts` (`import "server-only"`, `"use cache"`, `cacheLife("hours")`, Zod-validated), `src/components/sections/GitHubActivity.tsx`, `src/app/page.tsx`
  - Hero atmosphere, JSON-LD & analytics: `src/app/globals.css` (`.hero-atmosphere`, `prefers-reduced-motion`-gated `.animate-fade-up`), `src/components/sections/Hero.tsx`, `src/lib/jsonld.ts`, `src/app/layout.tsx`
  - Env & docs: `.env.example` (added optional server-only `GITHUB_TOKEN`), `PROJECT_LOG.md`, `ARCHITECTURE.md`
- **Key Decisions:**
  - Kept `Header.tsx` as a Server Component and mounted exactly ONE `CommandPalette` client leaf across all breakpoints so `Ctrl+K`/`⌘K` never registers duplicate global listeners. Terminal shell prompt and all palette/terminal output derive strictly from `portfolio.ts` props.
  - Removed explicit `openGraph.images`/`twitter.images` in `src/app/projects/[slug]/page.tsx` so Next.js 16 automatically attaches the statically generated per-project `opengraph-image.tsx` cards (`● /projects/{slug}/opengraph-image`).
  - Cached GitHub repository fetch (`"use cache"` + `cacheLife("hours")`) keeps `/` prerendered as `○ Static (1h / 1d)` with zero client-side API keys and graceful fallback if GitHub is unreachable or rate-limited.
  - Added `@vercel/analytics/next` (`<Analytics />`, cookie-free) and schema.org `Person` JSON-LD (escaping `<` as `\u003c`) in `src/app/layout.tsx`.
  - `.hero-atmosphere` uses existing `--accent-soft` and `--border` tokens only, with zero inline styles.
- **Verification:**
  - `npx tsc --noEmit` — exit 0
  - `npm run lint` — exit 0 (no warnings)
  - `npm run build` — exit 0 (15 static pages/assets, including `○ /` `1h/1d`, `○ /projects/{confix,ai-sentinel,dargah}`, `● /projects/{confix,ai-sentinel,dargah}/opengraph-image`)
  - Built HTML checks confirmed `application/ld+json`, `Recent GitHub Repositories`, `hero-atmosphere`, `⌘K`, `System Architecture`, and `Why This Stack`; zero `style={` in UI components.
- **Status:** `Working`

### 2026-12-28 — Put Confix first with prominent GitHub CTA button
- **Files Changed:**
  - `src/data/portfolio.ts` (moved `confix` to first position in `projects` and added `links.repo: "https://github.com/ace-az/Confix"`)
  - `src/components/sections/Projects.tsx` (rendered `repo`/`live` links as prominent `Button` CTAs with GitHub + external-link icons)
  - `src/app/projects/[slug]/page.tsx` (updated GitHub CTA button to primary `View on GitHub ↗` when no `live` link exists)
  - `PROJECT_LOG.md`
- **Key Decisions:**
  - Normalized `https://github.com/ace-az/Confix.git` to `https://github.com/ace-az/Confix` for direct browser navigation without an extra `.git` redirect.
  - Made `View on GitHub ↗` a primary accent `Button` when a project has a repo link without a live demo so visitors immediately see it is clickable.
  - Per user instruction, no further details from the CV will be used.
- **Verification:**
  - `npx tsc --noEmit` — exit 0
  - `npm run lint` — exit 0 (no warnings)
- **Status:** `Working`

### 2026-12-28 — Populate projects, skills, and education from resume PDF
- **Files Changed:**
  - `src/types/portfolio.ts` (`Project.category?: string`, `Project.year?: string`)
  - `src/data/portfolio.ts` (added `ai-sentinel`, `dargah`, `confix` projects; 4 skill groups; 2 education entries; cleared placeholder certifications)
  - `src/components/sections/Projects.tsx` (3-column `lg:grid-cols-3` grid + `category`/`year` meta label)
  - `src/components/sections/Skills.tsx` (2×2 grid when 4 skill groups exist)
  - `src/components/sections/Education.tsx` (section title shows `"Education"` when `certifications` is empty)
  - `src/app/projects/[slug]/page.tsx` (conditional `category · year · role` header line)
  - `public/images/projects/ai-sentinel.png`, `dargah.png`, `confix.png` (created dark-minimal placeholder PNGs); removed `placeholder-project-one.png`, `placeholder-project-two.png`
  - `PROJECT_LOG.md`, `ARCHITECTURE.md`
- **Key Decisions:**
  - Added only verified details from `Elcan_Aliyev_Resume.pdf` (no invented repo/live URLs, years, or certifications).
  - Resume PDF contained no certifications section, so `certifications` was set to `[]` rather than inventing items; populated `education` with Baku State University | SABAH and Holberton School Azerbaijan.
  - Did not auto-copy `Elcan_Aliyev_Resume.pdf` into `public/resume.pdf` (contains phone number and user previously said they will add the resume PDF later) and left `experience` untouched until confirmed.
  - Made `Project.year` optional and added `Project.category` so hackathon track tags (`AI & Security`, `Full-Stack & AI`, `SaaS Architecture`) render cleanly without fake dates.
- **Verification:**
  - `npx tsc --noEmit` — exit 0
  - `npm run lint` — exit 0 (no warnings)
  - `npm run build` — exit 0 (all 12 routes/assets generated cleanly: `○ /projects/ai-sentinel`, `○ /projects/dargah`, `○ /projects/confix`, `○ /sitemap.xml`)
- **Status:** `Working`

### 2026-12-27 — Audit fixes, Elcan Aliyev profile update & localhost launch
- **Files Changed:**
  - `src/types/portfolio.ts`, `src/types/api.ts`
  - `src/data/portfolio.ts`
  - `src/components/sections/Hero.tsx`, `src/components/sections/About.tsx`, `src/components/sections/Contact.tsx`
  - `src/components/contact/ContactForm.tsx`, `src/components/layout/MobileNavToggle.tsx`
  - `src/app/page.tsx`, `src/app/opengraph-image.tsx`, `src/app/projects/[slug]/page.tsx`, `src/app/api/contact/route.ts`
  - `PROJECT_LOG.md`, `ARCHITECTURE.md`
- **Key Decisions:**
  - Made `Profile.role` and `Profile.avatar` optional so omitting them produces clean UI (no dangling `·` in `Hero.tsx`, single-column `About.tsx`, graceful eyebrow fallback in `opengraph-image.tsx`). Constrained future `About` avatar to `max-w-56` on mobile to prevent upscaling.
  - Updated `src/data/portfolio.ts` with Elcan Aliyev's name, location (`Baku, Azerbaijan`), tagline, summary (Systems Engineer/Admin + Software Engineering + Game Dev), email (`elcanaliyevinfo@gmail.com`), GitHub (`https://github.com/elcanaIiyev/`), LinkedIn (`https://www.linkedin.com/in/elcan-aliyev`), and updated SEO metadata.
  - Added per-project `openGraph.images` and `twitter` metadata in `src/app/projects/[slug]/page.tsx` and replaced deprecated Next.js 16 `priority` prop with `preload` on `<Image>`.
  - Moved `contactIntro` copy out of `Contact.tsx` JSX into `portfolio.site.contactIntro`.
  - Hardened `POST /api/contact` with a 16 KB `Content-Length` check (`413 PAYLOAD_TOO_LARGE`), hardened `ContactForm.tsx` against non-JSON error responses, and added click-outside close to `MobileNavToggle.tsx`.
  - Recorded the full remaining-to-fill checklist in the Handoff State above (`role`, `avatar`, `resume.pdf`, `skills`, `projects`, `experience`, `education`, `certifications`, Resend `.env.local`).
- **Verification:**
  - `npx tsc --noEmit` — exit 0
  - `npm run lint` — exit 0 (no warnings)
  - `npm run build` — exit 0 (all 11 static pages/assets generated cleanly)
- **Status:** `Working`

### 2026-12-27 — Complete Phase 2 metadata/error routes, Phase 3 sections, and Phase 4 Contact Form API
- **Files Changed:**
  - Dependencies: `package.json`, `package-lock.json` (installed `resend@6.51.2`)
  - Placeholder assets: `public/images/profile.png`, `public/images/projects/placeholder-project-one.png`, `public/images/projects/placeholder-project-two.png`, `public/resume.pdf`; updated image paths in `src/data/portfolio.ts`
  - Phase 2 routes: `src/app/not-found.tsx`, `src/app/error.tsx`, `src/app/robots.ts`, `src/app/sitemap.ts`, `src/app/opengraph-image.tsx`
  - Phase 3 UI primitives: `src/components/ui/Section.tsx`, `src/components/ui/Heading.tsx`, `src/components/ui/Text.tsx`, `src/components/ui/Card.tsx`, `src/components/ui/Badge.tsx`, `src/components/ui/TextLink.tsx`, `src/components/ui/Divider.tsx`, `src/components/ui/TimelineItem.tsx`, `src/components/ui/FormField.tsx`
  - Phase 3 sections & routes: `src/components/sections/Hero.tsx`, `src/components/sections/About.tsx`, `src/components/sections/Skills.tsx`, `src/components/sections/Projects.tsx`, `src/components/sections/Experience.tsx`, `src/components/sections/Education.tsx`, `src/components/sections/Contact.tsx`, `src/app/projects/[slug]/page.tsx`, `src/app/page.tsx`
  - Phase 4 backend & client leaf: `src/types/api.ts`, `src/lib/validation/contact.ts`, `src/lib/env.ts`, `src/lib/rate-limit.ts`, `src/lib/email.ts`, `src/app/api/contact/route.ts`, `src/components/contact/ContactForm.tsx`
  - Removed obsolete markers: `src/app/api/.gitkeep`, `src/components/sections/.gitkeep`
  - Updated docs: `PROJECT_LOG.md`, `ARCHITECTURE.md`
- **Key Decisions:**
  - Switched contact backend from the previously planned Server Action to the requested Route Handler (`POST /api/contact` at `src/app/api/contact/route.ts`) returning structured JSON `ApiResponse` payloads and real HTTP status codes (`200`, `400`, `422`, `429` with `Retry-After`, `500`).
  - Abuse protection combines a hidden honeypot field (`company`), a 2.5s minimum form-fill timer (`startedAt`, captured in `useEffect` so `Date.now()` never runs during SSR/prerender), and an in-memory sliding-window per-IP rate limiter (`5 req / 10 min`) behind a swappable `RateLimiter` interface.
  - Email delivery (`src/lib/email.ts`, `import "server-only"`) validates Resend env vars lazily via `src/lib/env.ts` so builds succeed before `.env.local` is populated. In `development`, missing Resend vars trigger a console-logged dry-run (`200`, `mode: "dry-run"`); in `production`, missing vars return `500` (`EMAIL_NOT_CONFIGURED`) so delivery is never silently faked.
  - `src/app/error.tsx` uses Next.js 16.5.3's `retry()` prop (`{ error: unknown; retry: () => void }`) per bundled `error.md`.
  - `src/app/sitemap.ts` uses `"use cache"` + `cacheLife("max")` per bundled `sitemap.md` so it prerenders cleanly as static (`○ /sitemap.xml`) under Cache Components.
  - `src/app/projects/[slug]/page.tsx` omits `dynamicParams` (unsupported under Cache Components per `migrating-to-cache-components.md`), prerenders all known slugs via `generateStaticParams`, and calls `notFound()` for unknown slugs.
  - Generated minimal dark-minimal placeholder PNGs and a 1-page placeholder `public/resume.pdf` so `next/image` and resume download links return `200` with zero 404s until real assets are provided.
- **Verification:**
  - `npx tsc --noEmit` — exit 0
  - `npm run lint` — exit 0 (no warnings)
  - `npm run build` — exit 0 (`○ /`, `○ /_not-found`, `ƒ /api/contact`, `○ /opengraph-image`, `○ /projects/placeholder-project-one`, `○ /projects/placeholder-project-two`, `◐ /projects/[slug]`, `○ /robots.txt`, `○ /sitemap.xml`)
  - Local endpoint tests (`next dev` on `:3001`): malformed JSON → `400 INVALID_JSON`; invalid fields → `422 VALIDATION_ERROR` with `fieldErrors`; honeypot filled → `200` silent accept; too-fast submission → `200` silent accept; valid submission → `200` (`mode: "dry-run"`); 6th request from same IP → `429 RATE_LIMITED` + `Retry-After: 600`; GET `/`, `/projects/placeholder-project-one`, `/robots.txt`, `/sitemap.xml`, `/opengraph-image`, `/resume.pdf` → `200`.
  - Production smoke test (`next start` on `:3001`): valid submission without `.env.local` → `500 EMAIL_NOT_CONFIGURED`; invalid fields → `422 VALIDATION_ERROR`.
  - Token hygiene: zero `style={}` or raw hex colors in UI components (only `themeColor` in `src/lib/site.ts`, Satori OG tokens in `opengraph-image.tsx`, and HTML email template in `src/lib/email.ts`); zero `NEXT_PUBLIC_` outside `src/lib/site.ts`.
- **Status:** `Working` (browser visual/responsive QA and real Resend `.env.local` delivery test pending)

### 2026-12-27 — Scaffold Next.js 16.5.3 foundation & base responsive shell
- **Files Changed:**
  - Scaffolded root config & boilerplate: `package.json`, `package-lock.json`, `tsconfig.json`, `next.config.ts`, `eslint.config.mjs`, `.gitignore`, `next-env.d.ts`, `src/app/favicon.ico`, `README.md` (kept), `AGENTS.md` (kept)
  - Deleted unused template SVGs: `public/file.svg`, `public/globe.svg`, `public/next.svg`, `public/vercel.svg`, `public/window.svg`
  - Created folders/markers: `src/app/api/.gitkeep`, `src/components/sections/.gitkeep`
  - Created env template: `.env.example`
  - Created/replaced app files: `src/app/globals.css`, `src/app/layout.tsx`, `src/app/page.tsx`
  - Created types & data: `src/types/portfolio.ts`, `src/data/portfolio.ts`
  - Created lib helpers: `src/lib/fonts.ts`, `src/lib/utils.ts`, `src/lib/site.ts`, `src/lib/date.ts`, `src/lib/projects.ts`
  - Created UI primitives: `src/components/ui/Container.tsx`, `src/components/ui/Icon.tsx`, `src/components/ui/Button.tsx`
  - Created layout shell: `src/components/layout/SkipLink.tsx`, `src/components/layout/Header.tsx`, `src/components/layout/MobileNavToggle.tsx`, `src/components/layout/Footer.tsx`
  - Updated docs: `PROJECT_LOG.md`, `ARCHITECTURE.md`, `DESIGN_SYSTEM.md`
- **Key Decisions:**
  - Scaffolded into a temporary subfolder (`portfolio-scaffold`) and moved files up because `create-next-app` refuses non-empty directories containing the existing `.md` files.
  - Kept official Next.js 16.5.3 template defaults: `cacheComponents: true`, `partialPrefetching: true`, `@tailwindcss/turbopack` CSS loader in `next.config.ts` (no `postcss.config.mjs`), and ESLint 10 flat config.
  - Read bundled `node_modules/next/dist/docs/` (`cacheComponents`, `use-cache`, `partialPrefetching`, `cacheLife`, `fonts`, `generate-viewport`, `generate-metadata`, `link`, `migrating-to-cache-components`) before writing Next.js code.
  - Footer current year uses `getCurrentYear()` in `src/lib/date.ts` with `"use cache"` and `cacheLife("days")` so `/` stays prerendered (`○ Static`) under Cache Components without synchronous IO errors.
  - Renamed Tailwind token `--color-base` to `--color-canvas` (`bg-canvas`) to avoid colliding with Tailwind's `text-base` font-size utility, and added `--color-*: initial;` to disable the default Tailwind color palette.
  - Extended `tailwind-merge` in `src/lib/utils.ts` with custom `font-size` (`display`, `h1`, `h2`, `h3`, `body-lg`, `body`) and `shadow` (`glow`) class groups so utilities like `text-h2 text-primary` do not cancel each other.
  - Desktop nav breakpoint set to `lg` (1024px) rather than `md` (768px) because 6 nav links + site name + Resume button need horizontal room.
  - `Project.year` typed as `string` to cleanly accept `[PLACEHOLDER] YYYY` values.
  - `src/app/api/` created and reserved empty (`.gitkeep`) since v1 contact submission uses a Server Action in Phase 4; `src/lib/env.ts` and other Phase 4 files deferred to Phase 4.
  - Added `!.env.example` right after `.env*` in `.gitignore` so `.env.example` stays committable.
  - Added `noUncheckedIndexedAccess: true` in `tsconfig.json` and `"typecheck": "tsc --noEmit"` in `package.json`.
  - Note: `eslint-plugin-import`, `eslint-plugin-jsx-a11y`, and `eslint-plugin-react` inside `eslint-config-next@16.5.3` logged peer-dependency override warnings for ESLint 10 during `npm install`, though `npm run lint` exits 0 cleanly.
- **Verification:**
  - `npx tsc --noEmit` — exit 0
  - `npm run lint` — exit 0 (no warnings)
  - `npm run build` — exit 0 (`○ /` Static `1d/1w`, `○ /_not-found` Static `1d/1w`, compiled in 3.1s)
  - HTML check on `.next/server/app/index.html` — `main-content`, `[PLACEHOLDER]`, `og:title`, `theme-color` all present
  - `git check-ignore -v .env.example` — negated by `.gitignore:35:!.env.example` (not ignored)
  - Token hygiene — no `style={}`, no raw hex outside `globals.css` and `themeColor` in `src/lib/site.ts`, no `NEXT_PUBLIC_` outside `src/lib/site.ts`
- **Status:** `Working` (visual and responsive QA in a browser is still pending)

### 2026-12-27 — Finalize blueprints from user scope answers
- **Files Changed:**
  - `DESIGN_SYSTEM.md` (template → finalized v1)
  - `ARCHITECTURE.md` (template → finalized v1)
  - `PROJECT_LOG.md` (handoff state + checklist updated)
- **Key Decisions:**
  - **Theme:** Dark minimal, dark-only (no theme toggle). Accent electric blue `#4F8CFF`, fonts Geist + Geist Mono — both assistant defaults, contrast-checked to WCAG AA.
  - **Sections:** Hero → About → Skills → Projects → Experience → Education & Certifications → Contact; plus `/projects/[slug]` SSG detail pages and resume download (`public/resume.pdf`).
  - **Backend:** Contact form via **Server Action** (not Route Handler), Zod-validated, Resend email delivery, in-memory rate limiter behind a swappable interface, honeypot + min-time spam checks. `src/app/api/` not created in v1.
  - **Out of scope (v1):** database, view counter, admin/CMS, auth, blog, testimonials, newsletter.
  - Added `Education` / `Certification` types to the content model; added `lib/projects.ts` data access layer.
- **Verification:** N/A — docs only.
- **Status:** `Working`

### 2026-12-27 — Initialize project documentation
- **Files Changed:**
  - `PROJECT_LOG.md` (created)
  - `ARCHITECTURE.md` (created)
  - `DESIGN_SYSTEM.md` (created)
- **Key Decisions:**
  - Docs written **before** scaffolding so the scaffold follows the blueprint rather than the reverse.
  - Stack locked in: Next.js 16 App Router, strict TypeScript, Tailwind CSS (v4, CSS-first config), Zod, ESLint 9 flat config.
  - Design tokens defined as semantic CSS variables, mapped into Tailwind via `@theme` so utilities use tokens instead of arbitrary colors.
  - Visual theme, section list and backend scope left as `[PLACEHOLDER]` pending user input.
- **Verification:** N/A — no code or `package.json` exists yet (`tsc` / `lint` / `build` start in Phase 1).
- **Status:** `Working`
