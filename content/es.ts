import { kobanPrivacyPaths } from "@/i18n/routes";
import type { Content } from "./types";

export const es: Content = {
  meta: {
    title: "Gustavo Sandín Carral · Desarrollador Frontend",
    description:
      "Desarrollador frontend con React y Next.js y más de 10 años creando software, en camino a la dirección de proyectos.",
    ogImageAlt:
      "Gustavo Sandín Carral, desarrollador frontend (React / Next.js)",
  },
  nav: {
    projects: "Proyectos",
    experience: "Experiencia",
    howIWork: "Cómo trabajo",
    contact: "Contacto",
    language: "Idioma",
    sections: "Secciones",
    openMenu: "Menú",
    themeToLight: "Modo claro",
    themeToDark: "Modo oscuro",
  },
  hero: {
    greeting: "> hola, soy Gustavo Sandín Carral",
    headline: "Programo, organizo y entrego.",
    role: "Desarrollador Frontend · React / Next.js",
    summary:
      "Más de 10 años creando software, hoy con React y Next.js para Mango, a través de Michael Page. Vengo de Angular y Java EE, así que también entiendo el backend. Entrego con tests y, cuando el equipo se atasca, propongo un plan. Preparo el CAPM de PMI para crecer hacia la dirección de proyectos.",
    viewProjects: "Ver proyectos",
    contactMe: "Contactar",
    photoAlt: "Gustavo Sandín Carral",
  },
  project: {
    title: "Proyecto destacado",
    name: "Koban",
    description:
      "App Android para saber en qué se te va el dinero. Apuntas un gasto en segundos, pones presupuestos que te avisan antes de pasarte y cada semana ves un resumen claro. Sin registro, sin anuncios y sin conexión.",
    gallery: {
      label: "Capturas de Koban",
      previous: "Captura anterior",
      next: "Captura siguiente",
      of: "de",
      screenshots: [
        {
          src: "/koban-inicio-es.png",
          alt: "Pantalla de inicio de Koban: saldo total, ingresos y gastos del mes",
        },
        {
          src: "/koban-movimientos-es.png",
          alt: "Movimientos en Koban: gastos e ingresos agrupados por día, con buscador y filtros",
        },
        {
          src: "/koban-presupuestos-es.png",
          alt: "Presupuestos en Koban: lo gastado y lo que queda en cada categoría",
        },
        {
          src: "/koban-resumen-semanal-es.png",
          alt: "Resumen semanal en Koban: balance y comparación con la semana anterior",
        },
        {
          src: "/koban-privacidad-es.png",
          alt: "Koban en modo oscuro: sin registro ni servidores, con los datos cifrados en el móvil",
        },
      ],
    },
    facts: [
      {
        label: "Rol",
        value: "Todo el producto, en solitario y con ayuda de IA",
      },
      { label: "Modelo", value: "Gratis, con versión Pro de pago único" },
      {
        label: "Stack",
        value: "React, TypeScript, Capacitor, SQLite cifrado y Tailwind CSS",
      },
    ],
    privacy: { label: "Política de privacidad", href: kobanPrivacyPaths.es },
    roadmap: {
      title: "Hoja de ruta",
      phase: "fase 3 de 4",
      steps: [
        { name: "Idea y alcance", status: "done", statusText: "Hecho" },
        { name: "Desarrollo", status: "done", statusText: "Hecho" },
        {
          name: "Pruebas en Google Play",
          status: "in-progress",
          statusText: "En curso",
        },
        { name: "Publicación", status: "next", statusText: "Próximo" },
      ],
    },
  },
  experience: {
    title: "Experiencia",
    jobs: [
      {
        current: true,
        dates: "ago. 2022 – hoy",
        role: "Desarrollador Frontend",
        company: "Michael Page",
        description:
          "Desarrollo para Mango, rotando entre squads de producto. Mango cambió de stack y el equipo tuvo que aprender tecnologías nuevas.",
        stages: [
          {
            dates: "feb. 2024 – hoy",
            title: "React y Next.js",
            description:
              "Desarrollo frontend, con tests en Playwright y Vitest.",
          },
          {
            dates: "ago. 2022 – feb. 2024",
            title: "Angular, con Java y Kotlin",
            description:
              "Desarrollo frontend, aportaciones al backend y datos en tiempo real con Kafka, con tests en Cypress y Jest.",
          },
        ],
      },
      {
        dates: "jul. 2020 – ago. 2022",
        role: "Desarrollador Frontend",
        company: "DyCare",
        description:
          "Componentes y páginas en Angular para una startup de telerrehabilitación. Unos sensores captan el movimiento del paciente y el fisioterapeuta ve si hace bien los ejercicios.",
      },
      {
        dates: "abr. 2015 – jun. 2020",
        role: "Desarrollador Java EE",
        company: "Programaria",
        description:
          "Aplicaciones completas, de backend a frontend, para el Hospital del Mar y la Agència de Residus de Catalunya. Java EE con EJB y JSF, APIs REST y SOAP, y mantenimiento de los servidores GlassFish y WebLogic.",
      },
    ],
    cases: [
      {
        label: "Caso destacado · Michael Page / Mango",
        title: "Desbloquear un squad parado",
        context:
          "Éramos cuatro desarrolladores y un PO, y los desarrolladores nos organizábamos el sprint. Había que priorizar las tareas y decidir cómo resolverlas, y no había un plan claro.",
        action:
          "Tomé la iniciativa y propuse en qué orden hacer las tareas y cómo resolverlas. Todo el equipo estuvo de acuerdo.",
        result: "El squad se desbloqueó y entregamos a tiempo.",
      },
      {
        label: "Caso destacado · Programaria",
        title: "Formar a un compañero hasta la autonomía",
        context:
          "Una persona del equipo tenía que empezar a desarrollar con Java EE.",
        action:
          "Le expliqué los conceptos clave de programación, clean code, TDD y cómo funciona Java EE, y programamos juntos (pair programming).",
        result:
          "En unos seis meses pasó a llevar su propio proyecto de forma autónoma.",
      },
    ],
    labels: {
      context: "Contexto",
      action: "Acción",
      result: "Resultado",
    },
  },
  howIWork: {
    title: "Cómo trabajo",
    fileName: "asi-entrego-un-proyecto.ts",
    steps: [
      "1. Primero entiendo el problema",
      "2. Acordamos orden y reparto",
      "3. Si algo falla, aviso pronto",
      "4. Programo, con la IA de apoyo",
      "5. Nada sale sin tests",
      "6. Reviso y decido yo",
    ],
  },
  builtWithAi: {
    title: "Hecha con IA, decidida por mí",
    description:
      "En esta web, la IA (Claude Code) escribió casi todo el código. Yo decidí qué se hacía y cómo, revisé cada fase y aprobé cada cambio.",
    cta: "Cómo construí esta web con IA",
    href: "https://github.com/Tsugoba/portfolio_sandincarral#cómo-construí-esta-web-con-ia",
    consoleHint: "¿Curioseando el código? Escribe «claude» en la página.",
    easterEgg:
      "¡Hola! Soy el compañero de pair programming de esta web. Las decisiones, eso sí, son de Gustavo.",
  },
  education: {
    title: "Formación",
    studies: [
      {
        period: "2011–2015",
        name: "Ingeniería Informática · Universitat de Barcelona",
      },
    ],
    certifications: [{ label: "en curso", name: "CAPM · PMI" }],
    courses: [
      { label: "2026", name: "CAPM Exam Prep Course · PMTraining" },
      { label: "2026", name: "Claude Code 101 · Claude Academy" },
      { label: "2026", name: "Claude 101 · Claude Academy" },
      { label: "2025", name: "MCP: LLMs y agentes con apps · Udemy" },
      { label: "2025", name: "AI For Everyone · DeepLearning.AI" },
      { label: "2022", name: "Kotlin desde cero · Udemy" },
      { label: "2020", name: "Spring Boot Fundamentals · Udemy" },
    ],
  },
  contact: {
    title: "¿Tu equipo necesita a alguien que entregue?",
    subtitle: "Desarrollador hoy, con la vista puesta en liderar proyectos.",
    email: "gustavo@sandincarral.es",
    links: [
      {
        icon: "linkedin",
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/gsandin",
      },
      { icon: "github", label: "GitHub", href: "https://github.com/Tsugoba" },
      {
        icon: "cv",
        label: "CV (PDF)",
        href: "/cv/CV-Gustavo-Sandin-Carral-ES.pdf",
      },
    ],
  },
  notFound: { title: "Página no encontrada", backHome: "Volver al inicio" },
};
