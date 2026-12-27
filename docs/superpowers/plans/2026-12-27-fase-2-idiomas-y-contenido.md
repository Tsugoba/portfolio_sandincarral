# Fase 2 · Idiomas y contenido — Plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** La web sirve todo el contenido de la propuesta C en español (`/es`) e inglés (`/en`), con selector de idioma, 404 en el idioma de la ruta y SEO multilingüe básico. Sin estilos: eso es la fase 3.

**Architecture:** Internacionalización nativa de Next.js 16 (guía `node_modules/next/dist/docs/app/guides/internationalization.md`): todas las rutas bajo `app/[lang]`, `generateStaticParams` para `es` y `en`, y un `proxy.ts` que redirige cualquier ruta sin idioma a `/es` + ruta. El contenido vive en módulos TypeScript tipados, uno por idioma, con el mismo tipo; el compilador impide que falte una traducción.

**Tech Stack:** Next.js 16 (App Router, `proxy.ts`, `PageProps`/`LayoutProps`), TypeScript, Vitest + Testing Library, Playwright.

**Spec:** `docs/superpowers/specs/2026-12-27-portfolio-design.md`

## Cambios sobre el spec (pendientes del visto bueno de Gustavo)

1. **Sin next-intl.** Next 16 trae una guía oficial de i18n con `app/[lang]`, `proxy.ts` y diccionarios. Para dos idiomas y una web estática, cubre todo sin añadir una dependencia y sin riesgo de choque con `cacheComponents`, que el proyecto tiene activado.
2. **Contenido en TypeScript tipado en lugar de MDX.** El contenido actual son datos estructurados (puestos, fechas, casos de tres partes, certificaciones), no prosa larga. Con un tipo común, el compilador avisa si falta una traducción. MDX se añade cuando haya textos largos (p. ej. la página del caso completo de Koban).

Si Gustavo aprueba el plan, Task 1 actualiza el spec con estos dos cambios.

## Global Constraints

- Idiomas: `es` (por defecto) y `en`. Rutas siempre con prefijo: `/es/...`, `/en/...`.
- `/` redirige a `/es` (redirección temporal, 307).
- `<html lang>` = idioma de la ruta.
- Títulos de pestaña: `es` → `Gustavo Sandin Carral · Desarrollador Frontend`; `en` → `Gustavo Sandin Carral · Frontend Developer`.
- Textos en español: los de la propuesta C del lienzo «Portfolio sandincarral.es · Propuestas de estilo» (artboard `Tablero.dc.html`), copiados literalmente. Textos en inglés: traducción fiel de esos mismos textos, que Gustavo revisa en la PR.
- Nombres propios sin traducir: Michael Page, Mango, DyCare, Programaria, Hospital del Mar, Agència de Residus de Catalunya, Universitat de Barcelona, Koban, PMI, CAPM, PMTraining, Claude Academy.
- Sin estilos nuevos ni componentes visuales: HTML semántico (`section`, `h2`, `ol`, `dl`).
- Rama de trabajo: `fase-2-idiomas`; entrega por PR a `main`.
- Los checks de la fase 1 (lint sin avisos, typecheck, tests, e2e, CI) siguen en verde.

## Review Focus

1. Ruta sin idioma con subruta (`/proyectos`) → redirige a `/es/proyectos` y muestra el 404 en español → e2e en Task 1.
2. Idioma no soportado (`/fr`) → no se toma como idioma: redirige a `/es/fr` y muestra el 404 en español → e2e en Task 1.
3. Archivos estáticos (`/favicon.ico`, `/_next/...`) no deben redirigirse → e2e en Task 1 (`/favicon.ico` responde 200 sin redirección).
4. Falta una traducción o un campo vacío en un idioma → falla typecheck o el test de paridad → Task 2.
5. Cambiar de idioma desde una subruta conserva la subruta (`/es/x` → `/en/x`) → test unitario en Task 4.

---

### Task 1: Rutas por idioma y proxy

**Files:**
- Create: `i18n/config.ts`, `i18n/config.test.ts`, `proxy.ts`
- Move: `app/layout.tsx` → `app/[lang]/layout.tsx`; `app/page.tsx` → `app/[lang]/page.tsx`; `app/page.test.tsx` → `app/[lang]/page.test.tsx`; `app/not-found.tsx` → `app/[lang]/not-found.tsx`
- Create: `app/[lang]/[...resto]/page.tsx`
- Modify: `e2e/home.spec.ts`; Create: `e2e/idiomas.spec.ts`
- Modify: `docs/superpowers/specs/2026-12-27-portfolio-design.md` (los dos cambios de arriba)

