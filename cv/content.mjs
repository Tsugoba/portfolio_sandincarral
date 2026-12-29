// Textos del CV por idioma. **así** marca la negrita.
// Si cambias un dato aquí, revisa que coincida con content/es.ts y content/en.ts.

const contact = [
  { icon: "pin", text: "L’Hospitalet de Llobregat, Barcelona" },
  {
    icon: "mail",
    text: "gustavo@sandincarral.es",
    href: "mailto:gustavo@sandincarral.es",
  },
  {
    icon: "linkedin",
    text: "linkedin.com/in/gsandin",
    href: "https://www.linkedin.com/in/gsandin",
  },
  {
    icon: "github",
    text: "github.com/Tsugoba",
    href: "https://github.com/Tsugoba",
  },
  { icon: "globe", text: "sandincarral.es", href: "https://sandincarral.es" },
];

const stack = ["React · Next.js · Angular", "TypeScript", "Java · Kotlin"];
const tools = ["Playwright · Vitest", "Cypress · Jest", "Git · Docker · Kafka"];

const es = {
  role: "Desarrollador Frontend · React / Next.js",
  contact,
  aside: [
    { title: "Stack técnico", items: stack },
    { title: "Testing y herramientas", items: tools },
    {
      title: "Idiomas",
      items: ["Español – Nativo", "Catalán – Nativo", "Inglés – B1"],
    },
    {
      title: "Certificaciones",
      items: [{ name: "CAPM · PMI", detail: "en curso" }],
    },
    {
      title: "Cursos",
      items: [
        { name: "CAPM Exam Prep Course", detail: "PMTraining · 2026" },
        { name: "Claude Code 101", detail: "Claude Academy · 2026" },
        { name: "Claude 101", detail: "Claude Academy · 2026" },
        { name: "MCP: LLMs y agentes con apps", detail: "Udemy · 2025" },
        { name: "AI For Everyone", detail: "DeepLearning.AI · 2025" },
        { name: "Kotlin desde cero", detail: "Udemy · 2022" },
        { name: "Spring Boot Fundamentals", detail: "Udemy · 2020" },
      ],
    },
  ],
  profile: {
    title: "Perfil",
    text: "Desarrollador con más de 10 años creando software, de **backend con Java EE** a **frontend con React y Next.js**. Tengo un fuerte sentido de la **responsabilidad** y del compromiso con la calidad, y me desenvuelvo bien en **equipo**, ayudando a organizar el trabajo y a sacarlo adelante. Ahora preparo la certificación **CAPM** para crecer hacia la **dirección de proyectos**.",
  },
  experience: {
    title: "Experiencia",
    highlightLabel: "Hito",
    jobs: [
      {
        current: true,
        dates: "ago. 2022 – actualidad",
        company: "Michael Page · cliente Mango",
        role: "Desarrollador Frontend",
        text: "Desarrollo para Mango, rotando entre squads de producto.",
        stages: [
          {
            dates: "feb. 2024 – actualidad",
            title: "React y Next.js",
            text: "Desarrollo frontend, con tests en **Playwright** y **Vitest**.",
          },
          {
            dates: "ago. 2022 – feb. 2024",
            title: "Angular, con Java y Kotlin",
            text: "Desarrollo frontend, aportaciones al backend y datos en tiempo real con **Kafka**, con tests en **Cypress** y **Jest**.",
          },
        ],
        highlight:
          "Cuando un squad se quedó parado sin un plan claro, propuse un orden de trabajo que el equipo adoptó y entregamos a tiempo.",
      },
      {
        dates: "jul. 2020 – ago. 2022",
        company: "DyCare (Bio-sensing Solutions SL)",
        role: "Desarrollador Frontend",
        text: "Componentes y páginas en **Angular** para una startup de telerrehabilitación: sensores que captan el movimiento del paciente para que el fisioterapeuta compruebe si hace bien los ejercicios. Experiencia con **AWS**; **Git** y **CodeCommit**.",
      },
      {
        dates: "abr. 2015 – jun. 2020",
        company: "Programaria",
        role: "Desarrollador Java EE",
        text: "Aplicaciones completas, de backend a frontend, para el **Hospital del Mar** (Barcelona) y la **Agència de Residus de Catalunya**: **EJB** y **JSF**, APIs **REST** y **SOAP**, mantenimiento de **GlassFish** y **WebLogic**.",
        highlight:
          "Formé a una persona del equipo en Java EE hasta que llevó su propio proyecto de forma autónoma.",
      },
    ],
  },
  project: {
    title: "Proyecto personal",
    name: "Koban",
    status: "Android · en pruebas en Google Play",
    text: "App de gestión financiera personal (cuentas, gastos, ingresos y transferencias), hecha en solitario y con ayuda de IA, con **React** y **Capacitor**. Gratis, con versión Pro de pago único.",
  },
  education: {
    title: "Formación",
    dates: "2011 – 2015",
    school: "Universitat de Barcelona",
    degree: "Ingeniería Informática",
    text: "Programación en C, C++, Java y Python, computación paralela (OpenCL, OpenMP, OpenMPI), desarrollo web y apps Android.",
  },
};

