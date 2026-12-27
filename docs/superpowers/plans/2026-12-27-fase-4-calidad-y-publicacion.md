# Fase 4 · Calidad y publicación — Plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** La web queda en línea en https://sandincarral.es, bien presentada en buscadores y al compartirla en LinkedIn, medida en rendimiento y accesibilidad, y con el README que explica cómo se construyó con IA.

**Architecture:** El SEO usa las convenciones de metadatos de Next.js 16 (`metadataBase`, `alternates`, `openGraph`, `app/robots.ts`, `app/sitemap.ts`, `app/[lang]/opengraph-image.tsx`), con la URL pública en una sola constante. El dominio se añade al proyecto de Vercel ya creado (`portfolio-sandincarral`, team `tsugoba`) y Gustavo cambia solo los registros web en DonDominio, sin tocar el correo. Los arreglos menores pendientes de la fase 3 que nota un visitante entran aquí; el resto sigue aplazado.

**Tech Stack:** Next.js 16 (Metadata API, `next/og`), Vercel, Vitest, Playwright, `@axe-core/playwright`, Lighthouse (solo para medir, no se añade al CI).

**Spec:** `docs/superpowers/specs/2026-12-27-portfolio-design.md` (fase 4 del plan de proyecto: «Tests completos, accesibilidad, rendimiento, SEO, README con el trabajo con IA»; Gustavo conecta el dominio y enlaza la web en LinkedIn).

## Global Constraints

- URL pública: `https://sandincarral.es` (sin `www`; `www.sandincarral.es` redirige a ella con 308).
- Idiomas: `es` por defecto, `en`. La raíz `/` sigue redirigiendo a `/es`.
- Código en inglés; textos visibles en `content/`; nombres de tests en español.
- Sin dependencias nuevas de producción.
- `npm run lint` sin avisos, `npm run typecheck`, `npm test` y `npm run test:e2e` en verde antes de cada commit.
- En DonDominio solo se cambian los registros de la web (`@` y `www`). Los registros de correo (MX, SPF/TXT, DKIM) no se tocan: gustavo@sandincarral.es debe seguir funcionando.
- No se compra nada en Vercel ni se transfiere el dominio: sigue registrado en DonDominio.
- Los textos sobre Gustavo (README de IA) son un borrador que él revisa en la PR; no se da por cerrado sin su visto bueno.

## Review Focus

1. **Correo del dominio:** si las instrucciones DNS dicen «cambia los servidores de nombres» o «borra los registros existentes», el correo deja de funcionar. Las instrucciones deben nombrar solo `A @` y `CNAME www` (Task 7).
2. **Canónica por idioma:** `/en` debe declarar como canónica `https://sandincarral.es/en`, no `/es`; un error aquí hace que Google ignore la versión inglesa (Task 1, test e2e por idioma).
3. **Rutas con punto:** `robots.txt`, `sitemap.xml` y la imagen OG no deben pasar por el proxy ni acabar en la 404 global (Tasks 2 y 3, tests e2e que piden cada URL y comprueban 200).
4. **Idioma en mayúsculas con subruta:** `/EN/algo` debe llevar a `/en/algo` (que dará 404 propia), no a `/es/EN/algo` (Task 4).
5. **Cambio de idioma sin ancla:** sin `#` en la URL, el enlace del otro idioma no debe acabar en `#` vacío (Task 4).

---

### Task 1: Metadatos SEO por idioma

**Files:**
- Create: `lib/site.ts`
- Modify: `app/[lang]/layout.tsx`
- Test: `e2e/seo.spec.ts`

**Interfaces:**
- Produces: `export const siteUrl = "https://sandincarral.es"` en `lib/site.ts` (lo usan las Tasks 2 y 3). `ogLocale: Record<Locale, string>` = `{ es: "es_ES", en: "en_US" }`, también en `lib/site.ts`.

- [ ] **Step 1: Escribir `e2e/seo.spec.ts`** con, para cada `locale` de `["es", "en"]`, el test `` `metadatos SEO correctos en /${locale}` ``, que tras `page.goto(`/${locale}`)` comprueba:
  - `link[rel=canonical]` → `href` = `https://sandincarral.es/${locale}`
  - `link[rel=alternate][hreflang=es]` → `https://sandincarral.es/es`; `hreflang=en` → `https://sandincarral.es/en`; `hreflang=x-default` → `https://sandincarral.es/es`
  - `meta[property="og:url"]` = la canónica; `og:type` = `website`; `og:locale` = `es_ES` / `en_US`; `og:title` y `og:description` = `meta.title` y `meta.description` del contenido de ese idioma
  - `meta[name="twitter:card"]` = `summary_large_image`
