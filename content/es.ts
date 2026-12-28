import { kobanPrivacyPaths } from "@/i18n/routes";
import type { Content } from "./types";

export const es: Content = {
  meta: {
    title: "Gustavo Sandin Carral · Desarrollador Frontend",
    description:
      "Desarrollador frontend con React y Next.js y más de 10 años creando software, en camino a la dirección de proyectos.",
    ogImageAlt:
      "Gustavo Sandin Carral, desarrollador frontend (React / Next.js)",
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
    greeting: "> hola, soy Gustavo Sandin Carral",
    headline: "Desarrollo, organizo y entrego.",
    role: "Desarrollador Frontend · React / Next.js",
    summary:
      "Más de 10 años desarrollando software, de backend con Java EE a frontend con React y Next.js. Llevo las interfaces a producción con tests y, cuando un equipo se atasca, propongo un plan. Me preparo el CAPM de PMI para dar el salto a la dirección de proyectos.",
    viewProjects: "Ver proyectos",
    contactMe: "Contactar",
    photoAlt: "Gustavo Sandin Carral",
  },
  project: {
    title: "Proyecto destacado",
    name: "Koban",
    description:
      "App Android para llevar tu gestión financiera: cuentas, gastos, ingresos y transferencias. Hecha con React y Capacitor.",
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
      { label: "Rol", value: "Todo el producto, en solitario" },
      { label: "Modelo", value: "Gratuita con compras dentro de la app" },
      { label: "Stack", value: "React, Capacitor, Android" },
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
        description: "Con el cliente Mango, rotando entre squads de producto.",
      },
      {
        dates: "jul. 2020 – ago. 2022",
        role: "Desarrollador Frontend",
        company: "DyCare",
        description:
          "Componentes y páginas en Angular para una startup de telerrehabilitación: sensores que captan el movimiento del paciente para que el fisioterapeuta compruebe si hace bien los ejercicios.",
      },
      {
        dates: "abr. 2015 – jun. 2020",
        role: "Desarrollador Java EE",
        company: "Programaria",
        description:
          "Aplicaciones completas, de backend a frontend, para el Hospital del Mar de Barcelona y la Agència de Residus de Catalunya.",
      },
    ],
    cases: [
      {
        label: "Caso destacado · Michael Page / Mango",
        title: "Desbloquear un squad parado",
        context:
          "Un squad con tareas por delante y sin un plan claro de por dónde empezar ni quién se encargaba.",
        action:
          "Tomé la iniciativa y propuse un orden de trabajo. El equipo lo aceptó.",
        result: "El squad se desbloqueó y sacamos la entrega adelante.",
      },
      {
        label: "Caso destacado · Programaria",
        title: "Formar a un compañero hasta la autonomía",
        context:
          "Una persona del equipo tenía que empezar a desarrollar con Java EE.",
        action: "Me encargué de formarla en el desarrollo con Java EE.",
        result:
          "Pasó a llevar su propio proyecto y a desarrollar lo que se le pedía de forma autónoma.",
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
      "1. Entender antes de escribir código",
      "2. El equipo sabe quién hace qué",
      "3. Si algo se tuerce, aviso pronto",
      "4. Nada sale sin tests",
      "5. La IA ayuda; las decisiones son mías",
    ],
  },
  builtWithAi: {
    title: "Hecha con IA, decidida por mí",
    description:
      "Construí esta web con Claude Code: la IA escribió buena parte del código y yo decidí el diseño, revisé cada fase y aprobé cada cambio.",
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
    certifications: [
      { label: "en curso", name: "CAPM · PMI" },
      { label: "2024", name: "CAPM Exam Prep Course · PMTraining" },
      { label: "ok", name: "Claude Code 101 · Claude Academy" },
      {
        label: "ok",
        name: "Curso de MCP: LLMs y agentes con apps externas",
      },
      { label: "ok", name: "AI For Everyone" },
    ],
  },
  contact: {
    title: "¿Tu equipo necesita a alguien que entregue?",
    subtitle: "Desarrollador hoy, con la vista puesta en liderar proyectos.",
    email: "gustavo@sandincarral.es",
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/gsandin" },
      { label: "GitHub", href: "https://github.com/Tsugoba" },
      { label: "CV (PDF)", href: "/cv/CV-Gustavo-Sandin-Carral-ES.pdf" },
    ],
  },
  notFound: { title: "Página no encontrada", backHome: "Volver al inicio" },
};
