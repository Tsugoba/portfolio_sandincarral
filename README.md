# sandincarral.es

[![CI](https://github.com/Tsugoba/portfolio_sandincarral/actions/workflows/ci.yml/badge.svg)](https://github.com/Tsugoba/portfolio_sandincarral/actions/workflows/ci.yml)

Portfolio personal de **Gustavo Sandin Carral**, desarrollador frontend (React / Next.js) en camino a la dirección de proyectos.

## Stack

- [Next.js](https://nextjs.org) (App Router, generación estática) + TypeScript
- ESLint
- Vitest + Testing Library (tests unitarios)
- Playwright (tests e2e)
- GitHub Actions (CI) · Vercel (despliegue)

## Arrancar en local

Requiere Node 22 o superior.

```bash
npm ci
npm run dev
```

La web queda en http://localhost:3000.

## Scripts

| Script | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción |
| `npm run start` | Sirve el build de producción |
| `npm run lint` | ESLint sobre todo el proyecto (cualquier aviso cuenta como error) |
| `npm run typecheck` | Genera los tipos de rutas de Next y comprueba TypeScript |
| `npm test` | Tests unitarios con Vitest |
| `npm run test:e2e` | Tests e2e con Playwright contra el build de producción |

## Idiomas y contenido

La web está en español (`/es`, por defecto) e inglés (`/en`).

- **Rutas:** todas las páginas viven bajo `app/[lang]`. `proxy.ts` redirige cualquier ruta sin idioma a `/es` + la ruta (por ejemplo, `/proyectos` → `/es/proyectos`). Los archivos estáticos no pasan por el proxy.
- **Textos:** están en `content/es.ts` y `content/en.ts`, con el mismo tipo `Content`. El tipo está dividido por secciones en `content/types/` (`hero.ts`, `project.ts`, `experience.ts`…), y `content/types/index.ts` los compone. Para cambiar un texto, edítalo en los dos idiomas. Si falta una traducción, `npm run typecheck` falla, y un test comprueba que los dos idiomas tienen la misma estructura y ningún texto vacío.
- **Página 404:** `app/global-not-found.tsx` es única para toda la web y se sirve como HTML estático. Lleva un bloque por idioma con los textos de `notFound`; un script mínimo en la cabecera elige el idioma por la URL (`/es/...`, `/en/...`) antes de pintar y oculta el resto. Sin JavaScript se ven los dos idiomas.
- **Código en inglés:** componentes, tipos, funciones y campos van en inglés; los textos visibles y los nombres de los tests, en español.
- **Imágenes y CV:** en `public/` (foto, capturas de Koban por idioma) y `public/cv/` (CV en PDF por idioma).

## Integración continua

Cada push ejecuta en GitHub Actions: `npm ci` → lint → tipos → tests unitarios → tests e2e. Si algo falla, el pipeline se pone en rojo y se adjunta el informe de Playwright.

## Documentación del proyecto

- Diseño: [`docs/superpowers/specs/2026-12-27-portfolio-design.md`](docs/superpowers/specs/2026-12-27-portfolio-design.md)
- Planes por fase: [`docs/superpowers/plans/`](docs/superpowers/plans/)