- [ ] **Step 2: Ejecutar** `npx playwright test e2e/seo.spec.ts`. Expected: FAIL (no hay canónica ni og).
- [ ] **Step 3: Implementar.** `lib/site.ts` con las dos constantes. En `generateMetadata` del layout: `metadataBase: new URL(siteUrl)`, `alternates: { canonical: `/${lang}`, languages: { es: "/es", en: "/en", "x-default": "/es" } }`, `openGraph: { type: "website", url: `/${lang}`, siteName: "Gustavo Sandin Carral", locale: ogLocale[lang], title, description }`, `twitter: { card: "summary_large_image" }`.
- [ ] **Step 4: Ejecutar** `npx playwright test e2e/seo.spec.ts`. Expected: PASS (2 tests).
- [ ] **Step 5: Commit** `fase 4: metadatos SEO, canónica y hreflang por idioma`.

### Task 2: robots.txt y sitemap.xml

**Files:**
- Create: `app/robots.ts`, `app/sitemap.ts`, `app/robots.test.ts`, `app/sitemap.test.ts`
- Modify: `e2e/seo.spec.ts`

**Interfaces:**
- Consumes: `siteUrl` (Task 1), `locales`, `defaultLocale` de `i18n/config`.
- Produces: `export default function robots(): MetadataRoute.Robots`; `export default function sitemap(): MetadataRoute.Sitemap`.

- [ ] **Step 1: Tests unitarios.**
  - `robots.test.ts` › `permite todo y apunta al sitemap`: `robots().rules` incluye `{ userAgent: "*", allow: "/" }`; `robots().sitemap` = `https://sandincarral.es/sitemap.xml`.
  - `sitemap.test.ts` › `incluye una entrada por idioma con sus alternativas`: 2 entradas; URLs `https://sandincarral.es/es` y `https://sandincarral.es/en`; cada una con `alternates.languages` = `{ es: "https://sandincarral.es/es", en: "https://sandincarral.es/en" }`. Sin `lastModified` (no hay fecha fiable de contenido).
- [ ] **Step 2: Test e2e** en `seo.spec.ts` › `robots.txt y sitemap.xml se sirven`: `request.get("/robots.txt")` → 200 y contiene `Sitemap: https://sandincarral.es/sitemap.xml`; `request.get("/sitemap.xml")` → 200, `content-type` contiene `xml` y contiene `https://sandincarral.es/en`.
- [ ] **Step 3: Ejecutar** `npm test -- app/robots app/sitemap` y el e2e. Expected: FAIL.
- [ ] **Step 4: Implementar** las dos funciones de metadatos.
- [ ] **Step 5: Ejecutar** de nuevo. Expected: PASS.
- [ ] **Step 6: Commit** `fase 4: robots.txt y sitemap.xml`.

### Task 3: Imagen para compartir en LinkedIn (Open Graph)

**Files:**
- Create: `app/[lang]/opengraph-image.tsx`
- Modify: `content/types/meta.ts`, `content/es.ts`, `content/en.ts`, `e2e/seo.spec.ts`

**Interfaces:**
- Consumes: `getContent(locale)`, `isLocale`, `notFound`.
- Produces: nuevo campo `meta.ogImageAlt: string` en el contenido de ambos idiomas.

- [ ] **Step 1: Test e2e** `` `imagen para compartir en /${locale}` `` por idioma: lee `meta[property="og:image"]`; su URL es absoluta en `https://sandincarral.es`; se pide el mismo path con `request.get` contra el servidor local → 200, `content-type` `image/png`; `og:image:width` = `1200`, `og:image:height` = `630`; `og:image:alt` = `meta.ogImageAlt` del idioma.
- [ ] **Step 2: Ejecutar.** Expected: FAIL (no hay `og:image`). El test de paridad de contenido falla también al añadir el campo a un solo idioma: añadir a los dos.
- [ ] **Step 3: Implementar** `opengraph-image.tsx` con `ImageResponse` de `next/og`, `size = { width: 1200, height: 630 }`, `contentType = "image/png"`, y el `alt` por idioma según la convención de Next 16 (leer antes `node_modules/next/dist/docs/app/api-reference/file-conventions/metadata/opengraph-image.md`). Diseño: fondo `#0D1024`, línea en mono `> hola, soy` / `> hi, I'm` en `#A5B4FC`, nombre «Gustavo Sandin Carral» grande en `#E8EAF6`, `hero.role` debajo en `#A4AACB`, `sandincarral.es` abajo a la izquierda. Fuente por defecto de `next/og` (las de `@fontsource` solo vienen en woff2, que `next/og` no lee). Textos: `meta.ogImageAlt` es = «Gustavo Sandin Carral, desarrollador frontend (React / Next.js)»; en = «Gustavo Sandin Carral, frontend developer (React / Next.js)».
- [ ] **Step 4: Ejecutar** e2e + `npm test`. Expected: PASS. Abrir la PNG de `/es` y `/en` y mirarla (Read) antes de seguir.
- [ ] **Step 5: Commit** `fase 4: imagen Open Graph por idioma`.

