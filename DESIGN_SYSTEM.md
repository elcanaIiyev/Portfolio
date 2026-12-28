# DESIGN_SYSTEM.md

> Single source of visual truth. **No arbitrary one-off colors, magic numbers, or inline styles.**
> Every color, font, spacing and radius used in components must come from the tokens below.
>
> **Status: FINALIZED (v1)** — Dark minimal theme. Values marked *(default)* were chosen by the assistant and can be swapped by editing this file + `globals.css` only.

---

## 1. Theme Direction

| Field | Value |
| --- | --- |
| Style / mood | **Dark minimal** — near-black base, generous whitespace, one vivid accent, clean sans-serif |
| Color mode | **Dark only** (no theme toggle). `color-scheme: dark` set on `<html>` |
| Accent | **Electric blue `#4F8CFF`** *(default — swap freely)* |
| Motion | Subtle, purposeful; disabled under `prefers-reduced-motion` |

---

## 2. Color Tokens (Semantic CSS Variables)

Defined in `src/app/globals.css` on `:root`. Components reference **semantic** names only — never raw hex values.

| Token | Role | Value |
| --- | --- | --- |
| `--bg-base` | Page background | `#0A0A0B` |
| `--bg-surface` | Cards, panels, header | `#111113` |
| `--bg-elevated` | Hover / raised surfaces, inputs | `#18181B` |
| `--text-primary` | Headings, body | `#EDEDEF` |
| `--text-secondary` | Supporting text | `#A1A1AA` |
| `--text-muted` | Captions, meta, placeholders | `#8B8B94` |
| `--accent` | Links, primary buttons, highlights | `#4F8CFF` |
| `--accent-hover` | Hover/active accent | `#7AA8FF` |
| `--accent-contrast` | Text on accent backgrounds | `#0A0A0B` |
| `--accent-soft` | Tinted accent backgrounds (badges, glows) | `rgb(79 140 255 / 0.12)` |
| `--border` | Dividers, card outlines | `#27272A` |
| `--border-strong` | Hovered card outlines, input focus border | `#3F3F46` |
| `--focus-ring` | Keyboard focus outline | `#7AA8FF` |
| `--success` | Form success state | `#34D399` |
| `--danger` | Form error state | `#F87171` |

**Contrast check (WCAG AA ≥ 4.5:1 on `--bg-base`):**
`--text-primary` ≈ 17:1 · `--text-secondary` ≈ 7.8:1 · `--text-muted` ≈ 5.8:1 · `--accent` ≈ 6.1:1 · `--accent-contrast` on `--accent` ≈ 6.1:1 ✅

### Implementation Pattern (Tailwind v4)

```css
/* src/app/globals.css */
@import "tailwindcss";

:root {
  color-scheme: dark;

  --bg-base: #0a0a0b;
  --bg-surface: #111113;
  --bg-elevated: #18181b;
  --text-primary: #ededef;
  --text-secondary: #a1a1aa;
  --text-muted: #8b8b94;
  --accent: #4f8cff;
  --accent-hover: #7aa8ff;
  --accent-contrast: #0a0a0b;
  --accent-soft: rgb(79 140 255 / 0.12);
  --border: #27272a;
  --border-strong: #3f3f46;
  --focus-ring: #7aa8ff;
  --success: #34d399;
  --danger: #f87171;

  --header-height: 4rem;
}

/* Expose tokens as Tailwind utilities: bg-canvas, bg-surface, text-primary, text-accent, border-border…
 * Note: --color-canvas (not --color-base) avoids colliding with Tailwind's text-base font-size utility.
 * --color-*: initial resets Tailwind's default palette so only semantic tokens exist.
 */
@theme inline {
  --color-*: initial;
  --color-canvas: var(--bg-base);
  --color-surface: var(--bg-surface);
  --color-elevated: var(--bg-elevated);
  --color-primary: var(--text-primary);
  --color-secondary: var(--text-secondary);
  --color-muted: var(--text-muted);
  --color-accent: var(--accent);
  --color-accent-hover: var(--accent-hover);
  --color-accent-contrast: var(--accent-contrast);
  --color-accent-soft: var(--accent-soft);
  --color-border: var(--border);
  --color-border-strong: var(--border-strong);
  --color-focus: var(--focus-ring);
  --color-success: var(--success);
  --color-danger: var(--danger);

  --font-sans: var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif;
  --font-mono: var(--font-geist-mono), ui-monospace, monospace;

  --text-display: clamp(2.5rem, 6vw, 4.5rem);
  --text-display--line-height: 1.05;
  --text-display--font-weight: 700;
  --text-h1: clamp(2rem, 4vw, 3rem);
  --text-h1--line-height: 1.1;
  --text-h1--font-weight: 700;
  --text-h2: clamp(1.5rem, 3vw, 2.25rem);
  --text-h2--line-height: 1.2;
  --text-h2--font-weight: 600;
  --text-h3: 1.25rem;
  --text-h3--line-height: 1.3;
  --text-h3--font-weight: 600;
  --text-body-lg: 1.125rem;
  --text-body-lg--line-height: 1.7;
  --text-body: 1rem;
  --text-body--line-height: 1.65;

  --radius-sm: 0.375rem;
  --radius-md: 0.75rem;
  --radius-lg: 1.25rem;

  --shadow-sm: 0 1px 2px rgb(0 0 0 / 0.4);
  --shadow-glow: 0 0 0 1px var(--border-strong), 0 8px 32px -8px var(--accent-soft);

  --ease-out-soft: cubic-bezier(0.2, 0.8, 0.2, 1);
}
```