**Interfaces:**
- Produces (`i18n/config.ts`): `export const locales = ["es", "en"] as const;` `export type Locale = (typeof locales)[number];` `export const defaultLocale: Locale = "es";` `export function isLocale(value: string): value is Locale;`
- Produces: `app/[lang]/layout.tsx` exporta `generateStaticParams(): { lang: Locale }[]`, `dynamicParams = false`, `generateMetadata({ params })` con el título por idioma y `alternates.languages` = `{ es: "/es", en: "/en" }`, y renderiza `<html lang={lang}>`.
- Produces: `app/[lang]/[...resto]/page.tsx` llama a `notFound()`; `app/[lang]/not-found.tsx` muestra textos por idioma (`es`: «Página no encontrada» / «Volver al inicio» → `/es`; `en`: «Page not found» / «Back to home» → `/en`), leyendo el idioma con `lang` de `next/root-params`.

- [ ] **Step 1: Write the failing tests**
  - `i18n/config.test.ts`: `isLocale("es")` y `isLocale("en")` son `true`; `isLocale("fr")`, `isLocale("ES")` e `isLocale("")` son `false`.
  - `e2e/idiomas.spec.ts`:
    - `"/" redirige a /es`: `page.goto("/")` → `expect(page).toHaveURL(/\/es$/)`.
    - `"/en" está en inglés`: `html` con `lang="en"`; título `Gustavo Sandin Carral · Frontend Developer`.
    - `ruta sin idioma conserva la subruta`: `goto("/proyectos")` → URL termina en `/es/proyectos`, respuesta final 404, h1 `Página no encontrada`.
    - `idioma no soportado`: `goto("/fr")` → URL termina en `/es/fr`, h1 `Página no encontrada`.
    - `404 en inglés`: `goto("/en/no-existe")` → estado 404, h1 `Page not found`, enlace `Back to home` con `href="/en"`.
    - `los estáticos no se redirigen`: `request.get("/favicon.ico", { maxRedirects: 0 })` → estado 200.
    - `alternates hreflang`: en `/es` existen `link[rel=alternate][hreflang=en][href$="/en"]` y `[hreflang=es][href$="/es"]`.
  - `e2e/home.spec.ts`: las rutas pasan de `/` a `/es`; el test de 404 usa `/es/no-existe` y espera el enlace a `/es`.
- [ ] **Step 2:** Run `npm test` y `npm run test:e2e`. Expected: FAIL (no existe `i18n/config`, ni rutas por idioma).
- [ ] **Step 3:** Implementar `i18n/config.ts`, mover `app/*` bajo `app/[lang]`, `layout.tsx` según Interfaces, catch-all con `notFound()`, `not-found.tsx` por idioma. `proxy.ts` según la guía de Next 16: si la ruta empieza por `/es` o `/en` (exacta o seguida de `/`) no hace nada; si no, redirige a `/${defaultLocale}${pathname}`. `matcher` que excluye `_next` y rutas con punto (archivos): `'/((?!_next|.*\\..*).*)'`.
- [ ] **Step 4:** Run `npm run lint && npm run typecheck && npm test && npm run test:e2e`. Expected: todo PASS.
- [ ] **Step 5:** Actualizar el spec con los dos cambios aprobados.
- [ ] **Step 6: Commit** — `git add -A && git commit -m "fase 2: rutas por idioma y proxy"`

### Task 2: Modelo de contenido en los dos idiomas

**Files:**
- Create: `content/tipos.ts`, `content/es.ts`, `content/en.ts`, `content/index.ts`
- Test: `content/contenido.test.ts`

