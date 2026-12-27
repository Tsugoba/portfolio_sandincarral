# Lighthouse · fase 4

Medido el 27-12-2026 con Lighthouse 13.9.1 contra el build de producción en local (`npm run build && npm run start`), Chromium headless. Perfil móvil por defecto (4G lento simulado, CPU ×4) y `--preset=desktop`.

## Puntuaciones

| Página | Perfil | Rendimiento | Accesibilidad | Buenas prácticas | SEO |
| --- | --- | --- | --- | --- | --- |
| `/es` | móvil | 99 | 100 | 100 | 100 |
| `/es` | escritorio | 100 | 100 | 100 | 100 |
| `/en` | móvil | 100 | 100 | 100 | 100 |
| `/en` | escritorio | 100 | 100 | 100 | 100 |

Objetivos del plan: rendimiento ≥ 90, accesibilidad 100, buenas prácticas ≥ 95, SEO 100. Cumplidos.

## Métricas (móvil)

| Página | FCP | LCP | TBT | CLS | Peso total |
| --- | --- | --- | --- | --- | --- |
| `/es` | 0,9 s | 0,9 s | 110 ms | 0 | 305 KiB |
| `/en` | 0,9 s | 0,9 s | 70 ms | 0 | 304 KiB |

## Cambios hechos en esta fase

- **Foto de la cabecera:** en móvil se mostraba como avatar de 112 px pero se descargaba a 1200 px (`sizes` decía `100vw`). Ahora `sizes="(max-width: 820px) 112px, 380px"`, y `priority` (obsoleto en Next 16) pasa a `preload` + `loading="eager"` + `fetchPriority="high"`. Lo protegen dos tests e2e en `diseno.spec.ts`.
- **CV en PDF:** de 1,1 MB a unos 95 KB cada uno. La foto iba incrustada a 800 px (486 ppi); ahora va a 400 px en JPEG (~230 ppi). El texto es idéntico (comprobado con `pdftotext`) y sigue siendo seleccionable.

Las puntuaciones de antes de los cambios no se midieron; el problema de la foto se detectó con el test e2e (descargaba 1200 px en móvil).
