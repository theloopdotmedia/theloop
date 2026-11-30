# Loop

> Minimal by design. Smart by content. Always in the loop.

Website for **Loop**, an AI studio that designs, builds and brands: agentic
systems, MCP servers, RAG, full-stack products, identity and websites.

Built with **Next.js 16** (App Router), **TypeScript**, **Tailwind CSS v4**,
**Motion** (LazyMotion) and **Lenis** for smooth scrolling.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Script                 | Description                                        |
| ---------------------- | -------------------------------------------------- |
| `npm run dev`          | Start the dev server                               |
| `npm run build`        | Production build                                   |
| `npm run start`        | Serve the production build                         |
| `npm run lint`         | Lint with ESLint                                   |
| `npm run lint:fix`     | Lint and auto-fix                                  |
| `npm run typecheck`    | Type-check without emitting                        |
| `npm run format`       | Format with Prettier                               |
| `npm run format:check` | Check formatting                                   |
| `npm run commit`       | Guided Conventional Commit (Commitizen)            |
| `npm run changelog`    | Append to `CHANGELOG.md` from Conventional Commits |

## Project structure

```
app/                     App Router routes
  layout.tsx             Root shell: fonts, metadata, JSON-LD, providers
  template.tsx           Page transition (Signal wipe on client navigation)
  page.tsx               Home
  work/ services/ about/ contact/
  api/contact/route.ts   Contact form endpoint
  sitemap.ts robots.ts opengraph-image.tsx
  globals.css            Brand tokens, type scale, motion keyframes
  icon.svg               Favicon (the mark on ink)
components/
  ui/                    Primitives: Button, Container, SectionLabel, Logo
                         (Wordmark, Mark), fields, Marquee, LiveClock,
                         CopyEmail, ProjectCover, ThemeToggle
  motion/                Reveal, SplitText, Magnetic, Cursor, Counter
  layout/                Header, MenuOverlay, Footer
  providers/             MotionProvider (LazyMotion), SmoothScroll (Lenis)
  sections/              Page sections; home/ holds the homepage
config/                  All copy and data: site, nav, services, projects,
                         studio (process, stats, FAQ…), contact
lib/                     brand.ts (logo geometry), use-in-view, cn
public/                  logo.svg, logo-light.svg
```

## Brand system (v2.1)

| Token       | Value     | Use                                   |
| ----------- | --------- | ------------------------------------- |
| Ink         | `#0A0A0B` | Dark background (default theme)       |
| Paper       | `#F1EFEA` | Light background                      |
| Signal      | `#FF4F1F` | The dot, full stops, buttons, cursor  |
| Signal Deep | `#C8370C` | Orange text on Paper (4.6:1 contrast) |

Semantic tokens (`bg-background`, `text-foreground`, `text-muted`, `text-dim`,
`text-accent`, `border-border`…) flip with the `.light` class on `<html>`.

- **Type:** Geist for everything, Geist Mono for labels (`label` utility).
  Display sizes are utilities: `display-xl`, `display-lg`, `display-md`,
  `display-sm`.
- **Headlines** are two-tone (`SplitText` segments with `tone: "dim"`) and end
  on the Signal stop (`stop` prop, or `<span className="stop" />`).
- **Logo:** the wordmark is outlined from Geist Medium, so the ring is the real
  "o". All geometry lives in `lib/brand.ts`; render it with `<Wordmark />` or
  `<Mark />` from `components/ui/logo.tsx` (`orbit` makes the dot ride the o,
  `draw` draws the ring in).
- **Motion:** draw, orbit, reveal. Everything respects
  `prefers-reduced-motion`, and reveal states are hidden only when scripting
  is enabled, so no-JS visitors see all content.

## Editing content

- **Services (three pillars)** → `config/services.ts`
- **Process, stats, principles, engagement models, FAQ** → `config/studio.ts`
- **Projects / case studies** → `config/projects.ts` (each item is a
  `/work/[slug]` page; set `featured: true` to surface on the home page)
- **Navigation** → `config/nav.ts`
- **Contact, socials, taglines, location, hero status** → `config/site.ts`
- **Form options** → `config/contact.ts`

## Code quality & automation

- **ESLint** — `next/core-web-vitals` + `next/typescript`, import sorting
  (`simple-import-sort`), no unused vars, consistent type imports.
- **Prettier** — with `prettier-plugin-tailwindcss`; integrated via
  `eslint-config-prettier` so the two don't fight.
- **EditorConfig** — consistent whitespace across editors.
- **Husky + lint-staged** — `pre-commit` runs lint + format on staged files;
  `commit-msg` enforces Conventional Commits via commitlint.
- **Commitizen** — `npm run commit` for guided commits.
- **conventional-changelog** — `npm run changelog` updates `CHANGELOG.md`.

Run `npm run prepare` once after install to enable Git hooks (npm runs this
automatically on `install`).

## Contact endpoint

`POST /api/contact` validates the payload (`config/contact.ts → ContactPayload`)
and acknowledges receipt. Wire it to an email provider, CRM, or Slack inside
`app/api/contact/route.ts` — the client and payload shape stay the same.