**Interfaces:**
- Consumes: `Locale` (Task 1).
- Produces (`content/tipos.ts`): `export type Contenido` con:
  - `meta: { titulo: string; descripcion: string }`
  - `nav: { proyectos: string; experiencia: string; comoTrabajo: string; contacto: string; cambiarIdioma: string }`
  - `hero: { saludo: string; titular: string; rol: string; resumen: string; verProyectos: string; contactar: string; fotoAlt: string }`
  - `proyecto: { titulo: string; nombre: string; descripcion: string; capturaAlt: string; datos: { etiqueta: string; valor: string }[]; enlace: string; hojaDeRuta: { titulo: string; fase: string; pasos: { nombre: string; estado: "hecho" | "en-curso" | "proximo"; estadoTexto: string }[] } }`
  - `experiencia: { titulo: string; puestos: { fechas: string; puesto: string; empresa: string; descripcion: string }[]; casos: { etiqueta: string; titulo: string; contexto: string; accion: string; resultado: string }[]; etiquetas: { contexto: string; accion: string; resultado: string } }`
  - `comoTrabajo: { titulo: string; archivo: string; pasos: string[]; enlaceIA: string }`
  - `formacion: { titulo: string; estudios: { periodo: string; nombre: string }[]; certificaciones: { estado: string; nombre: string }[] }`
  - `contacto: { titulo: string; subtitulo: string; email: string; enlaces: { etiqueta: string; href: string }[] }`
- Produces (`content/index.ts`): `export function getContenido(lang: Locale): Contenido`.
- Valores: `es.ts` copia literal de la propuesta C (Global Constraints); `en.ts` es su traducción. `puestos` en orden: Michael Page, DyCare, Programaria. `casos`: «Desbloquear un squad parado» y «Formar a un compañero hasta la autonomía». `comoTrabajo.pasos`: los cinco comentarios de `asi-entrego-un-proyecto.ts`. `contacto.email`: `gustavo@sandincarral.es`. Los `href` de LinkedIn, GitHub y CV, si no están confirmados, van como `"#"` y se listan como pendientes en la PR.

- [ ] **Step 1: Write the failing tests** — `content/contenido.test.ts`:
  - `es y en tienen la misma estructura`: una función de prueba `forma(valor)` que reemplaza cada string por `"s"` y conserva claves, longitudes de arrays y valores de `estado`; `expect(forma(getContenido("en"))).toEqual(forma(getContenido("es")))`.
  - `ningún texto está vacío`: recorrer todos los strings de ambos idiomas; ninguno es `""` ni solo espacios.
  - `datos clave`: `getContenido("es").experiencia.puestos` tiene 3 elementos y el primero tiene `empresa` `"Michael Page"`; `getContenido("es").contacto.email === "gustavo@sandincarral.es"`; `getContenido("en").hero.rol === "Frontend Developer · React / Next.js"`.
- [ ] **Step 2:** Run `npm test`. Expected: FAIL (no existe `content/`).
- [ ] **Step 3:** Implementar los cuatro archivos según Interfaces.
- [ ] **Step 4:** Run `npm test && npm run typecheck`. Expected: PASS.
- [ ] **Step 5: Commit** — `git add -A && git commit -m "fase 2: contenido tipado en español e inglés"`

### Task 3: La portada muestra todo el contenido

**Files:**
- Modify: `app/[lang]/page.tsx`, `app/[lang]/page.test.tsx`, `app/[lang]/layout.tsx` (título y descripción desde `getContenido`)
- Create: `app/[lang]/secciones/` con un componente por sección: `Hero.tsx`, `ProyectoDestacado.tsx`, `Experiencia.tsx`, `ComoTrabajo.tsx`, `Formacion.tsx`, `Contacto.tsx`
- Modify: `e2e/home.spec.ts`

**Interfaces:**
- Consumes: `getContenido` y `Contenido` (Task 2), `Locale` (Task 1).
- Produces: cada sección es `function Nombre({ c }: { c: Contenido["<clave>"] }): JSX.Element`, sin estado y sin estilos. Ids de ancla: `proyectos`, `experiencia`, `como-trabajo`, `contacto`. `page.tsx` lee `lang` de `params` y compone las seis secciones en ese orden. La foto y la captura de Koban usan `public/foto-gustavo.png` y `public/koban-inicio-es.png` / `public/koban-home-en.png` (copiadas del lienzo) con su `alt` del contenido.

