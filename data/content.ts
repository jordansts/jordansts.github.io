export const contato = {
  email: "jordansdjtecinfo@gmail.com",
  github: "https://github.com/jordansts",
  linkedin: "https://www.linkedin.com/in/jordansts/",
};

export const filtros = ["React", "React Native", "Next.js", "Angular", "C#/.NET", "NestJS", "PostgreSQL"];

const experiencia = [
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


const destaque = {
  nome: "JetGo",
  texto:
    "CRM e atendimento omnichannel por WhatsApp. Desenvolvi os microsserviços e contribuí com a web e o aplicativo, publicado na Play Store e na App Store.",
  tec: "React · React Native · NestJS · RabbitMQ · PostgreSQL · Redis · Kubernetes",
};

const projetos = [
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

const formacao = [
  ["Bacharelado em Sistemas de Informação", "Universidade Federal de Sergipe, desde 2020 (em andamento)"],
  ["Técnico em Desenvolvimento de Sistemas", "SENAI, 2018–2019"],
  ["Inglês avançado (C1)", "EF SET English Certificate"],
  ["Scrum Foundation Professional Certificate", "CertiProf"],
];

export const pt = {
  lang: "pt-BR",
  nav: { links: ["Sobre", "Experiência", "Projetos", "Contato"], inicio: "Início", secoes: "Seções", outroIdioma: ["English", "/en", "View in English"] },
  capa: {
    ola: "Olá, meu nome é",
    lema: "Construo da interface ao banco de dados.",
    apresentacao: [
      "Desenvolvedor full stack em Sergipe, remoto, com 6 anos em produtos web e mobile usando React, Node.js e .NET. Último projeto: ",
      ", uma plataforma de atendimento e CRM.",
    ],
    projetos: "Ver projetos",
    curriculo: "Baixar currículo",
    pdf: "/curriculo-jordan-santos.pdf",
  },
  sobre: {
    titulo: "Sobre mim",
    paragrafos: [
      "Comecei pelo curso técnico do SENAI, em 2018, e curso Sistemas de Informação na Universidade Federal de Sergipe.",
      "Já trabalhei com agronegócio, saúde e atendimento, inclusive em inglês com uma equipe canadense.",
    ],
    foto: "Foto de Jordan",
  },
  experiencia: { titulo: "Onde trabalhei", itens: experiencia },
  projetos: {
    titulo: "Coisas que construí",
    chamada: "Projeto em destaque",
    outros: "Outros projetos",
    filtrar: "Filtrar projetos por tecnologia",
    todos: "Todos",
    destaque,
    lista: projetos,
  },
  contato: {
    titulo: "Contato",
    grande: "Vamos conversar?",
    email: "Enviar e-mail",
    copiar: "Copiar",
    copiado: "Copiado!",
    formacao,
  },
};

export type Textos = typeof pt;
