import type { Textos } from "./content";

export const en: Textos = {
  lang: "en",
  nav: { links: ["About", "Experience", "Projects", "Contact"], inicio: "Home", secoes: "Sections", outroIdioma: ["PT", "/", "Versão em português"] },
  capa: {
    ola: "Hi, my name is",
    lema: "I build from the interface to the database.",
    apresentacao: [
      "I'm a full stack developer from Sergipe, Brazil, working remotely. For 6 years I've been building web and mobile products with React, Node.js and .NET. My most recent work was on ",
      ", a customer service and CRM platform.",
    ],
    projetos: "See projects",
    curriculo: "Download résumé",
    pdf: "/resume-jordan-santos.pdf",
  },
  sobre: {
    titulo: "About me",
    paragrafos: [
      "I started with a technical degree in Systems Development at SENAI in 2018, and I'm studying Information Systems at the Federal University of Sergipe.",
      "Since then I've worked on agribusiness, healthcare and customer service products, including in English with a Canadian team.",
      "Technologies I've been working with:",
    ],
    foto: "Photo of Jordan",
  },
  experiencia: {
    titulo: "Where I've worked",
    itens: [
      { periodo: "Nov 2024 – Jul 2026", empresa: "JetSales Brasil", cargo: "Full Stack Developer", texto: "JetGo platform: React interfaces, a React Native app and NestJS microservices for CRM and WhatsApp, with RabbitMQ, PostgreSQL, MongoDB, Redis, Docker and Kubernetes." },
      { periodo: "2024", empresa: "PrimeSquad", cargo: "Full Stack Developer", texto: "Web and mobile applications with Next.js, React Native and Angular, integrated with corporate product APIs." },
      { periodo: "Mar 2021 – Oct 2023", empresa: "Verity", cargo: "Mid-level Full Stack Developer", texto: "Corporate applications with React, Angular, Ionic, C#/.NET and Node.js, including reporting and service projects." },
      { periodo: "Oct 2020 – Apr 2021", empresa: "PrimeSquad", cargo: "Junior Full Stack Developer", texto: "Features for SuperYoga with Angular, C#/.NET, PostgreSQL and Azure." },
    ],
  },
  projetos: {
    titulo: "Things I've built",
    chamada: "Featured project",
    outros: "Other projects",
    filtrar: "Filter projects by technology",
    todos: "All",
    destaque: {
      nome: "JetGo",
      resumo: "Omnichannel CRM and customer service",
      texto: "I worked on the platform at JetSales, from the microservice to the app. Below is the path a message takes.",
    },
    fluxo: [
      { nome: "WhatsApp", texto: "The customer's message arrives through official and unofficial WhatsApp integrations.", tec: "Gupshup · Notificame · Baileys · whatsmeow" },
      { nome: "Services", texto: "Microservices receive webhooks and expose the platform's REST APIs.", tec: "Node.js · NestJS · Express · Prisma" },
      { nome: "Queue", texto: "Events go through messaging to be processed across services.", tec: "RabbitMQ" },
      { nome: "Data", texto: "Conversations and CRM data live in relational and document databases, with Redis in support.", tec: "PostgreSQL · MongoDB · Redis" },
      { nome: "Agent", texto: "The conversation shows up in real time on the web and in the app, which I helped publish on the Play Store and App Store.", tec: "WebSockets · React · React Native" },
    ],
    lista: [
      { nome: "Progerar / Zoetis", area: "Agribusiness", texto: "Registration and tracking of bovine artificial insemination, with an emphasis on reports and corporate workflows.", stack: ["React", "C#/.NET", "PostgreSQL", "AWS", "Docker"] },
      { nome: "Atento", area: "Customer service", texto: "Compression and analysis of telemarketing audio, with transcription and AI applied to service quality assessment.", stack: ["C#/.NET", "Next.js", "FFmpeg", "Tesseract", "PostgreSQL", "AWS"] },
      { nome: "3iQ", area: "Crypto assets", texto: "Portfolio and newsletter for a brokerage, working remotely in English with a Canadian team.", stack: ["Next.js", "Sanity"] },
      { nome: "SulAmérica", area: "Healthcare", texto: "Ionic version migration in the mobile app and an AI-assisted tool to help write unit tests.", stack: ["Ionic", "Angular", "TypeScript"] },
      { nome: "Milvus", area: "IT support", texto: "Device monitoring, ticket management, dashboards, advanced filters and SLA tracking.", stack: ["React", "Node.js", "NestJS"] },
      { nome: "KidSafe", area: "Computer vision", texto: "Daycare monitoring to identify falls, aggression and intrusions.", stack: ["Python", "Flask", "YOLO", "React"] },
      { nome: "SilvIA", area: "Mobile and TV", texto: "Video calls between elderly people and their families, with leisure features and activities.", stack: ["React Native", "C#/.NET"] },
      { nome: "SuperYoga", area: "Scheduling", texto: "Booking and tracking of yoga classes.", stack: ["Angular", "C#/.NET", "PostgreSQL", "Azure"] },
    ],
  },
  contato: {
    titulo: "Contact",
    grande: "Shall we talk?",
    texto: "For jobs, projects or questions, email is the most direct way.",
    botao: "Send email",
    formacao: [
      ["B.Sc. in Information Systems", "Federal University of Sergipe, since 2020 (in progress)"],
      ["Technical degree in Systems Development", "SENAI, 2018–2019"],
      ["Advanced English (C1)", "EF SET English Certificate"],
      ["Scrum Foundation Professional Certificate", "CertiProf"],
    ],
  },
  credito: "Design adapted from Brittany Chiang's v4",
};
