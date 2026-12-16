// ============================================================================
// CONTEÚDO DO PORTFÓLIO
// ============================================================================

export type Link = {
  label: string
  href: string
}

export const profile = {
  name: 'Nycolas Davi',
  fullName: 'Nycolas Davi Gomes Ribeiro',
  heroName: ['NYCOLAS', 'DAVI.'],
  title: 'Desenvolvedor Full Stack',
  heroTitle: 'FULL STACK DEVELOPER',
  location: 'Aracaju, SE',
  intro:
    'Desenvolvedor Full Stack com experiência em aplicações bancárias, integrações de sistemas e soluções com inteligência artificial.',
  monogram: 'ND',
  portrait: './images/nycolas-portrait.webp' as string | null,
}

export const links = {
  linkedin: 'https://www.linkedin.com/in/nycolas-davi/',
  github: 'https://github.com/Nycolas2005',
  email: 'nycolas.davi@souunit.com.br',
}

export const caseStudy = {
  id: 'agilizamais',
  company: 'Banese',
  name: 'AgilizaMais',
  summary:
    'Aplicação corporativa do Banese voltada ao encarteiramento de clientes e à análise de documentos com recursos de inteligência artificial.',
  product: {
    heading: 'O que o produto faz',
    paragraphs: [
      'O AgilizaMais é uma aplicação corporativa do Banese usada no dia a dia das equipes. Ele apoia o encarteiramento de clientes, ou seja, a organização dos clientes em carteiras para que cada equipe saiba de quem cuida e tenha as informações reunidas em um só lugar.',
      'Além disso, o aplicativo integra recursos de inteligência artificial para analisar e comparar documentos. Em vez de abrir arquivo por arquivo e conferir manualmente, a pessoa pode pedir uma análise apoiada pela IA e comparar versões ou documentos diferentes com mais agilidade.',
    ],
    features: [
      {
        title: 'Encarteiramento de clientes',
        text: 'Organização dos clientes em carteiras, reunindo em um painel as informações que a equipe precisa para acompanhar cada cliente.',
      },
      {
        title: 'Análise e comparação de documentos com IA',
        text: 'Leitura apoiada por IA para resumir, analisar e comparar documentos, reduzindo o esforço manual de conferir arquivos um a um.',
      },
    ],
  },
  myRole: {
    heading: 'Onde eu atuo',
    paragraphs: [
      'Faço parte da equipe de desenvolvimento e assumo tarefas de front-end e back-end. No front, construo interfaces em React e TypeScript. No back, trabalho com Node.js, C# e Python, conforme a necessidade de cada funcionalidade.',
      'Minha atuação também inclui os fluxos de IA em Python: trabalho com RAG, embeddings e modelos de linguagem na parte que dá suporte à análise e à comparação de documentos.',
    ],
    contributions: [
      'Interfaces em React e TypeScript',
      'Funcionalidades de back-end em Node.js, C# e Python',
      'Fluxos de IA em Python com RAG, embeddings e modelos de linguagem',
    ],
  },
  howAiWorks: {
    heading: 'Como funciona a parte de IA',
    plain:
      'A finalidade é recuperar os trechos de documento mais relevantes para uma pergunta e entregar esse material ao modelo, para que a análise seja fundamentada no conteúdo real dos documentos, e não em suposições.',
    technical:
      'Para o leitor técnico: os textos são divididos em trechos e representados como embeddings (vetores). Na hora da consulta, a pergunta também vira um embedding e o sistema recupera os trechos mais próximos. Esses trechos vão como contexto para o modelo de linguagem (LLM), que elabora a resposta a partir deles. Esse padrão é conhecido como RAG (Retrieval-Augmented Generation).',
    diagram: [
      { label: 'Documentos', note: 'texto dividido em trechos' },
      { label: 'Embeddings', note: 'trechos viram vetores' },
      { label: 'Recuperação', note: 'busca os trechos relevantes' },
      { label: 'LLM', note: 'elabora a análise com o contexto' },
    ],
    note: 'Esquema conceitual para ilustrar o padrão RAG. Não representa a arquitetura interna do Banese.',
  },
}

export type ExperienceArea = {
  id:
    | 'full-stack'
    | 'data'
    | 'artificial-intelligence'
    | 'devops'
    | 'web-development'
    | 'back-end-integrations'
    | 'architecture-quality'
  title: string
  items: string[]
}