### Task 4: Arreglos que nota el visitante

**Files:**
- Modify: `proxy.ts`, `app/[lang]/LanguageSwitcher.tsx`, `app/[lang]/code/TypedLines.module.css` (y cualquier otro `.srOnly`), `e2e/robustez.spec.ts`, `e2e/idiomas.spec.ts`

**Interfaces:**
- Consumes: `locales`, `defaultLocale`, `pathInLocale`.

- [ ] **Step 1: Tests e2e.**
  - `robustez` › `el idioma en mayúsculas lleva a la versión en minúsculas`: `/EN` → URL final `/en` y se ve `h1`; `/Es/x` → respuesta final en `/es/x` (404 propia, no `/es/Es/x`).
  - `idiomas` › `cambiar de idioma conserva la sección`: `goto("/es#experiencia")`, pulsar `EN` del selector (abriendo el menú si el viewport lo pide) → URL `/en#experiencia`.
  - `idiomas` › `sin ancla, el cambio de idioma no añade #`: desde `/es`, el `href` del enlace `EN` es exactamente `/en`.
- [ ] **Step 2: Ejecutar.** Expected: FAIL los dos primeros; el tercero PASS (protege contra regresión).
- [ ] **Step 3: Implementar.**
  - `proxy.ts`: si el primer segmento, en minúsculas, es un idioma pero no coincide en mayúsculas/minúsculas, redirigir (308) a la misma ruta con ese segmento en minúsculas. El resto igual.
  - `LanguageSwitcher`: leer `location.hash` con `useSyncExternalStore` (suscripción a `hashchange`; en servidor `""`) y añadirlo al `href`.
  - `.srOnly` completo: `position:absolute; width:1px; height:1px; padding:0; margin:-1px; overflow:hidden; clip-path:inset(50%); white-space:nowrap; border:0`.
- [ ] **Step 4: Ejecutar** e2e completos + `npm test`. Expected: PASS.
- [ ] **Step 5: Commit** `fase 4: idioma en mayúsculas, el cambio de idioma conserva la sección y srOnly completo`.

### Task 5: Rendimiento y accesibilidad medidos

**Files:**
- Modify: lo que señale la medición (previsiblemente `app/[lang]/sections/Hero.tsx`), `e2e/accesibilidad.spec.ts`, `e2e/diseno.spec.ts`
- Create: `docs/superpowers/reports/2026-12-27-lighthouse.md`

- [ ] **Step 1: Tests e2e.**
  - `diseno` › `la foto de la cabecera se carga con prioridad`: la `img` de la foto no tiene `loading="lazy"` y tiene `fetchpriority="high"`.
  - `accesibilidad` › `sin problemas graves con el menú móvil abierto` (viewport 390×844, menú abierto, axe sin violaciones `serious`/`critical`), si no lo cubre ya un test existente.
- [ ] **Step 2: Ejecutar.** Expected: FAIL o PASS; si pasa, ya está cubierto y se anota en el ledger.
- [ ] **Step 3: Medir** con Lighthouse (`npx lighthouse` con `CHROME_PATH=$PW_CHROMIUM_PATH`, contra `npm run build && npm run start`) `/es` y `/en`, móvil y escritorio. Objetivos: rendimiento ≥ 90, accesibilidad 100, buenas prácticas ≥ 95, SEO 100. Corregir lo que impida llegar (p. ej. `priority` en la foto, tamaños de `next/image`). Lo que no se pueda corregir sin cambiar el diseño se anota como ruling y se lleva a la PR.
- [ ] **Step 4: Comprobar el peso de los CV** (1,1 MB cada uno): si `qpdf`/`gs` los reduce a la mitad o menos manteniendo el texto seleccionable y el aspecto, reemplazarlos; si no, se quedan.
- [ ] **Step 5: Ejecutar** la suite completa. Expected: PASS. Guardar las puntuaciones (antes y después) en el informe.
- [ ] **Step 6: Commit** `fase 4: rendimiento y accesibilidad medidos con Lighthouse`.