- [ ] **Step 1: Write the failing tests** — `app/[lang]/page.test.tsx` renderiza cada sección con `getContenido("es")` y con `getContenido("en")` y comprueba:
  - h1 `Gustavo Sandin Carral` en los dos idiomas.
  - h2 de secciones: `es` → «Proyecto destacado», «Experiencia», «Cómo trabajo», «Formación»; `en` → sus traducciones de `en.ts`.
  - `Experiencia`: 3 puestos (`getAllByRole("listitem")` dentro de la lista de puestos) y 2 casos con sus tres partes.
  - `Contacto`: enlace `mailto:gustavo@sandincarral.es`.
  - Imágenes: `getByRole("img", { name: <alt del contenido> })` para foto y captura.
- e2e (`home.spec.ts`): en `/en` el h2 «Featured project» es visible y la captura usa `koban-home-en.png`; en `/es` la captura usa `koban-inicio-es.png`.
- [ ] **Step 2:** Run `npm test`. Expected: FAIL (las secciones no existen).
- [ ] **Step 3:** Implementar las seis secciones y `page.tsx`; copiar las tres imágenes a `public/`.
- [ ] **Step 4:** Run `npm run lint && npm run typecheck && npm test && npm run test:e2e`. Expected: PASS, incluido el test de móvil sin scroll horizontal (las imágenes con `max-width: 100%` vía atributos o el CSS global existente).
- [ ] **Step 5: Commit** — `git add -A && git commit -m "fase 2: la portada muestra el contenido en los dos idiomas"`

### Task 4: Selector de idioma

**Files:**
- Create: `i18n/rutas.ts`, `i18n/rutas.test.ts`, `app/[lang]/SelectorIdioma.tsx`, `app/[lang]/SelectorIdioma.test.tsx`
- Modify: `app/[lang]/layout.tsx` (cabecera con navegación por anclas y selector), `README.md` (sección «Idiomas y contenido»)

**Interfaces:**
- Consumes: `locales`, `Locale`, `isLocale` (Task 1); `Contenido["nav"]` (Task 2).
- Produces (`i18n/rutas.ts`): `export function rutaEnIdioma(pathname: string, destino: Locale): string` — sustituye el primer segmento si es un idioma; si no hay idioma, lo antepone.
- Produces: `SelectorIdioma({ actual, etiqueta }: { actual: Locale; etiqueta: string })`, componente cliente que usa `usePathname()` y muestra un enlace por idioma (`ES`, `EN`) con `hrefLang`, `lang` y `aria-current="page"` en el actual; la `etiqueta` es el `aria-label` del grupo.

- [ ] **Step 1: Write the failing tests**
  - `i18n/rutas.test.ts`: `rutaEnIdioma("/es", "en") === "/en"`; `rutaEnIdioma("/es/proyectos", "en") === "/en/proyectos"`; `rutaEnIdioma("/en/a/b", "es") === "/es/a/b"`; `rutaEnIdioma("/", "en") === "/en"`; `rutaEnIdioma("/fr/x", "en") === "/en/fr/x"`.
  - `SelectorIdioma.test.tsx` (mock de `next/navigation` `usePathname` → `"/es/proyectos"`): enlace `EN` con `href="/en/proyectos"`; enlace `ES` con `aria-current="page"`.
  - e2e (`idiomas.spec.ts`): `cambiar de idioma`: en `/es` pulsar `EN` → URL `/en`, `html[lang="en"]`.
- [ ] **Step 2:** Run `npm test`. Expected: FAIL.
- [ ] **Step 3:** Implementar `rutaEnIdioma`, `SelectorIdioma` y la cabecera en el layout (enlaces `#proyectos`, `#experiencia`, `#como-trabajo`, `#contacto` con textos de `nav`).
- [ ] **Step 4:** Run `npm run lint && npm run typecheck && npm test && npm run test:e2e`. Expected: PASS.
- [ ] **Step 5:** README: cómo añadir o cambiar un texto (`content/es.ts` y `content/en.ts`) y cómo funciona el redireccionamiento por idioma.
- [ ] **Step 6: Commit y push** — `git add -A && git commit -m "fase 2: selector de idioma"`; `git push -u origin fase-2-idiomas`; comprobar el CI en GitHub.

### Entrega de la fase

- [ ] Abrir PR `fase-2-idiomas` → `main` con: resumen del qué y el porqué, la lista de textos en inglés para revisar y los enlaces pendientes (LinkedIn, GitHub, CV).
- [ ] Marcar la fase 2 en el plan del proyecto (Claude Doc) cuando Gustavo fusione la PR.