**Rule:** Tailwind arbitrary color values (`bg-[#123456]`, `text-[rgb(...)]`) and `style={{ ... }}` are **not allowed**. If a new color is needed, add a token here first.

---

## 3. Typography (`next/font`)

Fonts are declared once in `src/lib/fonts.ts` and attached as CSS variables on `<html>` in `app/layout.tsx`.

| Role | CSS variable | Font family | Weights | Source |
| --- | --- | --- | --- | --- |
| Headings + Body | `--font-geist-sans` | **Geist** *(default)* | 400, 500, 600, 700 (variable) | `next/font/google` |
| Code / meta / labels | `--font-geist-mono` | **Geist Mono** *(default)* | 400, 500 (variable) | `next/font/google` |

```ts
// src/lib/fonts.ts
import { Geist, Geist_Mono } from "next/font/google";

export const geistSans = Geist({ subsets: ["latin"], variable: "--font-geist-sans", display: "swap" });
export const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });
```

Headings use tight tracking (`tracking-tight`); small mono labels (section eyebrows, dates, tags) use `font-mono uppercase tracking-wider text-xs`.

### Type Scale (fluid, mobile → desktop)

| Token | Use | Size | Line height | Weight |
| --- | --- | --- | --- | --- |
| `text-display` | Hero name / headline | `clamp(2.5rem, 6vw, 4.5rem)` | 1.05 | 700 |
| `text-h1` | Page title (project detail) | `clamp(2rem, 4vw, 3rem)` | 1.1 | 700 |
| `text-h2` | Section heading | `clamp(1.5rem, 3vw, 2.25rem)` | 1.2 | 600 |
| `text-h3` | Card / item title | `1.25rem` | 1.3 | 600 |
| `text-body-lg` | Lead paragraphs | `1.125rem` | 1.7 | 400 |
| `text-body` | Default body | `1rem` | 1.65 | 400 |
| `text-sm` | Meta, captions | `0.875rem` | 1.5 | 400 |
| `text-xs` | Badges, eyebrows, labels | `0.75rem` | 1.4 | 500 |

Defined as custom `@theme` text tokens (`--text-display`, `--text-h1`, …) in `globals.css`. Max readable line length: `65ch` for body copy.

---

## 4. Spacing

Base unit **4px**, using Tailwind's default spacing scale (`1` = `0.25rem`). Use only the steps below for layout rhythm.

| Token | Tailwind | Value | Typical use |
| --- | --- | --- | --- |
| `space-1` | `1` | 4px | Icon gaps |
| `space-2` | `2` | 8px | Inline gaps, badge padding |
| `space-3` | `3` | 12px | Tight stacks |
| `space-4` | `4` | 16px | Default gap, card padding (mobile) |
| `space-6` | `6` | 24px | Card padding (desktop), grid gap |
| `space-8` | `8` | 32px | Group spacing |
| `space-12` | `12` | 48px | Heading → content |
| `space-16` | `16` | 64px | Section padding (mobile) |
| `space-24` | `24` | 96px | Section padding (desktop) |

### Layout Constants

| Token | Value | Use |
| --- | --- | --- |
| Container max width | `72rem` (1152px) → Tailwind `max-w-6xl` | `Container` |
| Container padding | `px-4` mobile → `px-8` ≥ `md` | Horizontal page padding |
| `--header-height` | `4rem` | Sticky header height / `scroll-mt-16` on section anchors |

