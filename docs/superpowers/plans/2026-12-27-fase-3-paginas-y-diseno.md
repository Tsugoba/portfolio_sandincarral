# Fase 3 · Páginas y diseño — Plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** La web toma el aspecto de la propuesta C (lienzo «Portfolio sandincarral.es · Propuestas de estilo», artboard `Tablero.dc.html`): modo oscuro por defecto con opción de claro, tipografía IBM Plex, secciones maquetadas, adaptable a móvil y con animación de escritura en los bloques de código.

**Architecture:** Tokens de diseño como variables CSS en `app/globals.css`, con un juego por tema (`html[data-theme="dark"|"light"]`). Cada sección tiene su CSS Module. Las fuentes se sirven desde el propio proyecto con `@fontsource` (sin llamadas a Google). Un script en `<head>` fija el tema antes de pintar, para que no parpadee. La animación de escritura es un componente cliente que solo se activa al entrar en pantalla y respeta «reducir movimiento».

**Tech Stack:** Next.js 16, CSS Modules, `@fontsource/ibm-plex-sans` y `@fontsource/ibm-plex-mono` 6, Vitest + Testing Library, Playwright, `@axe-core/playwright` 4.

**Spec:** `docs/superpowers/specs/2026-12-27-portfolio-design.md`

## Sistema visual (de la propuesta C, revisado con `/frontend-design`)

| Token | Oscuro (por defecto) | Claro |
| --- | --- | --- |
| `--bg` fondo | `#0D1024` | `#F4F5FB` |
| `--card` tarjetas | `#161A33` | `#FFFFFF` |
| `--text` texto | `#E8EAF6` | `#12152E` |
| `--muted` texto secundario | `#A4AACB` | `#4B5170` |
| `--line` bordes | `#2A3056` | `#DADDEE` |
| `--accent` acento | `#A5B4FC` | `#4338CA` |
| `--code-key` / `--code-str` | `#93C5FD` / `#A7F3D0` | `#1D4ED8` / `#047857` |

- **Tipografía:** IBM Plex Sans para todo el texto; IBM Plex Mono solo donde hay código o terminal (saludo de la cabecera, bloque `.ts`, terminal de formación, fechas de la trayectoria). Escala: 16 / 18 / 22 / 28 / 38 / 62 px; titular con `clamp()`.
- **Composición:** columna de 1180 px como máximo, alineada a la izquierda. En móvil todo pasa a una columna.
- **Lo memorable:** los bloques de código y terminal que se escriben solos. Todo lo demás, sobrio.
- **Ajustes respecto al lienzo para no caer en lo genérico:** sin `→` al final de los enlaces; sin rótulos en mayúsculas (CONTEXTO/ACCIÓN/RESULTADO pasan a minúscula inicial); los separadores con punto medio solo donde unen datos reales (puesto · empresa).

## Animaciones

1. **Escritura en los bloques de código** (pedida por Gustavo): `asi-entrego-un-proyecto.ts` y la terminal de formación se escriben carácter a carácter la primera vez que entran en pantalla (unos 2 s cada uno), con un cursor que parpadea al final. Solo una vez por visita.
2. **Propuestas aprobadas por Gustavo:**
   - **a. Saludo de la cabecera escrito al cargar:** `> hola, soy Gustavo Sandin Carral` se escribe en ~1 s al abrir la página. Es el único movimiento al cargar y da continuidad con los bloques de código.
   - **b. Hoja de ruta de Koban que se rellena:** la barra de las cuatro fases se llena hasta la fase actual al aparecer en pantalla (~0,8 s).
   - **c. Cambio de tema suave:** transición de colores de 200 ms al pulsar modo claro/oscuro.
   - Descartado a propósito: aparición con desplazamiento en cada sección y efectos al pasar el ratón por todas las tarjetas. Distraen y hacen que la web parezca una plantilla.
- **Reglas comunes:** con `prefers-reduced-motion: reduce` todo aparece ya terminado. El texto completo está siempre en el HTML (buscadores, lectores de pantalla y sin JavaScript lo ven entero); la animación es solo visual.

## Global Constraints

- Tema oscuro por defecto; la elección del visitante se guarda en `localStorage` (`theme`) y se aplica antes de pintar.
- Sin peticiones a dominios externos para fuentes.
- Contraste de texto ≥ 4.5:1 en los dos temas; foco de teclado visible en todos los enlaces y botones; objetivos táctiles ≥ 44 px.
- Nombres de código en inglés; textos visibles en `content/`; nombres de tests en español.
- Los identificadores del bloque `.ts` van en inglés en los dos idiomas (`async function deliver(project)`); solo los comentarios se traducen (vienen de `content.howIWork.steps`).
- Rama: `fase-3-diseno`; entrega por PR a `main`. Lint sin avisos, typecheck, tests, e2e y CI en verde.

