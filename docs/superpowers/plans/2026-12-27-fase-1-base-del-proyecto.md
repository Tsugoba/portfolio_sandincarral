# Fase 1 · Base del proyecto — Plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Dejar un proyecto Next.js que compila, pasa lint, typecheck, tests unitarios y e2e, y los ejecuta en CI en cada push.

**Architecture:** App Router de Next.js con una página de inicio mínima (nombre y rol) que sirve de diana para los tests. Vitest + Testing Library para componentes, Playwright contra el build de producción para la navegación. GitHub Actions ejecuta todo.

**Tech Stack:** Node 22, npm, Next.js 16, React, TypeScript, ESLint (config de Next), Vitest 5 + @testing-library/react + jsdom, Playwright 1.66 (Chromium), GitHub Actions.

**Spec:** `docs/superpowers/specs/2026-12-27-portfolio-design.md`

## Global Constraints

- Node `>=22` (campo `engines` y `node-version: 22` en CI).
- Gestor de paquetes: npm, con `package-lock.json` versionado; CI usa `npm ci`.
- TypeScript en modo `strict`.
- `<html lang="es">` en esta fase (los idiomas llegan en la fase 2).
- Texto de la página de inicio provisional: h1 `Gustavo Sandin Carral`, subtítulo `Desarrollador Frontend · React / Next.js`.
- `<title>`: `Gustavo Sandin Carral · Desarrollador Frontend`.
- Rama de trabajo: `fase-1-base`; se fusiona a `main` tras la revisión de Gustavo.

## Review Focus

1. Móvil (390 px de ancho): la página no debe tener scroll horizontal → test e2e en Task 3.
2. Ruta inexistente (`/no-existe`): debe responder 404 con una página propia, no un error → test e2e en Task 3.
3. Atributo `lang="es"` en `<html>` (lectores de pantalla y SEO) → test e2e en Task 3.
4. Un error de lint o de tipos debe romper el CI, no solo avisar → Task 4 (pasos separados que fallan con código ≠ 0).
5. Instalación reproducible: un `npm ci` en limpio debe funcionar con el lockfile → Task 4 (CI usa `npm ci`).

---

### Task 1: Proyecto Next.js con TypeScript y ESLint

**Files:**
- Create: `package.json`, `package-lock.json`, `tsconfig.json`, `next.config.ts`, `eslint.config.mjs`, `.gitignore`, `next-env.d.ts`
- Create: `app/layout.tsx`, `app/page.tsx`, `app/not-found.tsx`
- Create: `README.md`

**Interfaces:**
- Produces: `app/page.tsx` exporta por defecto `Home(): JSX.Element` con un `<h1>` y un `<p>` con los textos de Global Constraints. `app/layout.tsx` exporta `metadata` con el `title` de Global Constraints y `RootLayout({ children })`. `app/not-found.tsx` muestra el h1 `Página no encontrada` y un enlace `Volver al inicio` a `/`.
- Scripts de `package.json`: `dev`, `build`, `start`, `lint` (`eslint .`), `typecheck` (`tsc --noEmit`).

- [ ] **Step 1:** Generar el proyecto con `npx create-next-app@16 . --ts --eslint --app --no-src-dir --no-tailwind --import-alias "@/*" --use-npm`. Borrar el contenido de ejemplo de `app/page.tsx`, `public/` y los CSS de ejemplo.
- [ ] **Step 2:** Escribir `app/layout.tsx`, `app/page.tsx` y `app/not-found.tsx` según Interfaces. Añadir `engines.node: ">=22"` y el script `typecheck`.
- [ ] **Step 3:** Verificar. Run: `npm run lint && npm run typecheck && npm run build`. Expected: los tres terminan sin errores.
- [ ] **Step 4:** README con: qué es, stack, cómo arrancarlo (`npm ci`, `npm run dev`) y la tabla de scripts.
- [ ] **Step 5: Commit** — `git add -A && git commit -m "fase 1: proyecto Next.js con TypeScript y ESLint"`

### Task 2: Tests unitarios con Vitest

**Files:**
- Create: `vitest.config.ts`, `vitest.setup.ts`
- Test: `app/page.test.tsx`
- Modify: `package.json` (script `test`: `vitest run`; `test:watch`: `vitest`)

**Interfaces:**
- Consumes: `Home` de `app/page.tsx` (Task 1).
- Produces: comando `npm test` (usado en Task 4).

- [ ] **Step 1: Write the failing test** — `app/page.test.tsx`:

```tsx
import { render, screen } from '@testing-library/react';
import Home from './page';

test('muestra el nombre como encabezado principal', () => {
  render(<Home />);
  expect(screen.getByRole('heading', { level: 1, name: 'Gustavo Sandin Carral' })).toBeInTheDocument();
});

test('muestra el rol', () => {
  render(<Home />);
  expect(screen.getByText('Desarrollador Frontend · React / Next.js')).toBeInTheDocument();
});
```