### Radius & Elevation

| Token | Value | Use |
| --- | --- | --- |
| `--radius-sm` | `0.375rem` | Badges, inputs |
| `--radius-md` | `0.75rem` | Buttons, cards |
| `--radius-lg` | `1.25rem` | Large panels, images |
| `--radius-full` | `9999px` | Pills, avatars |
| `--shadow-sm` | `0 1px 2px rgb(0 0 0 / 0.4)` | Subtle card lift |
| `--shadow-glow` | `0 0 0 1px var(--border-strong), 0 8px 32px -8px var(--accent-soft)` | Interactive card hover |

Dark-theme note: depth comes mainly from **surface steps + borders**, not heavy shadows.

---

## 5. Breakpoints (Tailwind v4 defaults)

| Name | Min width | Target |
| --- | --- | --- |
| _(base)_ | 0 | Mobile (design mobile-first) |
| `sm` | 640px (40rem) | Large phones |
| `md` | 768px (48rem) | Tablets |
| `lg` | 1024px (64rem) | Laptops — nav switches to desktop layout, multi-column grids |
| `xl` | 1280px (80rem) | Desktops |
| `2xl` | 1536px (96rem) | Wide screens (container stays capped) |

Grid defaults: Projects `1 → 2 (md) → 3 (lg)` columns · Skills groups `1 → 2 (md) → 3 (lg)` · Education/Certs `1 → 2 (md)`.

---

## 6. Core UI Primitives (`src/components/ui/`)

All primitives are **Server Components**, content-agnostic, accept `className` (merged with `cn()`, which uses an extended `tailwind-merge` config registering the custom `display`/`h1`/`h2`/`h3`/`body-lg`/`body` font-size tokens and `glow` shadow token), and use tokens only.

| Primitive | Purpose | Key props / variants |
| --- | --- | --- |
| `Container` | Centers content, applies max width + horizontal padding | `as`, `className` |
| `Section` | Vertical rhythm + anchor `id` + `scroll-mt-16`, optional eyebrow + heading | `id`, `eyebrow?`, `title?`, `className` |
| `Heading` | Semantic heading with scale mapping | `level: 1–4`, `size: display \| h1 \| h2 \| h3` |
| `Text` | Body text | `size: lg \| base \| sm \| xs`, `tone: primary \| secondary \| muted` |
| `Button` | Action / link button (renders `<button>`, `next/link`, or `<a download>`) | `variant: primary \| secondary \| ghost`, `size: sm \| md \| lg`, `href?`, `download?` |
| `Card` | Surface container | `interactive?: boolean` (hover glow + focus ring) |
| `Badge` | Tech/skill tag | `variant: default \| accent \| outline` |
| `TextLink` | Inline link with accent + underline offset; external links get `target="_blank" rel="noopener noreferrer"` | `href`, `external?` |
| `Icon` | Inline SVG icon set (GitHub, LinkedIn, Mail, ExternalLink, Download, ArrowRight…), `aria-hidden` by default | `name`, `label?` |
| `Input` / `Textarea` / `Label` / `FieldError` | Form controls (used by client `ContactForm`) | `error?: string` |
| `Divider` | Horizontal rule using `--border` | — |
| `TimelineItem` | Shared row for Experience + Education (date rail, title, org, body) | `period`, `title`, `org`, `children` |

### Interaction States (apply to every interactive primitive)

| State | Treatment |
| --- | --- |
| Hover | `--accent-hover` or `--bg-elevated`; cards switch to `--border-strong` + `--shadow-glow`; `transition` 150–200ms |
| Focus-visible | 2px outline `--focus-ring`, 2px offset — **never remove** |
| Active | Slight scale (`0.98`) |
| Disabled | 50% opacity, `cursor-not-allowed`, no hover change |
| Pending (forms) | Disabled + label change ("Sending…"), `aria-busy="true"` |
| Error (forms) | `--danger` border + `FieldError` text linked via `aria-describedby` |

---

## 7. Motion & Accessibility

- Durations: `150ms` (micro), `250ms` (UI), `400ms` (section reveal). Easing: `cubic-bezier(0.2, 0.8, 0.2, 1)`.
- Wrap all non-essential animation in `motion-safe:` / respect `prefers-reduced-motion: reduce`.
- Images: meaningful `alt` text from the data layer; decorative images use `alt=""`.
- Provide a "Skip to content" link as the first focusable element.
- Tap targets ≥ 44×44px on mobile.
- Smooth scrolling for anchor nav only under `motion-safe`.