export type Experience = {
  heading: string
  organization?: string
  period?: string
  area: string
  project?: string
  status: 'Atual' | 'Experiência anterior' | 'Primeira experiência'
  summary: string
  responsibilities: ExperienceArea[]
  technologyIds: string[]
  caseStudyId?: string
}

export const experiences: Experience[] = [
  {
    heading: 'Banese',
    organization: 'Banco do Estado de Sergipe',
    area: 'Desenvolvedor Full Stack Júnior',
    project: 'AgilizaMais',
    status: 'Atual',
    summary:
      'Atuo na sustentação e evolução do AgilizaMais, aplicação corporativa do Banese voltada ao encarteiramento de clientes e à análise de documentos com recursos de inteligência artificial.\n\nMinha atuação abrange o desenvolvimento e a manutenção de funcionalidades no front-end e back-end, investigação e correção de problemas, integração de APIs e manipulação de bancos de dados.\n\nTambém participo de atividades relacionadas a DevOps, apoiando processos de construção, publicação e gerenciamento de imagens de containers.',
    responsibilities: [
      {
        id: 'full-stack',
        title: 'Desenvolvimento Full Stack',
        items: [
          'Sustentação e evolução de aplicações corporativas.',
          'Desenvolvimento e manutenção de interfaces.',
          'Implementação e manutenção de regras de negócio.',
          'Investigação e correção de bugs.',
          'Desenvolvimento e integração de APIs.',
          'Aplicação de princípios de Clean Code.',
          'Manutenção da arquitetura existente.',
        ],
      },
      {
        id: 'data',
        title: 'Dados e persistência',
        items: [
          'Manipulação de dados em MongoDB.',
          'Consultas e operações em SQL Server.',
          'Utilização do SQL Server Management Studio.',
          'Investigação de inconsistências de dados.',
          'Apoio à manutenção das integrações com bancos de dados.',
        ],
      },
      {
        id: 'artificial-intelligence',
        title: 'Inteligência Artificial',
        items: [
          'Manutenção de funcionalidades que utilizam IA.',
          'Integração com recursos do Azure AI Foundry.',
          'Aplicação de RAG na análise de documentos.',
          'Comparação de documentos.',
          'Utilização de embeddings e recuperação de informações.',
        ],
      },
      {
        id: 'devops',
        title: 'DevOps e ferramentas',
        items: [
          'Participação em processos de integração e entrega.',
          'Utilização do Jenkins para execução de processos relacionados ao build e publicação de imagens.',
          'Manipulação de containers e imagens com Podman.',
          'Utilização do Harbor como registro de imagens.',
          'Utilização do Bruno para testes de APIs.',
          'Acompanhamento de tarefas pelo Azure DevOps.',
        ],
      },
    ],
    technologyIds: [
      'python',
      'c-sharp',
      'mongodb',
      'microsoft-sql-server',
      'azure-ai-foundry',
      'jenkins',
      'podman',
      'harbor',
      'bruno',
      'azure-devops',
    ],
    caseStudyId: 'agilizamais',
  },
  {
    heading: 'Programador de Sistemas Trainee',
    period: 'Out. de 2025 – abr. de 2026 · 7 meses',
    area: 'Meio período · Presencial',
    status: 'Experiência anterior',
    summary:
      'Desenvolvi e mantive fluxos no n8n para integrar sistemas, coordenar a troca de dados e automatizar rotinas do setor bancário. Trabalhei com times ágeis e áreas de negócio para entender as demandas e adaptar as automações.\n\nEm equipe, desenvolvi um fluxo para simplificar o processamento da folha de pagamento das fábricas de software terceirizadas.\n\nTambém automatizei rotinas integrando o n8n ao GLPI, ao WhatsApp, ao Gmail e a outros serviços do Google. Criei APIs para conectar esses fluxos a outros sistemas.',
    responsibilities: [],
    technologyIds: ['n8n', 'glpi', 'whatsapp', 'gmail', 'google', 'apis'],
  },
  {
    heading: 'Rede5',
    organization: 'Fábrica de Software',
    area: 'Desenvolvimento Web Full Stack',
    status: 'Primeira experiência',
    summary:
      'A Rede5 foi onde iniciei minha trajetória profissional no desenvolvimento de software e construí grande parte da minha base técnica.\n\nAtuei no desenvolvimento e na publicação de websites, landing pages e aplicações de e-commerce, participando de diferentes etapas do ciclo de desenvolvimento, desde a estruturação das aplicações até a disponibilização em ambiente de produção.\n\nDurante essa experiência, aprofundei meus conhecimentos em desenvolvimento front-end e back-end, utilizando tecnologias como React, TypeScript, Node.js e Python, além de trabalhar com desenvolvimento e integração de APIs.\n\nTambém desenvolvi conhecimentos em arquitetura de software, organização de projetos, testes e boas práticas de programação.\n\nFoi nesse período que aprendi a utilizar ferramentas de inteligência artificial de forma estratégica no desenvolvimento de software, aplicando pensamento crítico, validação de código e análise das soluções geradas.',
    responsibilities: [
      {
        id: 'web-development',
        title: 'Desenvolvimento Web',
        items: [
          'Desenvolvimento de landing pages.',
          'Desenvolvimento de websites institucionais.',
          'Desenvolvimento de plataformas de e-commerce.',
          'Construção de interfaces responsivas.',
          'Desenvolvimento de componentes reutilizáveis.',
          'Implementação de funcionalidades front-end e back-end.',
          'Publicação de aplicações em produção.',
        ],
      },
      {
        id: 'back-end-integrations',
        title: 'Back-end e Integrações',
        items: [
          'Desenvolvimento de APIs.',
          'Integração entre sistemas.',
          'Implementação de regras de negócio.',
          'Comunicação entre front-end e back-end.',
          'Desenvolvimento utilizando Python e Node.js.',
        ],
      },
      {
        id: 'architecture-quality',
        title: 'Arquitetura e Qualidade de Software',
        items: [
          'Organização e estruturação de projetos.',
          'Aplicação de princípios de Clean Code.',
          'Separação de responsabilidades.',
          'Testes funcionais e de integração.',
          'Validação de fluxos completos das aplicações.',
          'Identificação e correção de bugs.',
          'Manutenção e evolução de aplicações existentes.',
        ],
      },
      {
        id: 'artificial-intelligence',
        title: 'Inteligência Artificial aplicada ao desenvolvimento',
        items: [
          'Utilização de ferramentas de IA como apoio à programação.',
          'Engenharia de prompts aplicada ao desenvolvimento.',
          'Análise e revisão de código gerado por IA.',
          'Utilização de IA para investigação de problemas.',
          'Apoio à refatoração e documentação de código.',
          'Validação das soluções sugeridas pelas ferramentas.',
          'Uso consciente de IA durante o desenvolvimento.',
        ],
      },
    ],
    technologyIds: [
      'react',
      'typescript',
      'javascript',
      'html5',
      'css3',
      'nodejs',
      'python',
      'rest-apis',
      'git',
      'github',
    ],
  },
]