## Review Focus

1. Parpadeo del tema al cargar (se ve claro y luego oscuro, o al revés) → e2e en Task 1 (el `data-theme` ya está en el HTML antes de que cargue JavaScript).
2. Errores de hidratación por el script del tema o por la animación → e2e en Tasks 1 y 3 (consola sin errores).
3. Texto cortado o desbordado en móvil (390 px) en cabecera, bloques de código y trayectoria → e2e en Task 2 y revisión visual.
4. «Reducir movimiento» activado → e2e en Task 3 (los bloques aparecen completos sin esperar).
5. Accesibilidad: contraste, foco y roles en los dos temas → e2e con axe en Task 4.

---

### Task 1: Tokens, fuentes y tema claro/oscuro

**Files:**
- Modify: `app/globals.css`, `app/[lang]/layout.tsx`, `content/types/nav.ts`, `content/es.ts`, `content/en.ts`
- Create: `app/[lang]/ThemeToggle.tsx`, `app/[lang]/ThemeToggle.test.tsx`, `app/theme-script.ts`, `e2e/tema.spec.ts`

**Interfaces:**
- Produces: `app/theme-script.ts` exporta `themeScript: string` (lee `localStorage.theme`, por defecto `"dark"`, y fija `document.documentElement.dataset.theme`). El layout lo inyecta en `<head>` y pone `suppressHydrationWarning` en `<html>`.
- Produces: `ThemeToggle({ labels }: { labels: { toLight: string; toDark: string } })`, botón cliente que alterna `data-theme` y guarda la elección.
- `NavContent` gana `themeToLight` y `themeToDark` (`es`: «Modo claro» / «Modo oscuro»; `en`: «Light mode» / «Dark mode»).

- [ ] **Step 1: Tests que fallan.** Unit: el botón muestra «Modo claro» con tema oscuro; al pulsarlo, `document.documentElement.dataset.theme === "light"`, `localStorage.theme === "light"` y el texto pasa a «Modo oscuro». E2E: `request.get("/es")` contiene `data-theme` en el script de `<head>`; la página abre con `html[data-theme="dark"]`; tras pulsar «Modo claro» y recargar sigue en claro; la consola no tiene errores.
- [ ] **Step 2:** Run `npm test` y `npm run test:e2e`. Expected: FAIL.
- [ ] **Step 3:** Instalar `@fontsource/ibm-plex-sans` y `@fontsource/ibm-plex-mono` (pesos 400, 500, 600, 700 / 400, 500), tokens de la tabla en `globals.css`, `themeScript`, `ThemeToggle` y textos nuevos.
- [ ] **Step 4:** Run `npm run lint && npm run typecheck && npm test && npm run test:e2e`. Expected: PASS.
- [ ] **Step 5: Commit** — «fase 3: tokens, fuentes y tema claro/oscuro».

### Task 2: Maquetación de cabecera y secciones

**Files:**
- Create: `app/[lang]/Header.tsx` + `Header.module.css`; un `*.module.css` por sección en `app/[lang]/sections/`
- Modify: `app/[lang]/layout.tsx`, las seis secciones, `e2e/home.spec.ts`

**Interfaces:**
- Consumes: tokens y `ThemeToggle` (Task 1), contenido de la fase 2.
- Produces: `Header({ locale, nav })` con las anclas, `LanguageSwitcher` y `ThemeToggle`. Las secciones mantienen sus props y sus ids.

- [ ] **Step 1: Tests que fallan.** E2E: en 390 px no hay scroll horizontal en `/es` ni en `/en`; la cabecera muestra anclas, selector y botón de tema en escritorio (1280 px); la foto y la captura no superan el ancho de su contenedor; el foco de teclado es visible (`outline` distinto de `none` en el primer enlace tras pulsar Tab).
- [ ] **Step 2:** Run `npm run test:e2e`. Expected: FAIL en los tests nuevos.
- [ ] **Step 3:** Maquetar según la propuesta C: cabecera con monograma GS; hero a dos columnas (texto + foto 4:5, radio 24 px); proyecto destacado con captura en marco y hoja de ruta de cuatro fases; experiencia con trayectoria (fechas en mono) y casos en tres columnas; cómo trabajo y formación lado a lado (3:2); contacto en bloque final. Una columna por debajo de 820 px.
- [ ] **Step 4:** Run todos los checks. Expected: PASS. Capturas de `/es` y `/en` en 1280 px y 390 px, en los dos temas, para revisión visual; corregir lo que se vea mal.
- [ ] **Step 5: Commit** — «fase 3: maquetación de cabecera y secciones».

