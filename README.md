<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/logo.svg" />
    <img src="public/logo-light.svg" alt="loop" width="200" />
  </picture>
</p>

<p align="center"><b>An AI studio that designs, builds &amp; brands.</b><br />Minimal by design. Smart by content. Always in the loop.</p>

<p align="center">
  <a href="https://theloopmedia.com"><img src="https://img.shields.io/badge/theloopmedia.com-FF4F1F?style=flat-square" alt="Website" /></a>
  <img src="https://img.shields.io/badge/Next.js-16-0A0A0B?style=flat-square&logo=nextdotjs&logoColor=F1EFEA" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React-19-0A0A0B?style=flat-square&logo=react&logoColor=F1EFEA" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-strict-0A0A0B?style=flat-square&logo=typescript&logoColor=F1EFEA" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind-v4-0A0A0B?style=flat-square&logo=tailwindcss&logoColor=F1EFEA" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/Motion-14-0A0A0B?style=flat-square&logo=framer&logoColor=F1EFEA" alt="Motion" />
  <img src="https://img.shields.io/badge/commits-conventional-0A0A0B?style=flat-square&logo=conventionalcommits&logoColor=F1EFEA" alt="Conventional Commits" />
</p>

## Quick start

```bash
pnpm install
pnpm dev   # http://localhost:3000
```

Set `NEXT_PUBLIC_GA_ID` (e.g. in `.env.local`) to turn on Google Analytics.
It loads only after a visitor accepts the cookie banner.

Pages, sections and projects come from [Contentful](https://www.contentful.com).
Copy `.env.example` to `.env.local` and fill in the `CONTENTFUL_*` values
(see [Content](#content) below).

The contact form emails enquiries through [EmailJS](https://www.emailjs.com).
Set `EMAILJS_SERVICE_ID`, `EMAILJS_TEMPLATE_ID`, `EMAILJS_PUBLIC_KEY` and
`EMAILJS_PRIVATE_KEY`, and allow API calls from non-browser apps in the
EmailJS account's security settings.

| Command                   | What it does                         |
| ------------------------- | ------------------------------------ |
| `pnpm build` · `start`    | Production build and serve           |
| `pnpm lint` · `typecheck` | ESLint and `tsc` (both must pass)    |
| `pnpm format`             | Prettier with Tailwind class sorting |
| `pnpm cf:migrate <file>`  | Apply a Contentful content migration |

## Where things live

| Path                  | What                                                    |
| --------------------- | ------------------------------------------------------- |
| `app/`                | Routes, metadata, `globals.css` (tokens, type, motion)  |
| `components/`         | `ui/` primitives, `motion/`, `layout/`, `sections/`     |
| `config/`             | Site settings and interface copy (labels, counts, nav)  |
| `contentful/`         | Content model as code: `migrations/` and their runner   |
| `lib/content.ts`      | Typed Contentful queries (pages, sections, projects)    |
| `lib/brand.ts`        | Logo geometry, the single source for every rendering    |
| `lib/seo.ts`          | Page metadata helper and JSON-LD (schema.org) builders  |
| `lib/og.tsx`          | Share-card and app-icon renderer for `opengraph-image`s |
| `app/api/contact/`    | Contact endpoint: validates and emails via EmailJS      |
| `app/api/draft/`      | Draft Mode on/off, for Contentful previews              |
| `app/api/revalidate/` | Publish webhook: refreshes cached content               |
| `.github/`            | Release workflow and Dependabot config                  |

## Content

Editorial content lives in Contentful; interface copy stays in `config/`.

- **Pages** (`home`, `work`, `services`, `about`) hold the hero, SEO
  description and an ordered list of **sections**. Drag sections to reorder a
  page; add, reuse or remove them freely.
- **Sections** reference the items they show: projects, pillars, steps, stats,
  principles, engagements and FAQs. Reorder items by dragging references.
- **Projects** appear on `/work` newest year first, and each one becomes
  `/work/[slug]`.

Published changes go live within seconds through the webhook; drafts are
visible through Contentful's **Open preview** button.

**Changing the model.** Never edit content types in the Contentful UI. Add a
numbered file to `contentful/migrations/`, run it against a sandbox
environment (`CONTENTFUL_ENVIRONMENT=sandbox pnpm cf:migrate <file>`), then
against `master`, and update the types and queries in `lib/content.ts`.

**One-time setup in Contentful** (Settings):

1. **Content preview**: add a platform with the site URL, e.g.
   `https://theloopmedia.com/api/draft?secret=<CONTENTFUL_PREVIEW_SECRET>&path=/work/{entry.fields.slug}`
   for Project and `…&path=/{entry.fields.slug}` for Page (use `/` for home).
2. **Webhooks**: `POST https://theloopmedia.com/api/revalidate` on Entry
   publish and unpublish, with header `x-revalidate-secret:
<CONTENTFUL_REVALIDATE_SECRET>`.
3. On Vercel, set every `CONTENTFUL_*` variable except the management token.

## Docs

- [`BRAND.md`](BRAND.md): logo, color, type, motion and voice
- [`AGENTS.md`](AGENTS.md): code standards for people and AI agents

Husky runs lint and format on commit, and commitlint enforces
[Conventional Commits](https://www.conventionalcommits.org).

Releases are automatic: on each push to `main`,
[release-please](https://github.com/googleapis/release-please) opens or
updates a release PR that bumps the version and writes `CHANGELOG.md` from
those commits. Merging it tags the release and publishes it on GitHub. Merge
`main` back into `dev` afterwards. Dependabot opens weekly dependency PRs
against `dev`.