export type Project = {
  name: string
  description: string
  tech: string[]
  codeUrl?: string
  liveUrl?: string
}

export const projects: Project[] = [
  {
    name: 'Antitela',
    description:
      'Aplicação mobile-first para reduzir o tempo de tela, com cronômetro de foco, diário de humor, metas diárias e elementos de gamificação para incentivar hábitos fora do celular.',
    tech: ['React', 'TypeScript'],
    codeUrl: 'https://github.com/Nycolas2005/Antitela',
    liveUrl: 'https://antitela-lime.vercel.app',
  },
  {
    name: 'rag-fastapi',
    description:
      'API de RAG (Retrieval-Augmented Generation) em FastAPI: divide documentos em trechos, armazena no MongoDB e recupera o contexto relevante para um modelo de linguagem responder com base nos documentos.',
    tech: ['Python', 'FastAPI', 'MongoDB', 'RAG', 'LLMs'],
    codeUrl: 'https://github.com/Nycolas2005/rag-fastapi',
  },
  {
    name: 'StockPro',
    description:
      'Sistema de gestão de estoque com autenticação, painel administrativo e controle de movimentações de produtos em uma interface responsiva.',
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    codeUrl: 'https://github.com/Nycolas2005/estoque_gest-o',
  },
]

export type Education = {
  title: string
  institution: string
  detail?: string
}

export const education: Education[] = [
  {
    title: 'Bacharelado em Sistemas de Informação',
    institution: 'UNIT',
    detail: 'Aracaju, SE',
  },
]
