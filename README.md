# sandincarral.es

Español · [English](README.en.md)

[![CI](https://github.com/Tsugoba/portfolio_sandincarral/actions/workflows/ci.yml/badge.svg)](https://github.com/Tsugoba/portfolio_sandincarral/actions/workflows/ci.yml)

Portfolio personal de **Gustavo Sandín Carral**, desarrollador frontend (React / Next.js) en camino a la dirección de proyectos.

## Stack

- [Next.js](https://nextjs.org) (App Router, generación estática) + TypeScript
- [Tailwind CSS 4](https://tailwindcss.com) + [shadcn/ui](https://ui.shadcn.com)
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

| Script              | Qué hace                                                          |
| ------------------- | ----------------------------------------------------------------- |
| `npm run dev`       | Servidor de desarrollo                                            |
| `npm run build`     | Build de producción                                               |
| `npm run start`     | Sirve el build de producción                                      |
| `npm run lint`      | ESLint sobre todo el proyecto (cualquier aviso cuenta como error) |
| `npm run typecheck` | Genera los tipos de rutas de Next y comprueba TypeScript          |
| `npm test`          | Tests unitarios con Vitest                                        |
| `npm run test:e2e`  | Tests e2e con Playwright contra el build de producción            |
| `npm run cv`        | Genera los dos CV en PDF en `public/cv/`                          |

## Idiomas y contenido

La web está en español (`/es`, por defecto) e inglés (`/en`).

- **Rutas:** las páginas viven bajo `app/[lang]`, salvo la política de privacidad de Koban, que tiene URL fijas sin prefijo de idioma: `/koban/privacidad` y `/koban/privacy` (`app/koban/`). `proxy.ts` redirige cualquier ruta sin idioma a `/es` + la ruta (por ejemplo, `/proyectos` → `/es/proyectos`). Los archivos estáticos no pasan por el proxy.
- **README:** está en español (`README.md`) e inglés (`README.en.md`); la tarjeta «Hecha con IA» enlaza al del idioma de la página. Si cambias uno, cambia el otro.
- **Textos:** están en `content/es.ts` y `content/en.ts`, con el mismo tipo `Content`. El tipo está dividido por secciones en `content/types/` (`hero.ts`, `project.ts`, `experience.ts`…), y `content/types/index.ts` los compone. Para cambiar un texto, edítalo en los dos idiomas. Si falta una traducción, `npm run typecheck` falla, y un test comprueba que los dos idiomas tienen la misma estructura y ningún texto vacío.
- **Página 404:** `app/global-not-found.tsx` es única para toda la web y se sirve como HTML estático. Lleva un bloque por idioma con los textos de `notFound`; un script mínimo en la cabecera elige el idioma por la URL (`/es/...`, `/en/...`) antes de pintar y oculta el resto. Sin JavaScript se ven los dos idiomas.
- **Código en inglés:** componentes, tipos, funciones y campos van en inglés; los textos visibles y los nombres de los tests, en español.
- **Imágenes y CV:** en `public/` (foto, capturas de Koban por idioma) y `public/cv/` (CV en PDF por idioma).
- **CV:** los textos están en `cv/content.mjs` y el diseño en `cv/template.mjs`. Tras un cambio, `npm run cv` genera los dos PDF y falla si alguno no cabe en una página.

## Estilos

Los estilos son clases de Tailwind CSS 4 en cada componente. `app/globals.css` define el tema: los colores (claro y oscuro), la tipografía, los radios y los puntos de corte.

- **Colores:** las variables usan los nombres de shadcn/ui (`background`, `card`, `primary`…) y cambian con `data-theme`. La paleta de serie de Tailwind está desactivada: solo se pueden usar los colores de esta web.
- **Tema claro y oscuro:** un script mínimo aplica el tema guardado antes de pintar, así que la página no parpadea.

**shadcn/ui**

`Button`, `Card` y `Progress` vienen de shadcn/ui y están en `components/ui/`, adaptados a los colores y tamaños de la web. Con `asChild` el estilo se aplica a la etiqueta que toca: un enlace sigue siendo `<a>`, y una sección, `<section>`.

El carrusel y el menú móvil no usan shadcn/ui a propósito: el desplazamiento nativo y un botón con `aria-expanded` ya son accesibles, y sus equivalentes añadirían JavaScript sin mejorar nada.

## Despliegue

La web está en [Vercel](https://vercel.com): cada merge a `main` publica en producción y cada pull request tiene su propia vista previa. El dominio `sandincarral.es` sigue registrado en DonDominio; solo sus registros web (`A` de la raíz y `CNAME` de `www`) apuntan a Vercel, y `www` redirige a la raíz.

## SEO

- Cada idioma declara su URL canónica y su alternativa (`hreflang`, con `x-default` en español).
- `robots.txt` y `sitemap.xml` se generan con las convenciones de metadatos de Next.js (`app/robots.ts`, `app/sitemap.ts`).
- La imagen para compartir en redes se genera por idioma (`app/[lang]/opengraph-image.tsx`).
- Rendimiento y accesibilidad medidos con Lighthouse: [`docs/superpowers/reports/`](docs/superpowers/reports/).

## Integración continua

Cada push a `main` y cada pull request ejecutan en GitHub Actions: `npm ci` → lint → tipos → tests unitarios → tests e2e. Si algo falla, el pipeline se pone en rojo y se adjunta el informe de Playwright.

## Cómo construí esta web con IA

Esta web la construí con Claude como compañero de programación. La IA escribió casi todo el código; yo decidí qué se hacía, cómo y cuándo estaba terminado.

**Cómo nos repartimos el trabajo**

- **Solo yo:** los hechos y el tono de mi experiencia, el alcance, el estilo visual, qué empresas nombrar, las cuentas (GitHub, Vercel, dominio) y la publicación.
- **La IA propone, yo decido:** arquitectura, estructura de carpetas, textos a partir de mis notas y traducción al inglés.
- **La IA hace, yo reviso:** configuración, componentes, maquetación, tests y revisiones de accesibilidad, rendimiento y SEO.

**El ciclo de cada fase**

Trabajé en cinco fases cortas (preparación, base, idiomas y contenido, diseño, calidad y publicación). Cada una seguía el mismo ciclo: plan escrito → lo apruebo → rama nueva → código con tests primero → revisión independiente de toda la rama → pull request → la reviso, pruebo en local y la mergeo. Los planes están en [`docs/superpowers/plans/`](docs/superpowers/plans/).

**Decisiones que tomé por el camino**

- De tres propuestas de diseño, descarté la que era un CV encubierto y me quedé con el «tablero de proyecto», que enseña cómo trabajo y no solo qué he hecho.
- Pedí que todo el código fuera en inglés y que el tipo del contenido se dividiera por secciones, aunque ya funcionaba: así se lee mejor.
- Corregí datos que no eran ciertos antes de que llegaran a la web y reescribí los textos hasta que sonaron a mí.
- Probé cada fase en mi máquina; por ejemplo, la página 404 mostraba los dos idiomas a la vez y el ritmo del easter egg no era el que yo quería.

**Qué garantizan los tests**

Cada pull request y cada push a `main` pasan por lint, tipos, tests unitarios (Vitest) y tests e2e (Playwright) contra el build de producción, incluidas comprobaciones de accesibilidad con axe. Si falta una traducción, el proyecto no compila. No mergeo una pull request con el CI en rojo.

## Documentación del proyecto

- Diseño: [`docs/superpowers/specs/2026-12-27-portfolio-design.md`](docs/superpowers/specs/2026-12-27-portfolio-design.md)
- Planes por fase: [`docs/superpowers/plans/`](docs/superpowers/plans/)