### Task 3: Bloques de código con animación de escritura

**Files:**
- Create: `app/[lang]/code/TypedLines.tsx`, `TypedLines.test.tsx`, `CodeWindow.tsx` + `CodeWindow.module.css`
- Modify: `app/[lang]/sections/HowIWork.tsx`, `app/[lang]/sections/Education.tsx`; Create: `e2e/animaciones.spec.ts`

**Interfaces:**
- Produces: `type CodeToken = { text: string; kind?: "keyword" | "string" | "comment" | "prompt" }` y `type CodeLine = CodeToken[]`.
- Produces: `TypedLines({ lines, speed = 18 }: { lines: CodeLine[]; speed?: number })`, componente cliente. Renderiza el texto completo en un elemento solo para lectores de pantalla y la versión animada con `aria-hidden`. Empieza a escribir cuando el bloque entra en pantalla (`IntersectionObserver`, umbral 0.4), escribe una sola vez, muestra un cursor al final y, con `prefers-reduced-motion: reduce`, pinta todo al instante. En el servidor y sin JavaScript, el texto aparece completo.
- Produces: `CodeWindow({ title, children })`, marco con la barra del nombre de archivo o «terminal».
- `HowIWork` construye las líneas de `asi-entrego-un-proyecto.ts` con identificadores en inglés y los comentarios de `content.howIWork.steps`. `Education` construye `$ ls education/studies` y `$ ls education/certifications` con sus entradas.

- [ ] **Step 1: Tests que fallan.** Unit (con `IntersectionObserver` y `matchMedia` simulados y temporizadores falsos): antes de entrar en pantalla el texto visible está vacío y el texto para lectores está completo; tras entrar y avanzar los temporizadores, el texto visible es el completo; con «reducir movimiento», el texto visible está completo sin avanzar temporizadores; no vuelve a escribirse al salir y volver a entrar. E2E: al hacer scroll hasta «Cómo trabajo», en menos de 5 s el bloque muestra el último comentario; con `reducedMotion: "reduce"` lo muestra de inmediato; consola sin errores.
- [ ] **Step 2:** Run `npm test` y `npm run test:e2e`. Expected: FAIL.
- [ ] **Step 3:** Implementar `TypedLines` y `CodeWindow` y usarlos en las dos secciones.
- [ ] **Step 4:** Run todos los checks. Expected: PASS.
- [ ] **Step 5: Commit** — «fase 3: bloques de código con animación de escritura».

### Task 4: Animaciones a, b y c y accesibilidad

**Files:**
- Modify: `app/[lang]/sections/Hero.tsx`, `app/[lang]/sections/FeaturedProject.tsx`, `app/globals.css`
- Create: `e2e/accesibilidad.spec.ts`

**Interfaces:**
- Consumes: `TypedLines` (Task 3) para el saludo de la cabecera (propuesta a).

- [ ] **Step 1: Tests que fallan.** E2E con `@axe-core/playwright`: sin infracciones `serious` ni `critical` en `/es` y `/en`, en tema oscuro y claro. Saludo (a): se escribe al cargar y con «reducir movimiento» aparece completo. Hoja de ruta (b): la barra llega a la fase actual al entrar en pantalla y con «reducir movimiento» está llena desde el principio. Tema (c): `html` tiene `transition` de colores de 200 ms salvo con «reducir movimiento».
- [ ] **Step 2:** Run `npm run test:e2e`. Expected: FAIL (axe aún no instalado o sin configurar).
- [ ] **Step 3:** Instalar `@axe-core/playwright`, implementar las animaciones a, b y c y corregir lo que señale axe.
- [ ] **Step 4:** Run todos los checks y revisión visual final con capturas. Expected: PASS.
- [ ] **Step 5: Commit y push** — «fase 3: animaciones y accesibilidad»; `git push -u origin fase-3-diseno`; CI en verde.

### Entrega de la fase

- [ ] Revisión final de la rama y crítica de diseño (design-critique) antes de la PR.
- [ ] PR `fase-3-diseno` → `main` con capturas en escritorio y móvil, en los dos temas.
- [ ] Marcar la fase 3 en el plan del proyecto cuando Gustavo fusione la PR.
