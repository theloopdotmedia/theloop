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

The contact form emails enquiries through [EmailJS](https://www.emailjs.com).
Set `EMAILJS_SERVICE_ID`, `EMAILJS_TEMPLATE_ID`, `EMAILJS_PUBLIC_KEY` and
`EMAILJS_PRIVATE_KEY`, and allow API calls from non-browser apps in the
EmailJS account's security settings.

| Command                   | What it does                         |
| ------------------------- | ------------------------------------ |
| `pnpm build` · `start`    | Production build and serve           |
| `pnpm lint` · `typecheck` | ESLint and `tsc` (both must pass)    |
| `pnpm format`             | Prettier with Tailwind class sorting |
| `pnpm changelog`          | Update `CHANGELOG.md` from commits   |

## Where things live

| Path               | What                                                     |
| ------------------ | -------------------------------------------------------- |
| `app/`             | Routes, metadata, `globals.css` (tokens, type, motion)   |
| `components/`      | `ui/` primitives, `motion/`, `layout/`, `sections/`      |
| `config/`          | All copy and data, one file per page plus shared `ui.ts` |
| `lib/brand.ts`     | Logo geometry, the single source for every rendering     |
| `lib/seo.ts`       | Page metadata helper and JSON-LD (schema.org) builders   |
| `lib/og.tsx`       | Share-card and app-icon renderer for `opengraph-image`s  |
| `app/api/contact/` | Contact endpoint: validates and emails via EmailJS       |

To edit content, change `config/` only. Projects in `config/projects.ts`
become `/work/[slug]` pages.

## Docs

- [`BRAND.md`](BRAND.md): logo, color, type, motion and voice
- [`AGENTS.md`](AGENTS.md): code standards for people and AI agents

Husky runs lint and format on commit, and commitlint enforces
[Conventional Commits](https://www.conventionalcommits.org).
