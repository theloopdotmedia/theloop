# Loop

> Minimal by design. Smart by content. Always in the loop.

Portfolio and contact site for **Loop**, an AI studio that builds AI-powered
products, agentic systems, MCP servers, RAG architectures, and the branding
around them.

Built with **Next.js 16** (App Router) and **TypeScript**, styled with
**Tailwind CSS v4**.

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
  layout.tsx             Root shell: fonts, metadata, header, footer
  page.tsx               Home
  about/                 About page
  work/                  Work index + [slug] case studies
  contact/               Contact page
  api/contact/route.ts   Contact form endpoint
  globals.css            Tailwind v4 import + brand design tokens (@theme)
  icon.svg               App icon
components/
  ui/                    Primitives: Button, Card, Container, Section,
                         typography, form fields, Logo
  layout/                Header (client nav) and Footer
  sections/              Composed features: Hero, Services, SelectedWork,
                         WhyLoop, Cta, ProjectCard, PageHeader, ContactForm
config/                  Data + tokens: site, nav, services, projects, contact
lib/                     Small helpers (cn)
public/                  Static assets (logo.svg)
scripts/                 Tooling helpers
```

### Reusable components

The UI is built from small primitives that everything else composes:

- **`Container`** — centered max-width + responsive padding.
- **`Section` / `SectionHeader`** — consistent vertical rhythm and headers.
- **`Button`** — one component for CTAs and form actions; renders a Next
  `Link` when given `href`, otherwise a `<button>`.
- **`Card`** — bordered surface with an optional interactive hover state.
- **Typography** (`Display`, `Lead`, `Eyebrow`) — the type scale in one place.
- **Form fields** (`FieldWrap`, `Input`, `Textarea`, `Select`) — shared styling
  and labels for the contact form.
- **`Logo` / `LogoMark`** — the Loop symbol, drawn with `currentColor` so it
  recolors for light and dark surfaces.

Feature sections in `components/sections/` compose these primitives and pull
their content from `config/`, so copy, services, and projects can be edited in
one place without touching layout code.

## Design tokens

Brand colors, fonts, and radii live in `app/globals.css` under Tailwind v4's
`@theme`, exposed as utilities like `bg-beige`, `text-orange`, `font-display`.

| Token              | Value                 |
| ------------------ | --------------------- |
| Beige              | `#F5EEDA`             |
| Black              | `#111111`             |
| Orange (CTA)       | `#B45F4D`             |
| White              | `#FFFFFF`             |
| Surfaces / borders | `#161616` – `#333333` |

### Fonts

`next/font` loads **Manrope** (a free, geometric stand-in for **Aeonik**) into
the `--font-aeonik` slot and **Bebas Neue** for display. To use licensed Aeonik,
swap the loader in `app/layout.tsx` for `next/font/local` — nothing else changes.

## Editing content

- **Services** → `config/services.ts`
- **Projects / case studies** → `config/projects.ts` (each item is a
  `/work/[slug]` page; set `featured: true` to surface on the home page)
- **Navigation** → `config/nav.ts`
- **Contact, socials, taglines** → `config/site.ts`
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
