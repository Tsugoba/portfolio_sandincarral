# Tailwind CSS y shadcn/ui

**Objetivo:** pasar los estilos a Tailwind CSS 4 y usar shadcn/ui donde aporte, sin cambiar el aspecto de la web. Son dos tecnologías muy pedidas en los puestos de frontend.

## Opciones

| Opción | Pega |
| --- | --- |
| **A. Migración completa, mismo aspecto (elegida)** | Toca casi todos los componentes |
| B. Solo en lo nuevo | Dos sistemas de estilos mezclados |
| C. Adoptar también el estilo de shadcn/ui | La web pierde personalidad |

## Primera PR: Tailwind

- El tema vive en `app/globals.css`, con los nombres de color de shadcn/ui.
- Los CSS Modules desaparecen. Las secciones repetidas comparten `Section`, y las fases de Koban pasan a `RoadmapSteps`.
- README también en inglés, enlazado desde `/en`.

## Segunda PR: shadcn/ui

- `Button` (contacto, cabecera, tema y carrusel), `Card` (proyecto, experiencia y contacto) y `Progress` (hoja de ruta), con los colores de la web.
- No se cambian el carrusel ni el menú móvil: ya funcionan y son accesibles, y sus equivalentes añadirían JavaScript sin mejorar nada.

## Comprobaciones de cada PR

- Capturas de antes y después comparadas píxel a píxel: 320, 390, 768, 960 y 1280 px, en claro y oscuro.
- Lint, tipos, tests unitarios y e2e.
- Lighthouse: rendimiento ≥ 90, accesibilidad 100, buenas prácticas ≥ 95 y SEO 100.
