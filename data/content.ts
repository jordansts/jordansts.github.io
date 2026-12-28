export const contato = {
  email: "jordansdjtecinfo@gmail.com",
  github: "https://github.com/jordansts",
  linkedin: "https://www.linkedin.com/in/jordansts/",
};

export const experiencia = [
  {
    periodo: "nov 2024 – jul 2026",
    empresa: "JetSales Brasil",
    cargo: "Desenvolvedor Full Stack",
    texto:
      "Plataforma JetGo: interfaces em React, app em React Native e microsserviços NestJS para CRM e WhatsApp, com RabbitMQ, PostgreSQL, MongoDB, Redis, Docker e Kubernetes.",
  },
  {
    periodo: "2024",
    empresa: "PrimeSquad",
    cargo: "Desenvolvedor Full Stack",
    texto:
      "Aplicações web e mobile com Next.js, React Native e Angular, integradas a APIs de produtos corporativos.",
  },
  {
    periodo: "mar 2021 – out 2023",
    empresa: "Verity",
    cargo: "Desenvolvedor Full Stack Pleno",
    texto:
      "Aplicações corporativas com React, Angular, Ionic, C#/.NET e Node.js, incluindo projetos de relatórios e serviços.",
  },
  {
    periodo: "out 2020 – abr 2021",
    empresa: "PrimeSquad",
    cargo: "Desenvolvedor Full Stack Júnior",
    texto: "Funcionalidades do SuperYoga com Angular, C#/.NET, PostgreSQL e Azure.",
  },
];

export const filtros = ["React", "React Native", "Next.js", "Angular", "C#/.NET", "NestJS", "PostgreSQL"];

export const destaque = {
  nome: "JetGo",
  resumo: "CRM e atendimento omnichannel",
  texto:
    "Trabalhei na plataforma na JetSales, do microsserviço ao aplicativo. Abaixo, o caminho de uma mensagem; clique em uma etapa.",
};

export const fluxo = [
  {
    nome: "WhatsApp",
    texto: "A mensagem do cliente chega por integrações oficiais e não oficiais do WhatsApp.",
    tec: "Gupshup · Notificame · Baileys · whatsmeow",
  },
  {
    nome: "Serviços",
    texto: "Microsserviços recebem webhooks e expõem as APIs REST da plataforma.",
    tec: "Node.js · NestJS · Express · Prisma",
  },
  {
    nome: "Fila",
    texto: "Os eventos passam por mensageria para serem processados entre os serviços.",
    tec: "RabbitMQ",
  },
  {
    nome: "Dados",
    texto: "Atendimentos e dados de CRM ficam em bancos relacionais e de documentos, com Redis de apoio.",
    tec: "PostgreSQL · MongoDB · Redis",
  },
  {
    nome: "Atendente",
    texto: "A conversa aparece em tempo real na web e no app, que ajudei a publicar na Play Store e na App Store.",
    tec: "WebSockets · React · React Native",
  },
];

export const projetos = [
  {
    nome: "Progerar / Zoetis",
    area: "Agronegócio",
    texto: "Cadastro e acompanhamento de inseminação artificial bovina, com ênfase em relatórios e fluxos corporativos.",
    stack: ["React", "C#/.NET", "PostgreSQL", "AWS", "Docker"],
  },
  {
    nome: "Atento",
    area: "Atendimento",
    texto: "Compressão e análise de áudios de telemarketing, com transcrição e IA aplicada à avaliação do atendimento.",
    stack: ["C#/.NET", "Next.js", "FFmpeg", "Tesseract", "PostgreSQL", "AWS"],
  },
  {
    nome: "3iQ",
    area: "Criptoativos",
    texto: "Portfólio e newsletter de uma corretora, em colaboração remota e em inglês com uma equipe canadense.",
    stack: ["Next.js", "Sanity"],
  },
  {
    nome: "SulAmérica",
    area: "Saúde",
    texto: "Migração de versão do Ionic no app mobile e ferramenta com IA para auxiliar a criação de testes unitários.",
    stack: ["Ionic", "Angular", "TypeScript"],
  },
  {
    nome: "Milvus",
    area: "Suporte de TI",
    texto: "Monitoramento de dispositivos, gestão de tickets, dashboards, filtros avançados e acompanhamento de SLA.",
    stack: ["React", "Node.js", "NestJS"],
  },
  {
    nome: "KidSafe",
    area: "Visão computacional",
    texto: "Monitoramento de creches para identificação de quedas, agressões e invasões.",
    stack: ["Python", "Flask", "YOLO", "React"],
  },
  {
    nome: "SilvIA",
    area: "Mobile e TV",
    texto: "Videochamadas entre idosos e familiares, com recursos de lazer e atividades.",
    stack: ["React Native", "C#/.NET"],
  },
  {
    nome: "SuperYoga",
    area: "Agendamento",
    texto: "Agendamento e acompanhamento de aulas de yoga.",
    stack: ["Angular", "C#/.NET", "PostgreSQL", "Azure"],
  },
];

export const formacao = [
  ["Bacharelado em Sistemas de Informação", "Universidade Federal de Sergipe, desde 2020 (em andamento)"],
  ["Técnico em Desenvolvimento de Sistemas", "SENAI, 2018–2019"],
  ["Inglês avançado (C1)", "EF SET English Certificate"],
  ["Scrum Foundation Professional Certificate", "CertiProf"],
];

export const tecnologias = [
  "React / Next.js",
  "React Native",
  "TypeScript",
  "Node.js / NestJS",
  "C# / .NET",
  "PostgreSQL",
  "MongoDB / Redis",
  "Docker / Kubernetes",
];