### Task 6: CI más sólido y README con el trabajo con IA

**Files:**
- Modify: `.github/workflows/ci.yml`, `playwright.config.ts`, `README.md`, `app/[lang]/sections/BuiltWithAi.tsx`, `app/[lang]/page.test.tsx`

**Interfaces:**
- Produces: sección del README con título exacto `## Cómo construí esta web con IA` (ancla de GitHub `#cómo-construí-esta-web-con-ia`).

- [ ] **Step 1: Test unitario** `page.test.tsx` › `el enlace de la tarjeta de IA lleva a la sección del README`: el `href` del CTA termina en `README.md#cómo-construí-esta-web-con-ia` (codificado como lo genera `encodeURI` si hace falta; el test usa el mismo valor que el componente exporta como `REPO_README`).
- [ ] **Step 2: Ejecutar.** Expected: FAIL.
- [ ] **Step 3: Implementar.**
  - `REPO_README` apunta a `https://github.com/Tsugoba/portfolio_sandincarral#cómo-construí-esta-web-con-ia`.
  - README: sección «Cómo construí esta web con IA» en primera persona de Gustavo, corta (≤ 350 palabras): cómo se repartió el trabajo (qué decidí yo, qué hizo la IA), el ciclo por fase (plan → aprobación → rama → PR → revisión mía → merge), tres decisiones concretas mías durante el proyecto (descartar la propuesta que era «un CV encubierto»; nombres de código en inglés; corregir el ritmo del easter egg) y qué garantizan los tests y el CI. Añadir también «Despliegue» (Vercel: `main` → producción, cada PR → vista previa; dominio en DonDominio) y «SEO» (canónica, hreflang, sitemap, imagen para compartir).
  - CI: `on: push: branches: [main]` + `pull_request`; `permissions: contents: read`; `concurrency: { group: ci-${{ github.ref }}, cancel-in-progress: true }`; acciones a su última versión mayor publicada (comprobar con `gh api repos/actions/<acción>/releases/latest`). Playwright: `trace: "on-first-retry"`, y el CI sube también `test-results/` si falla.
- [ ] **Step 4: Ejecutar** la suite completa. Expected: PASS. Tras el push, el CI de la PR en verde y una sola ejecución por push.
- [ ] **Step 5: Commit** `fase 4: README con el trabajo con IA, despliegue y SEO; CI sin ejecuciones duplicadas`.

### Task 7: Dominio sandincarral.es

Fuera del repositorio. Se hace en cuanto Gustavo apruebe el plan, en paralelo a las Tasks 1–6, porque añadir el dominio en Vercel no cambia nada hasta que se tocan los DNS.

- [ ] **Step 1:** En Vercel (proyecto `prj_JkZi1OglaJRcaLtQhRDv8sblird1`, team `team_NilnxD8UBYPgeaVukeEE7peq`), añadir `sandincarral.es` y `www.sandincarral.es` con redirección 308 a `sandincarral.es`.
- [ ] **Step 2:** Leer con las herramientas de Vercel los registros exactos que pide cada dominio y pasarle a Gustavo las instrucciones para DonDominio: solo `A @` y `CNAME www` (o los valores que indique Vercel), avisando de que no toque MX, TXT ni servidores de nombres.
- [ ] **Step 3:** Cuando Gustavo confirme el cambio, verificar los dos dominios en Vercel y comprobar `https://sandincarral.es/es`, `https://sandincarral.es/en`, `https://www.sandincarral.es` (→ apex) y `https://sandincarral.es/robots.txt` cuando la PR esté mergeada.

## Cierre

- Revisión final de toda la rama por un revisor independiente; PR; Gustavo revisa (incluido el texto del README) y mergea.
- Tras el merge: comprobar producción en sandincarral.es, actualizar el estado del Claude Doc («fase 4 completada, web en línea») y recordar a Gustavo su parte: añadir el enlace en LinkedIn (perfil, sección Destacados).

### Sigue aplazado (no entra en esta fase)

Etiqueta del botón de tema un instante errónea tras recargar en claro; CSS duplicado de la barra en `FeaturedProject.module.css`; `ref as never` en `TypedLines`; sangría de las líneas de código partidas en móvil; la transición de 200 ms también afecta a los hover; `aria-label` redundantes en listas; etiqueta «ok» de las certificaciones; tsconfig separado para tests; ignores de ESLint para los informes. Y el enlace de Koban, cuando esté publicada.
