import { kobanPrivacyPaths } from "@/i18n/routes";
import type { Content } from "./types";

export const en: Content = {
  meta: {
    title: "Gustavo Sandin Carral · Frontend Developer",
    description:
      "Frontend developer working with React and Next.js, with over 10 years building software and moving towards project leadership.",
    ogImageAlt: "Gustavo Sandin Carral, frontend developer (React / Next.js)",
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
    greeting: "> hi, I'm Gustavo Sandin Carral",
    headline: "I build, organise and deliver.",
    role: "Frontend Developer · React / Next.js",
    summary:
      "Over 10 years building software, from Java EE back ends to React and Next.js front ends. I take interfaces to production with tests and, when a team gets stuck, I propose a plan. I'm studying for PMI's CAPM certification to move into project leadership.",
    viewProjects: "See projects",
    contactMe: "Get in touch",
    photoAlt: "Gustavo Sandin Carral",
  },
  project: {
    title: "Featured project",
    name: "Koban",
    description:
      "Android app to manage your personal finances: accounts, expenses, income and transfers. Built with React and Capacitor.",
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
      { label: "Role", value: "The whole product, solo" },
      { label: "Model", value: "Free with in-app purchases" },
      { label: "Stack", value: "React, Capacitor, Android" },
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
        description: "For the client Mango, rotating across product squads.",
      },
      {
        dates: "Jul 2020 – Aug 2022",
        role: "Frontend Developer",
        company: "DyCare",
        description:
          "Components and pages in Angular for a telerehabilitation startup: motion sensors let the physiotherapist check whether the patient performs the exercises correctly.",
      },
      {
        dates: "Apr 2015 – Jun 2020",
        role: "Java EE Developer",
        company: "Programaria",
        description:
          "Complete applications, back end to front end, for Hospital del Mar in Barcelona and the Agència de Residus de Catalunya.",
      },
    ],
    cases: [
      {
        label: "Featured case · Michael Page / Mango",
        title: "Unblocking a stalled squad",
        context:
          "A squad with work ahead and no clear plan for where to start or who would take each task.",
        action:
          "I took the initiative and proposed an order of work. The team agreed.",
        result: "The squad got moving again and we shipped on time.",
      },
      {
        label: "Featured case · Programaria",
        title: "Training a colleague to work independently",
        context: "A team member had to start developing with Java EE.",
        action: "I took charge of training them in Java EE development.",
        result:
          "They went on to run their own project and deliver what was asked of them on their own.",
      },
    ],
    labels: { context: "Context", action: "Action", result: "Result" },
  },
  howIWork: {
    title: "How I work",
    fileName: "how-i-deliver-a-project.ts",
    steps: [
      "1. Understand before writing code",
      "2. The team knows who does what",
      "3. If something goes wrong, I flag it early",
      "4. Nothing ships without tests",
      "5. AI helps; the decisions are mine",
    ],
  },
  builtWithAi: {
    title: "Built with AI, decided by me",
    description:
      "I built this site with Claude Code: the AI wrote much of the code, while I made the design decisions, reviewed every phase and approved every change.",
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
    certifications: [
      { label: "in progress", name: "CAPM · PMI" },
      { label: "2024", name: "CAPM Exam Prep Course · PMTraining" },
      { label: "ok", name: "Claude Code 101 · Claude Academy" },
      {
        label: "ok",
        name: "MCP course: connecting LLMs and agents to external apps",
      },
      { label: "ok", name: "AI For Everyone" },
    ],
  },
  contact: {
    title: "Does your team need someone who delivers?",
    subtitle: "A developer today, with an eye on leading projects.",
    email: "gustavo@sandincarral.es",
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/gsandin" },
      { label: "GitHub", href: "https://github.com/Tsugoba" },
      { label: "CV (PDF)", href: "/cv/CV-Gustavo-Sandin-Carral-EN.pdf" },
    ],
  },
  notFound: { title: "Page not found", backHome: "Back to home" },
};