- [ ] **Step 2:** Run `npx vitest run`. Expected: FAIL (sin configuración de jsdom / matchers).
- [ ] **Step 3:** Instalar `vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/jest-dom`. `vitest.config.ts`: plugin react, `environment: 'jsdom'`, `globals: true`, `setupFiles: ['./vitest.setup.ts']`, `include: ['**/*.test.{ts,tsx}']`, excluir `e2e/**`. `vitest.setup.ts` importa `@testing-library/jest-dom/vitest`. Añadir `"types": ["vitest/globals"]` donde haga falta para que `typecheck` pase.
- [ ] **Step 4:** Run `npm test && npm run typecheck`. Expected: 2 tests PASS, typecheck sin errores.
- [ ] **Step 5: Commit** — `git commit -am "fase 1: tests unitarios con Vitest"` (añadiendo los archivos nuevos).

### Task 3: Tests e2e con Playwright

**Files:**
- Create: `playwright.config.ts`
- Test: `e2e/home.spec.ts`
- Modify: `package.json` (script `test:e2e`: `playwright test`), `.gitignore` (`test-results/`, `playwright-report/`)

**Interfaces:**
- Consumes: build de producción (Task 1), `not-found` (Task 1).
- Produces: comando `npm run test:e2e` (usado en Task 4).

- [ ] **Step 1: Write the failing tests** — `e2e/home.spec.ts`, con estos tests y aserciones:
  - `la portada carga con título y nombre`: `goto('/')`; `expect(page).toHaveTitle('Gustavo Sandin Carral · Desarrollador Frontend')`; h1 con nombre `Gustavo Sandin Carral` visible.
  - `el documento está en español`: `expect(page.locator('html')).toHaveAttribute('lang', 'es')`.
  - `en móvil no hay scroll horizontal`: `page.setViewportSize({ width: 390, height: 844 })`, `goto('/')`; `document.documentElement.scrollWidth <= window.innerWidth` es `true`.
  - `una ruta inexistente muestra la página 404`: `const res = await page.goto('/no-existe')`; `expect(res?.status()).toBe(404)`; h1 `Página no encontrada` visible; enlace `Volver al inicio` con `href="/"`.
- [ ] **Step 2:** Instalar `@playwright/test` y `npx playwright install chromium`. Run `npx playwright test`. Expected: FAIL (sin config ni servidor).
- [ ] **Step 3:** `playwright.config.ts`: `testDir: 'e2e'`, solo proyecto `chromium`, `baseURL: 'http://localhost:3000'`, `webServer: { command: 'npm run build && npm run start', url: 'http://localhost:3000', reuseExistingServer: !process.env.CI, timeout: 120_000 }`, `retries: process.env.CI ? 1 : 0`, reporter `html` con `open: 'never'`.
- [ ] **Step 4:** Run `npm run test:e2e`. Expected: 4 tests PASS.
- [ ] **Step 5: Commit** — `git add -A && git commit -m "fase 1: tests e2e con Playwright"`

### Task 4: CI en GitHub Actions

**Files:**
- Create: `.github/workflows/ci.yml`
- Modify: `README.md` (insignia de estado del CI)

**Interfaces:**
- Consumes: scripts `lint`, `typecheck`, `test`, `build`, `test:e2e` (Tasks 1–3).

- [ ] **Step 1:** `ci.yml` con disparadores `push` (todas las ramas) y `pull_request` a `main`; un job `ci` en `ubuntu-latest` con pasos separados: checkout, `actions/setup-node` (`node-version: 22`, `cache: npm`), `npm ci`, `npm run lint`, `npm run typecheck`, `npm test`, `npx playwright install --with-deps chromium`, `npm run test:e2e`; subir `playwright-report/` como artefacto si falla.
- [ ] **Step 2:** Verificar en local el mismo orden en limpio. Run: `rm -rf node_modules .next && npm ci && npm run lint && npm run typecheck && npm test && npm run test:e2e`. Expected: todo en verde.
- [ ] **Step 3:** Comprobar que un error rompe el pipeline: introducir temporalmente una variable sin usar en `app/page.tsx`, ejecutar `npm run lint`, Expected: código de salida ≠ 0; revertir el cambio.
- [ ] **Step 4: Commit y push** — `git add -A && git commit -m "fase 1: CI con GitHub Actions"`; `git push -u origin fase-1-base`.
- [ ] **Step 5:** Verificar en GitHub (`gh run list --branch fase-1-base`) que el workflow termina en `success`.

### Entrega de la fase

- [ ] Resumen para Gustavo (qué y porqué, en español): estructura de carpetas, qué cubre cada tipo de test y qué hace el CI.
- [ ] Marcar la fase 1 en el plan del proyecto (Claude Doc) y esperar su visto bueno antes de fusionar a `main` y empezar la fase 2.
