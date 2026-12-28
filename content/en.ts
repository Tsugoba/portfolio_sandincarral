import { kobanPrivacyPaths } from "@/i18n/routes";
import type { Content } from "./types";

export const en: Content = {
  meta: {
    title: "Gustavo Sandín Carral · Frontend Developer",
    description:
      "Frontend developer working with React and Next.js, with over 10 years building software and moving towards project leadership.",
    ogImageAlt: "Gustavo Sandín Carral, frontend developer (React / Next.js)",
  },
  nav: {
    projects: "Projects",
    experience: "Experience",
    howIWork: "How I work",
    contact: "Contact",
    language: "Language",
    sections: "Sections",
    openMenu: "Menu",
    themeToLight: "Light mode",
    themeToDark: "Dark mode",
  },
  hero: {
    greeting: "> hi, I'm Gustavo Sandín Carral",
    headline: "I build, organise and deliver.",
    role: "Frontend Developer · React / Next.js",
    summary:
      "Over 10 years building software, now with React and Next.js for Mango, through Michael Page. I come from Angular and Java EE, so I understand the back end too. I deliver with tests and, when the team gets stuck, I propose a plan. I'm studying for PMI's CAPM to grow into project management.",
    viewProjects: "See projects",
    contactMe: "Get in touch",
    photoAlt: "Gustavo Sandín Carral",
  },
  project: {
    title: "Featured project",
    name: "Koban",
    description:
      "Android app that shows you where your money goes. Log an expense in seconds, set budgets that warn you before you overspend, and get a clear summary every week. No sign-up, no ads, no connection needed.",
    gallery: {
      label: "Koban screenshots",
      previous: "Previous screenshot",
      next: "Next screenshot",
      of: "of",
      screenshots: [
        {
          src: "/koban-home-en.png",
          alt: "Koban home screen: total balance, income and expenses for the month",
        },
        {
          src: "/koban-transactions-en.png",
          alt: "Transactions in Koban: expenses and income grouped by day, with search and filters",
        },
        {
          src: "/koban-budgets-en.png",
          alt: "Budgets in Koban: spent and remaining amounts for each category",
        },
        {
          src: "/koban-weekly-summary-en.png",
          alt: "Weekly summary in Koban: balance and comparison with the previous week",
        },
        {
          src: "/koban-privacy-en.png",
          alt: "Koban in dark mode: no sign-up, no servers, and data encrypted on the phone",
        },
      ],
    },
    facts: [
      { label: "Role", value: "The whole product, solo and with help from AI" },
      { label: "Model", value: "Free, with a one-time Pro upgrade" },
      {
        label: "Stack",
        value:
          "React, TypeScript, Capacitor, encrypted SQLite and Tailwind CSS",
      },
    ],
    privacy: { label: "Privacy policy", href: kobanPrivacyPaths.en },
    roadmap: {
      title: "Roadmap",
      phase: "phase 3 of 4",
      steps: [
        { name: "Idea and scope", status: "done", statusText: "Done" },
        { name: "Development", status: "done", statusText: "Done" },
        {
          name: "Testing on Google Play",
          status: "in-progress",
          statusText: "In progress",
        },
        { name: "Release", status: "next", statusText: "Next" },
      ],
    },
  },
  experience: {
    title: "Experience",
    jobs: [
      {
        current: true,
        dates: "Aug 2022 – present",
        role: "Frontend Developer",
        company: "Michael Page",
        description:
          "Development for Mango, rotating across product squads. Mango changed its stack and the team had to learn new technologies.",
        stages: [
          {
            dates: "Feb 2024 – present",
            title: "React and Next.js",
            description:
              "Frontend development, tested with Playwright and Vitest.",
          },
          {
            dates: "Aug 2022 – Feb 2024",
            title: "Angular, with Java and Kotlin",
            description:
              "Frontend development, back-end contributions and real-time data with Kafka, tested with Cypress and Jest.",
          },
        ],
      },
      {
        dates: "Jul 2020 – Aug 2022",
        role: "Frontend Developer",
        company: "DyCare",
        description:
          "Components and pages in Angular for a telerehabilitation startup. Sensors capture the patient's movement, and the physiotherapist can see whether the exercises are done correctly.",
      },
      {
        dates: "Apr 2015 – Jun 2020",
        role: "Java EE Developer",
        company: "Programaria",
        description:
          "Complete applications, back end to front end, for Hospital del Mar and the Agència de Residus de Catalunya. Java EE with EJB and JSF, REST and SOAP APIs, and maintenance of the GlassFish and WebLogic servers.",
      },
    ],
    cases: [
      {
        label: "Featured case · Michael Page / Mango",
        title: "Unblocking a stalled squad",
        context:
          "We were four developers and a PO, and the developers organised the sprint ourselves. We had to prioritise the tasks and decide how to solve them, and there was no clear plan.",
        action:
          "I took the initiative and proposed what order to do the tasks in and how to solve them. The whole team agreed.",
        result: "The squad got moving again and we delivered on time.",
      },
      {
        label: "Featured case · Programaria",
        title: "Training a colleague to work independently",
        context: "A team member had to start developing with Java EE.",
        action:
          "I explained key programming concepts, clean code, TDD and how Java EE works, and we did pair programming.",
        result:
          "In about six months they were running their own project independently.",
      },
    ],
    labels: { context: "Context", action: "Action", result: "Result" },
  },
  howIWork: {
    title: "How I work",
    fileName: "how-i-deliver-a-project.ts",
    steps: [
      "1. Understand the problem first",
      "2. We agree on order and owners",
      "3. I flag problems early",
      "4. I write code, with AI's help",
      "5. Nothing ships without tests",
      "6. I review and I decide",
    ],
  },
  builtWithAi: {
    title: "Built with AI, decided by me",
    description:
      "On this site, AI (Claude Code) wrote almost all of the code. I decided what to build and how, reviewed every phase and approved every change.",
    cta: "How I built this site with AI",
    href: "https://github.com/Tsugoba/portfolio_sandincarral/blob/main/README.en.md#how-i-built-this-site-with-ai",
    consoleHint: "Poking around the code? Type “claude” anywhere on the page.",
    easterEgg:
      "Hi! I'm the pair programmer behind this site. The decisions, though, are Gustavo's.",
  },
  education: {
    title: "Education",
    studies: [
      {
        period: "2011–2015",
        name: "Computer Engineering · Universitat de Barcelona",
      },
    ],
    certifications: [{ label: "in progress", name: "CAPM · PMI" }],
    courses: [
      { label: "2026", name: "CAPM Exam Prep Course · PMTraining" },
      { label: "2026", name: "Claude Code 101 · Claude Academy" },
      { label: "2026", name: "Claude 101 · Claude Academy" },
      { label: "2025", name: "MCP: LLMs and agents with apps · Udemy" },
      { label: "2025", name: "AI For Everyone · DeepLearning.AI" },
      { label: "2022", name: "Kotlin from scratch · Udemy" },
      { label: "2020", name: "Spring Boot Fundamentals · Udemy" },
    ],
  },
  contact: {
    title: "Does your team need someone who delivers?",
    subtitle: "A developer today, with an eye on leading projects.",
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
        href: "/cv/CV-Gustavo-Sandin-Carral-EN.pdf",
      },
    ],
  },
  notFound: { title: "Page not found", backHome: "Back to home" },
};
