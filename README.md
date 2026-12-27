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

## Integración continua

Cada push ejecuta en GitHub Actions: `npm ci` → lint → tipos → tests unitarios → tests e2e. Si algo falla, el pipeline se pone en rojo y se adjunta el informe de Playwright.

## Documentación del proyecto

- Diseño: [`docs/superpowers/specs/2026-12-27-portfolio-design.md`](docs/superpowers/specs/2026-12-27-portfolio-design.md)
- Planes por fase: [`docs/superpowers/plans/`](docs/superpowers/plans/)
