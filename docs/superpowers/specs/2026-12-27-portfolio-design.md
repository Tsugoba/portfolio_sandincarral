# Portfolio sandincarral.es — Diseño

Fuentes: plan de proyecto (Claude Doc «Plan de proyecto: Portfolio web») y lienzo de diseño «Portfolio sandincarral.es · Propuestas de estilo», propuesta C «Tablero de proyecto».

## Intención

Web personal de Gustavo Sandin Carral, enlazada desde LinkedIn. Debe presentar a un desarrollador frontend fiable (React / Next.js) con potencial para dirigir proyectos (CAPM de PMI en curso). El propio repositorio es una prueba de su forma de trabajar: tests, CI y README cuidado.

## Objetivos

- Bilingüe: español por defecto (`/es`) e inglés (`/en`).
- Secciones (propuesta C): cabecera con foto, proyecto destacado (Koban, en pruebas en Google Play, con hoja de ruta), experiencia (Michael Page, DyCare, Programaria + dos casos contexto/acción/resultado), cómo trabajo (`asi-entrego-un-proyecto.ts`), formación (bloque de terminal), contacto.
- Modo oscuro por defecto con opción de modo claro; colores fríos (índigo / lavanda).
- Diseñada para escritorio, correcta en móvil.
- Publicación rápida en Vercel con el dominio sandincarral.es.

## No objetivos

- Formulario de contacto (solo enlaces: LinkedIn, GitHub, gustavo@sandincarral.es, CV en PDF).
- CMS o panel de administración.

## Anti-objetivos

- Textos sobre Gustavo que no suenen a él o que inventen datos.
- Código que él no pueda explicar en una entrevista.

## Enfoques considerados

| Enfoque | Contrapartida | Elegido |
| --- | --- | --- |
| Next.js en Vercel | Algo más pesado que una web estática pura | Sí: demuestra el stack que vende |
| Astro con componentes React | No enseña Next.js | No |
| Plantilla sin código (Framer, Webflow) | El portfolio deja de ser prueba de su trabajo | No |

## Decisiones técnicas

Next.js 16 (App Router, generación estática), TypeScript, Vitest + Testing Library, Playwright, ESLint, GitHub Actions, Vercel.

- **Idiomas:** internacionalización nativa de Next.js 16 (`app/[lang]`, `proxy.ts`), sin next-intl. Para dos idiomas en una web estática no hace falta una dependencia, y así no choca con `cacheComponents`. (Cambio aprobado por Gustavo en la fase 2.)
- **Contenido:** módulos TypeScript tipados por idioma (`content/es.ts`, `content/en.ts`) con un tipo común, de modo que el compilador detecta traducciones que falten. MDX se añadirá cuando haya textos largos, como la página del caso completo de Koban. (Cambio aprobado por Gustavo en la fase 2.)

## Fases

0. Preparación (hecha) · 1. Base del proyecto · 2. Idiomas y contenido · 3. Páginas y diseño · 4. Calidad y publicación.

## Trabajo con IA

La IA escribe casi todo el código; Gustavo decide, revisa cada fase y recibe un resumen del qué y el porqué. Nada pasa a la fase siguiente sin su visto bueno.
