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
  <img src="https://img.shields.io/badge/Motion-12-0A0A0B?style=flat-square&logo=framer&logoColor=F1EFEA" alt="Motion" />
  <img src="https://img.shields.io/badge/commits-conventional-0A0A0B?style=flat-square&logo=conventionalcommits&logoColor=F1EFEA" alt="Conventional Commits" />
</p>

## Quick start

```bash
npm install
npm run dev   # http://localhost:3000
```

Set `NEXT_PUBLIC_GA_ID` (e.g. in `.env.local`) to turn on Google Analytics.
It loads only after a visitor accepts the cookie banner.

| Command                        | What it does                            |
| ------------------------------ | --------------------------------------- |
| `npm run build` · `start`      | Production build and serve              |
| `npm run lint` · `typecheck`   | ESLint and `tsc` (both must pass)       |
| `npm run format`               | Prettier with Tailwind class sorting    |
| `npm run commit` · `changelog` | Guided commit and `CHANGELOG.md` update |

## Where things live

| Path               | What                                                     |
| ------------------ | -------------------------------------------------------- |
| `app/`             | Routes, metadata, `globals.css` (tokens, type, motion)   |
| `components/`      | `ui/` primitives, `motion/`, `layout/`, `sections/`      |
| `config/`          | All copy and data: site, nav, services, projects, studio |
| `lib/brand.ts`     | Logo geometry, the single source for every rendering     |
| `app/api/contact/` | Contact endpoint: wire to email, CRM or Slack here       |

To edit content, change `config/` only. Projects in `config/projects.ts`
become `/work/[slug]` pages, and `featured: true` puts one on the home page.

## Docs

- [`BRAND.md`](BRAND.md): logo, color, type, motion and voice
- [`AGENTS.md`](AGENTS.md): code standards for people and AI agents

Husky runs lint and format on commit, and commitlint enforces
[Conventional Commits](https://www.conventionalcommits.org).
