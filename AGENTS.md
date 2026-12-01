# AGENTS.md

Loop: the website for an AI studio that designs, builds and brands. Next.js 16
(App Router), React 19, TypeScript, Tailwind v4, Motion (LazyMotion), Lenis.
Brand line: **Minimal by design. Smart by content.** The code should follow
it too.

## Commands

```bash
pnpm dev             # local server
pnpm lint            # ESLint (must pass)
pnpm typecheck       # tsc --noEmit (must pass)
pnpm format          # Prettier + Tailwind class sorting
pnpm build           # run before calling routing/metadata work done
```

Use pnpm (pnpm-lock.yaml is the source of truth). Don't add dependencies
without asking.

## Where things live

- Contentful: **editorial content** (pages, sections, projects, services…).
  The model is code in `contentful/migrations/`; read it through the typed
  queries in `lib/content.ts`. Change the model only with a new migration.
- `config/`: **site settings and interface copy** (site, nav, ui, home,
  sections, projects, contact, legal). Never hardcode copy, links, emails or
  stats in components.
- `components/ui/`: primitives (Button, Container, Section, SectionLabel, Tag,
  Stat, Skeleton, Logo…). `card` and `hairline-grid` utilities live in `globals.css`.
- `components/motion/`: Reveal, SplitText, Magnetic, Cursor, Counter.
- `components/sections/`: page sections, which are built from the primitives above.
- `lib/brand.ts`: the only source of logo geometry. `lib/utils.ts` → `cn()`,
  `pad()`. `lib/motion.ts` → easing and reduced-motion helpers. Hooks are
  `lib/use-*.ts`.
- `app/globals.css`: brand tokens, type scale, motion keyframes.
- `BRAND.md`: the brand spec (logo, color, type, motion, voice). Read it
  before any visual or copy change.

## Brand rules (non-negotiable)

These rules apply `BRAND.md` to the code.

- **Colors:** use only the semantic tokens (`bg-background`, `text-foreground`,
  `text-muted`, `text-dim`, `text-accent`, `border-border`, `bg-surface`…).
  No raw hex or arbitrary color values. Raw `ink`/`paper`/`signal` are only
  for elements that should look the same in both themes.
- **Signal orange is scarce.** Use it for the dot, full stops, primary buttons,
  the cursor, and things that move or can be clicked. Orange text uses
  `text-accent`, which switches to Signal Deep on Paper for contrast.
- **Type:** Geist and Geist Mono only. Headings use `display-*` utilities,
  labels use `label`. No new fonts, no serif, no ad-hoc font sizes.
- **Headlines** are two-tone (`SplitText` segments with `tone: "dim"`) and end
  on the Signal stop (`stop` prop or `<span className="stop" />`).
- **Logo:** render only through `<Wordmark />` / `<Mark />`. Never redraw,
  stretch or recolor it outside the theme tokens.
- **Sections** open with `<SectionLabel />` and sit inside `<Container />`.
- **Copy** follows the voice section of `BRAND.md` and lives in Contentful
  (content) or `config/` (interface copy).

## Motion

- Use Motion only via `m` components (the `LazyMotion strict` provider is
  already in place). No GSAP, Three.js or other animation libraries.
- Use `Reveal` / `SplitText` or CSS for entrances. Keep Motion for SVG draws
  and scroll-linked values.
- Respect `prefers-reduced-motion`, and keep content visible without JS (hidden
  states only under `@media (scripting: enabled)`).

## Code standards

- **DRY:** search before you write. Extend an existing primitive, config entry
  or utility instead of duplicating it. Write a repeated pattern down once
  (a component, a variant map, or a `config/` entry).
- **Minimal:** write the smallest change that solves the task. Don't add
  speculative props, options, abstractions or files. Delete dead code; don't
  comment it out.
- **Readable:** use clear names over clever code, early returns, and small
  components. Keep one component per file, with named exports and kebab-case
  filenames.
- **Server first:** add `"use client"` only to the leaf that needs state,
  effects or browser APIs.
- **Types:** use strict TS and no `any`. Use `import type` / inline `type`
  imports and derive types from config (`typeof x`) rather than restating them.
- **Styling:** use Tailwind utilities and merge them with `cn()`. Use variant
  maps (`Record<Variant, string>`) instead of ternary chains. Add no CSS
  modules or inline styles except CSS variables.
- **Comments:** write a one-line JSDoc on exported components and explain _why_
  in comments, never _what_.
- **Accessibility:** use semantic HTML, label every control, use `aria-hidden`
  on decorative SVGs, keep visible focus states, and meet AA contrast.
- **Performance:** use `next/image` and `next/font`, ship no layout shift, and
  keep client JS small.

## Workflow

- Run `pnpm lint && pnpm typecheck` before you finish. Fix the issues;
  don't suppress rules.
- Use Conventional Commits (`feat(home): …`, `fix(logo): …`), enforced by
  commitlint. Work on `dev` and open PRs into `main`.
- When you change brand tokens, update `BRAND.md` in the same change. When you
  change the structure, update `README.md`.