const en = {
  role: "Frontend Developer · React / Next.js",
  contact,
  aside: [
    { title: "Tech stack", items: stack },
    { title: "Testing & tools", items: tools },
    {
      title: "Languages",
      items: ["Spanish – Native", "Catalan – Native", "English – B1"],
    },
    {
      title: "Certifications",
      items: [{ name: "CAPM · PMI", detail: "in progress" }],
    },
    {
      title: "Courses",
      items: [
        { name: "CAPM Exam Prep Course", detail: "PMTraining · 2026" },
        { name: "Claude Code 101", detail: "Claude Academy · 2026" },
        { name: "Claude 101", detail: "Claude Academy · 2026" },
        { name: "MCP: LLMs and agents with apps", detail: "Udemy · 2025" },
        { name: "AI For Everyone", detail: "DeepLearning.AI · 2025" },
        { name: "Kotlin from scratch", detail: "Udemy · 2022" },
        { name: "Spring Boot Fundamentals", detail: "Udemy · 2020" },
      ],
    },
  ],
  profile: {
    title: "Profile",
    text: "Developer with over 10 years of experience building software, from **Java EE back ends** to **React and Next.js front ends**. I have a strong sense of **responsibility** and commitment to quality, and I thrive in **team environments** where I help get work organised and delivered. Now preparing the **CAPM** certification to grow into **project leadership**.",
  },
  experience: {
    title: "Experience",
    highlightLabel: "Highlight",
    jobs: [
      {
        current: true,
        dates: "Aug 2022 – Present",
        company: "Michael Page · client Mango",
        role: "Frontend Developer",
        text: "Development for Mango, rotating across product squads.",
        stages: [
          {
            dates: "Feb 2024 – Present",
            title: "React and Next.js",
            text: "Frontend development, tested with **Playwright** and **Vitest**.",
          },
          {
            dates: "Aug 2022 – Feb 2024",
            title: "Angular, with Java and Kotlin",
            text: "Frontend development, back-end contributions and real-time data with **Kafka**, tested with **Cypress** and **Jest**.",
          },
        ],
        highlight:
          "When a squad stalled with no clear plan, I proposed a plan that the team adopted, and we shipped on time.",
      },
      {
        dates: "Jul 2020 – Aug 2022",
        company: "DyCare (Bio-sensing Solutions SL)",
        role: "Frontend Developer",
        text: "Components and pages in **Angular** for a telerehabilitation startup: motion sensors let physiotherapists check whether patients perform their exercises correctly. Exposure to **AWS**; **Git** and **CodeCommit**.",
      },
      {
        dates: "Apr 2015 – Jun 2020",
        company: "Programaria",
        role: "Java EE Developer",
        text: "Complete applications, back end to front end, for **Hospital del Mar** (Barcelona) and the **Agència de Residus de Catalunya**: **EJB** and **JSF**, **REST** and **SOAP** APIs, **GlassFish** and **WebLogic** maintenance.",
        highlight:
          "Trained a colleague in Java EE until they ran their own project autonomously.",
      },
    ],
  },
  project: {
    title: "Personal project",
    name: "Koban",
    status: "Android · in testing on Google Play",
    text: "Personal finance app (accounts, expenses, income and transfers), built solo, with help from AI, using **React** and **Capacitor**. Free, with a one-time Pro upgrade.",
  },
  education: {
    title: "Education",
    dates: "2011 – 2015",
    school: "University of Barcelona",
    degree: "Computer Engineering degree",
    text: "Programming in C, C++, Java and Python, parallel computing (OpenCL, OpenMP, OpenMPI), web development and Android apps.",
  },
};

export const name = ["Gustavo Alejandro", "Sandín Carral"];
export const cv = { es, en };
