# sandincarral.es

[Español](README.md) · English

[![CI](https://github.com/Tsugoba/portfolio_sandincarral/actions/workflows/ci.yml/badge.svg)](https://github.com/Tsugoba/portfolio_sandincarral/actions/workflows/ci.yml)

Personal portfolio of **Gustavo Sandín Carral**, a frontend developer (React / Next.js) on the way to project management.

## Stack

- [Next.js](https://nextjs.org) (App Router, static generation) + TypeScript
- [Tailwind CSS 4](https://tailwindcss.com) + [shadcn/ui](https://ui.shadcn.com)
- ESLint
- Vitest + Testing Library (unit tests)
- Playwright (e2e tests)
- GitHub Actions (CI) · Vercel (deployment)

## Running it locally

Requires Node 22 or later.

```bash
npm ci
npm run dev
```

The site runs at http://localhost:3000.

## Scripts

| Script              | What it does                                           |
| ------------------- | ------------------------------------------------------ |
| `npm run dev`       | Development server                                     |
| `npm run build`     | Production build                                       |
| `npm run start`     | Serves the production build                            |
| `npm run lint`      | ESLint on the whole project (any warning fails)        |
| `npm run typecheck` | Generates Next.js route types and checks TypeScript    |
| `npm test`          | Unit tests with Vitest                                 |
| `npm run test:e2e`  | e2e tests with Playwright against the production build |
| `npm run cv`        | Generates both PDF CVs in `public/cv/`                 |

## Languages and content

The site is in Spanish (`/es`, the default) and English (`/en`).

- **Routes:** pages live under `app/[lang]`, except Koban's privacy policy, which has fixed URLs with no language prefix: `/koban/privacidad` and `/koban/privacy` (`app/koban/`). `proxy.ts` redirects any route without a language to `/es` + the route (for example, `/proyectos` → `/es/proyectos`). Static files do not go through the proxy.
- **README:** it is available in Spanish (`README.md`) and English (`README.en.md`); the "Built with AI" card links to the one in the page's language. If you change one, change the other.
- **Text:** it lives in `content/es.ts` and `content/en.ts`, which share the `Content` type. The type is split by section in `content/types/` (`hero.ts`, `project.ts`, `experience.ts`…) and composed in `content/types/index.ts`. To change a text, edit it in both languages. If a translation is missing, `npm run typecheck` fails, and a test checks that both languages have the same structure and no empty text.
- **404 page:** `app/global-not-found.tsx` is shared by the whole site and served as static HTML. It has one block per language with the `notFound` texts; a tiny script in the head picks the language from the URL (`/es/...`, `/en/...`) before painting and hides the other. Without JavaScript, both languages are shown.
- **Code in English:** components, types, functions and fields are in English; visible text and test names are in Spanish.
- **Images and CV:** in `public/` (photo, Koban screenshots per language) and `public/cv/` (one PDF CV per language).
- **CV:** the texts live in `cv/content.mjs` and the design in `cv/template.mjs`. After a change, `npm run cv` generates both PDFs and fails if either does not fit on one page.

## Styling

Styles are Tailwind CSS 4 classes in each component. `app/globals.css` defines the theme: colours (light and dark), typography, radii and breakpoints.

- **Colours:** the variables use shadcn/ui's names (`background`, `card`, `primary`…) and change with `data-theme`. Tailwind's default palette is turned off: only this site's colours can be used.
- **Light and dark theme:** a tiny script applies the saved theme before painting, so the page does not flash.

**shadcn/ui**

`Button`, `Card` and `Progress` come from shadcn/ui and live in `components/ui/`, adapted to the site's colours and sizes. With `asChild` the styling goes to the right tag: a link is still an `<a>`, and a section, a `<section>`.

The carousel and the mobile menu leave shadcn/ui out on purpose: native scrolling and a button with `aria-expanded` are already accessible, and the equivalents would add JavaScript without improving anything.

## Deployment

The site runs on [Vercel](https://vercel.com): every merge to `main` is published to production, and every pull request gets its own preview. The `sandincarral.es` domain is still registered with DonDominio; only its web records (the root `A` and the `www` `CNAME`) point to Vercel, and `www` redirects to the root.

## SEO

- Each language declares its canonical URL and its alternate (`hreflang`, with `x-default` set to Spanish).
- `robots.txt` and `sitemap.xml` are generated with Next.js metadata conventions (`app/robots.ts`, `app/sitemap.ts`).
- The social sharing image is generated per language (`app/[lang]/opengraph-image.tsx`).
- Performance and accessibility were measured with Lighthouse: [`docs/superpowers/reports/`](docs/superpowers/reports/) (in Spanish).

## Continuous integration

Every push to `main` and every pull request run on GitHub Actions: `npm ci` → lint → types → unit tests → e2e tests. If anything fails, the pipeline goes red and the Playwright report is attached.

## How I built this site with AI

I built this site with Claude as my programming partner. The AI wrote almost all of the code; I decided what to build, how, and when it was done.

**How we split the work**

- **Only me:** the facts and tone of my experience, the scope, the visual style, which companies to name, the accounts (GitHub, Vercel, domain) and publishing.
- **The AI proposes, I decide:** architecture, folder structure, texts based on my notes and the English translation.
- **The AI does, I review:** configuration, components, layout, tests, and accessibility, performance and SEO reviews.

**The cycle of each phase**

I worked in five short phases (preparation, foundations, languages and content, design, quality and publishing). Each one followed the same cycle: written plan → I approve it → new branch → code with tests first → independent review of the whole branch → pull request → I review it, try it locally and merge it. The plans are in [`docs/superpowers/plans/`](docs/superpowers/plans/) (in Spanish).

**Decisions I made along the way**

- Out of three design proposals, I rejected the one that was a CV in disguise and chose the "project board", which shows how I work and not just what I have done.
- I asked for all the code to be in English and for the content type to be split by section, even though it already worked: it reads better that way.
- I corrected facts that were not true before they reached the site, and rewrote the texts until they sounded like me.
- I tried every phase on my own machine; for example, the 404 page showed both languages at once, and the easter egg's rhythm was not the one I wanted.

**What the tests guarantee**

Every pull request and every push to `main` go through lint, types, unit tests (Vitest) and e2e tests (Playwright) against the production build, including accessibility checks with axe. If a translation is missing, the project does not compile. I do not merge a pull request with a red CI.

## Project documentation

- Design: [`docs/superpowers/specs/2026-12-27-portfolio-design.md`](docs/superpowers/specs/2026-12-27-portfolio-design.md) (in Spanish)
- Plans by phase: [`docs/superpowers/plans/`](docs/superpowers/plans/) (in Spanish)
