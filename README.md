# sandincarral.es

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
| `npm run lint` | ESLint sobre todo el proyecto |
| `npm run typecheck` | Genera los tipos de rutas de Next y comprueba TypeScript |

## Documentación del proyecto

- Diseño: [`docs/superpowers/specs/2026-12-27-portfolio-design.md`](docs/superpowers/specs/2026-12-27-portfolio-design.md)
- Planes por fase: [`docs/superpowers/plans/`](docs/superpowers/plans/)
