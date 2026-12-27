import type { Contenido } from "./tipos";

export const en: Contenido = {
  meta: {
    titulo: "Gustavo Sandin Carral · Frontend Developer",
    descripcion:
      "Frontend developer working with React and Next.js, with over 10 years building software and moving towards project leadership.",
  },
  nav: {
    proyectos: "Projects",
    experiencia: "Experience",
    comoTrabajo: "How I work",
    contacto: "Contact",
    cambiarIdioma: "Language",
    secciones: "Sections",
  },
  hero: {
    saludo: "> hi, I'm Gustavo Sandin Carral",
    titular: "I build, organise and deliver.",
    rol: "Frontend Developer · React / Next.js",
    resumen:
      "Over 10 years building software, from Java EE back ends to React and Next.js front ends. I take interfaces to production with tests and, when a team gets stuck, I propose a plan. I'm preparing PMI's CAPM to move into project leadership.",
    verProyectos: "See projects",
    contactar: "Get in touch",
    fotoAlt: "Gustavo Sandin Carral",
  },
  proyecto: {
    titulo: "Featured project",
    nombre: "Koban",
    descripcion:
      "Android app to manage your personal finances: accounts, expenses, income and transfers. Built with React and Capacitor.",
    capturaAlt:
      "Koban home screen: total balance, income and expenses for the month",
    datos: [
      { etiqueta: "Role", valor: "The whole product, solo" },
      { etiqueta: "Model", valor: "Free with in-app purchases" },
      { etiqueta: "Stack", valor: "React, Capacitor, Android" },
    ],
    hojaDeRuta: {
      titulo: "Roadmap",
      fase: "phase 3 of 4",
      pasos: [
        { nombre: "Idea and scope", estado: "hecho", estadoTexto: "Done" },
        { nombre: "Development", estado: "hecho", estadoTexto: "Done" },
        {
          nombre: "Testing on Google Play",
          estado: "en-curso",
          estadoTexto: "In progress",
        },
        { nombre: "Release", estado: "proximo", estadoTexto: "Next" },
      ],
    },
  },
  experiencia: {
    titulo: "Experience",
    puestos: [
      {
        fechas: "Aug 2022 – present",
        puesto: "Frontend Developer",
        empresa: "Michael Page",
        descripcion: "For the client Mango, rotating across product squads.",
      },
      {
        fechas: "Jul 2020 – Aug 2022",
        puesto: "Frontend Developer",
        empresa: "DyCare",
        descripcion:
          "Components and pages in Angular for a telerehabilitation startup: motion sensors let the physiotherapist check whether the patient performs the exercises correctly.",
      },
      {
        fechas: "Apr 2015 – Jun 2020",
        puesto: "Java EE Developer",
        empresa: "Programaria",
        descripcion:
          "Complete applications, back end to front end, for Hospital del Mar in Barcelona and the Agència de Residus de Catalunya.",
      },
    ],
    casos: [
      {
        etiqueta: "Featured case · Michael Page / Mango",
        titulo: "Unblocking a stalled squad",
        contexto:
          "A squad with work ahead and no clear plan for where to start or who would take each task.",
        accion:
          "I took the initiative and proposed an order of work. The team agreed.",
        resultado: "The squad got moving again and we shipped the delivery.",
      },
      {
        etiqueta: "Featured case · Programaria",
        titulo: "Training a colleague to autonomy",
        contexto: "A team member had to start developing with Java EE.",
        accion: "I took charge of training them in Java EE development.",
        resultado:
          "They went on to run their own project and deliver what was asked of them on their own.",
      },
    ],
    etiquetas: { contexto: "Context", accion: "Action", resultado: "Result" },
  },
  comoTrabajo: {
    titulo: "How I work",
    archivo: "how-i-deliver-a-project.ts",
    pasos: [
      "1. Understand before writing code",
      "2. The team knows who does what",
      "3. If something goes wrong, I flag it early",
      "4. Nothing ships without tests",
      "5. AI helps; the decisions are mine",
    ],
    enlaceIA: "How I built this site with AI",
  },
  formacion: {
    titulo: "Education",
    estudios: [
      {
        periodo: "2011–2015",
        nombre: "Computer Engineering · Universitat de Barcelona",
      },
    ],
    certificaciones: [
      { etiqueta: "in progress", nombre: "CAPM · PMI" },
      { etiqueta: "2024", nombre: "CAPM Exam Prep Course · PMTraining" },
      { etiqueta: "ok", nombre: "Claude Code 101 · Claude Academy" },
      {
        etiqueta: "ok",
        nombre: "MCP course: connecting LLMs and agents to external apps",
      },
      { etiqueta: "ok", nombre: "AI For Everyone" },
    ],
  },
  contacto: {
    titulo: "Does your team need someone who delivers?",
    subtitulo: "A developer today, with an eye on leading projects.",
    email: "gustavo@sandincarral.es",
    enlaces: [
      { etiqueta: "LinkedIn", href: "https://www.linkedin.com/in/gsandin" },
      { etiqueta: "GitHub", href: "https://github.com/Tsugoba" },
      { etiqueta: "CV (PDF)", href: "/cv/CV-Gustavo-Sandin-Carral-EN.pdf" },
    ],
  },
};
