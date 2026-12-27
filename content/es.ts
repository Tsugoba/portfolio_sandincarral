import type { Contenido } from "./tipos";

export const es: Contenido = {
  meta: {
    titulo: "Gustavo Sandin Carral · Desarrollador Frontend",
    descripcion:
      "Desarrollador frontend con React y Next.js y más de 10 años creando software, en camino a la dirección de proyectos.",
  },
  nav: {
    proyectos: "Proyectos",
    experiencia: "Experiencia",
    comoTrabajo: "Cómo trabajo",
    contacto: "Contacto",
    cambiarIdioma: "Idioma",
    secciones: "Secciones",
  },
  hero: {
    saludo: "> hola, soy Gustavo Sandin Carral",
    titular: "Desarrollo, organizo y entrego.",
    rol: "Desarrollador Frontend · React / Next.js",
    resumen:
      "Más de 10 años desarrollando software, de backend con Java EE a frontend con React y Next.js. Llevo las interfaces a producción con tests y, cuando un equipo se atasca, propongo un plan. Me preparo el CAPM de PMI para dar el salto a la dirección de proyectos.",
    verProyectos: "Ver proyectos",
    contactar: "Contactar",
    fotoAlt: "Gustavo Sandin Carral",
  },
  proyecto: {
    titulo: "Proyecto destacado",
    nombre: "Koban",
    descripcion:
      "App Android para llevar tu gestión financiera: cuentas, gastos, ingresos y transferencias. Hecha con React y Capacitor.",
    capturaAlt:
      "Pantalla de inicio de Koban: saldo total, ingresos y gastos del mes",
    datos: [
      { etiqueta: "Rol", valor: "Todo el producto, en solitario" },
      { etiqueta: "Modelo", valor: "Gratuita con compras dentro de la app" },
      { etiqueta: "Stack", valor: "React, Capacitor, Android" },
    ],
    hojaDeRuta: {
      titulo: "Hoja de ruta",
      fase: "fase 3 de 4",
      pasos: [
        { nombre: "Idea y alcance", estado: "hecho", estadoTexto: "Hecho" },
        { nombre: "Desarrollo", estado: "hecho", estadoTexto: "Hecho" },
        {
          nombre: "Pruebas en Google Play",
          estado: "en-curso",
          estadoTexto: "En curso",
        },
        { nombre: "Publicación", estado: "proximo", estadoTexto: "Próximo" },
      ],
    },
  },
  experiencia: {
    titulo: "Experiencia",
    puestos: [
      {
        fechas: "ago. 2022 – hoy",
        puesto: "Desarrollador Frontend",
        empresa: "Michael Page",
        descripcion: "Con el cliente Mango, rotando entre squads de producto.",
      },
      {
        fechas: "jul. 2020 – ago. 2022",
        puesto: "Desarrollador Frontend",
        empresa: "DyCare",
        descripcion:
          "Componentes y páginas en Angular para una startup de telerrehabilitación: sensores que captan el movimiento del paciente para que el fisioterapeuta compruebe si hace bien los ejercicios.",
      },
      {
        fechas: "abr. 2015 – jun. 2020",
        puesto: "Desarrollador Java EE",
        empresa: "Programaria",
        descripcion:
          "Aplicaciones completas, de backend a frontend, para el Hospital del Mar de Barcelona y la Agència de Residus de Catalunya.",
      },
    ],
    casos: [
      {
        etiqueta: "Caso destacado · Michael Page / Mango",
        titulo: "Desbloquear un squad parado",
        contexto:
          "Un squad con tareas por delante y sin un plan claro de por dónde empezar ni quién se encargaba.",
        accion:
          "Tomé la iniciativa y propuse un orden de trabajo. El equipo lo aceptó.",
        resultado: "El squad se desbloqueó y sacamos la entrega adelante.",
      },
      {
        etiqueta: "Caso destacado · Programaria",
        titulo: "Formar a un compañero hasta la autonomía",
        contexto:
          "Una persona del equipo tenía que empezar a desarrollar con Java EE.",
        accion: "Me encargué de formarla en el desarrollo con Java EE.",
        resultado:
          "Pasó a llevar su propio proyecto y a desarrollar lo que se le pedía de forma autónoma.",
      },
    ],
    etiquetas: {
      contexto: "Contexto",
      accion: "Acción",
      resultado: "Resultado",
    },
  },
  comoTrabajo: {
    titulo: "Cómo trabajo",
    archivo: "asi-entrego-un-proyecto.ts",
    pasos: [
      "1. Entender antes de escribir código",
      "2. El equipo sabe quién hace qué",
      "3. Si algo se tuerce, aviso pronto",
      "4. Nada sale sin tests",
      "5. La IA ayuda; las decisiones son mías",
    ],
    enlaceIA: "Así construí esta web con IA",
  },
  formacion: {
    titulo: "Formación",
    estudios: [
      {
        periodo: "2011–2015",
        nombre: "Ingeniería Informática · Universitat de Barcelona",
      },
    ],
    certificaciones: [
      { etiqueta: "en curso", nombre: "CAPM · PMI" },
      { etiqueta: "2024", nombre: "CAPM Exam Prep Course · PMTraining" },
      { etiqueta: "ok", nombre: "Claude Code 101 · Claude Academy" },
      {
        etiqueta: "ok",
        nombre: "Curso de MCP: LLMs y agentes con apps externas",
      },
      { etiqueta: "ok", nombre: "AI For Everyone" },
    ],
  },
  contacto: {
    titulo: "¿Tu equipo necesita a alguien que entregue?",
    subtitulo: "Desarrollador hoy, con la vista puesta en liderar proyectos.",
    email: "gustavo@sandincarral.es",
    enlaces: [
      { etiqueta: "LinkedIn", href: "https://www.linkedin.com/in/gsandin" },
      { etiqueta: "GitHub", href: "https://github.com/Tsugoba" },
      { etiqueta: "CV (PDF)", href: "/cv/CV-Gustavo-Sandin-Carral-ES.pdf" },
    ],
  },
};
