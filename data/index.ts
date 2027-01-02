import { BrandProduct } from "@/types/brandProductTypes";
import { Certification } from "@/types/certificationTypes";
import { Project } from "@/types/projectTypes";

export type { BrandProduct } from "@/types/brandProductTypes";
export type { Certification } from "@/types/certificationTypes";
export type { Project } from "@/types/projectTypes";

export const navItems = [
  { name: "About", link: "#about" },
  { name: "Brands", link: "#brands" },
  { name: "Projects", link: "#projects" },
  { name: "Certifications", link: "#certifications" },
  { name: "Principles", link: "#principles" },
  { name: "Testimonials", link: "#testimonials" },
  { name: "Contact", link: "#contact" },
];

export const aboutMe = {
  title: "About",
  highlight: "me",
  paragraphs: [
    "I’m Lucas Pilati, a Full Stack Developer based in Brazil, passionate about building clean, accessible and high-quality digital experiences.",
    "I work mainly with React, Next.js and TypeScript, combining strong front-end foundations with back-end knowledge to build complete, reliable applications.",
    "I enjoy exploring new technologies, improving how products are built, and contributing to projects that create real value for users and businesses.",
  ],
  imageAlt: "Lucas Pilati - Full Stack Developer",
};

export type ViewMode = "recruiter" | "technical";

export const gridItems: Array<{
  id: number;
  title: string;
  description: string;
  className: string;
  imgClassName: string;
  titleClassName: string;
  img: string;
  spareImg: string;
  visibleIn?: ViewMode[];
}> = [
  {
    id: 1,
    title: "Collaborative mindset with designers, product and engineering teams.",
    description: "",
    className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[60vh]",
    imgClassName: "w-full h-full",
    titleClassName: "justify-end",
    img: "/b1.svg",
    spareImg: "",
    visibleIn: ["recruiter", "technical"],
  },
  {
    id: 2,
    title: "I'm very flexible with time zone communications",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    spareImg: "",
    visibleIn: ["technical"],
  },
  {
    id: 3,
    title: "My tech stack",
    description: "I constantly try to improve",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-center",
    img: "",
    spareImg: "",
    visibleIn: ["recruiter", "technical"],
  },
  {
    id: 4,
    title: "Clean, scalable code with performance and usability in mind.",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "/grid.svg",
    spareImg: "/b4.svg",
    visibleIn: ["recruiter", "technical"],
  },
  {
    id: 5,
    title: "Building digital experiences that combine usability, performance and impact.",
    description: "The Inside Scoop",
    className: "md:col-span-3 md:row-span-2",
    imgClassName: "absolute right-0 bottom-0 md:w-96 w-60",
    titleClassName: "justify-center md:justify-start lg:justify-center",
    img: "/b5.svg",
    spareImg: "/grid.svg",
    visibleIn: ["technical"],
  },
  {
    id: 6,
    title: "Always open to new challenges and impactful projects.",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-center md:max-w-full max-w-60 text-center",
    img: "",
    spareImg: "",
    visibleIn: ["technical"],
  },
];

export type ProjectMediaItem = {
  src: string;
  type: "image" | "video";
};

/** Nomes das tecnologias para tooltip nos ícones da stack */
export const STACK_LABELS: Record<string, string> = {
  "/next.svg": "Next.js",
  "/re.svg": "React",
  "/ts.svg": "TypeScript",
  "/git.svg": "Git",
  "/tail.svg": "Tailwind CSS",
  "/stream.svg": "Stream",
  "/dock.svg": "Docker",
  "/c.svg": "C",
  "/java.svg": "Java",
  "/postgresql.svg": "PostgreSQL",
  "/chakra.svg": "Chakra UI",
  "/react": "React",
  "/expo": "Expo",
  "/nestjs": "NestJS",
  "/nodejs": "Node.js",
  "/prisma": "Prisma",
  "/docker": "Docker",
  "/postgresql": "PostgreSQL",
  "/expo.svg": "Expo",
  "/nestjs.svg": "NestJS",
  "/prisma.svg": "Prisma",
  "/nodejs.svg": "Node.js",
  "/electron.svg": "Electron",
  "/sqlite.svg": "SQLite",
  "/amplify.svg": "AWS Amplify",
  "/spring.svg": "Spring Boot",
  "/keycloak.svg": "Keycloak",
  "/html.png": "HTML5",
  "/css.png": "CSS3",
  "/js.png": "JavaScript",
  "/sqlserver.svg": "SQL Server",
  "/sqlserver.png": "SQL Server",
  "/cloud.svg": "AWS",
};

/** Marcas e produtos próprios (não cases de cliente). FreelaGoApp primeiro = marca principal. */
export const brandProducts: BrandProduct[] = [
  {
    id: "freelago",
    brandName: "FreelaGoApp",
    liveUrl: "https://freelagoapp.com.br",
    status: "building",
    platforms: ["Web", "iOS", "Android"],
    logoIcon: "/images/brands/freelago/icon.jpg",
    logoWordmark: "/images/brands/freelago/logo-wordmark.png",
    logoFull: "/images/brands/freelago/logo-full.png",
    coverImg: "/images/brands/freelago/00-cover.jpg",
    media: [
      { src: "/images/brands/freelago/00-cover.jpg", type: "image" },
      { src: "/images/brands/freelago/demo-site-local.mp4", type: "video" },
      { src: "/images/brands/freelago/01-home-hero.jpg", type: "image" },
      { src: "/images/brands/freelago/02-assistentes.jpg", type: "image" },
    ],
    iconLists: [
      "/java.svg",
      "/spring.svg",
      "/next.svg",
      "/expo.svg",
      "/postgresql.svg",
    ],
    iconListsDetail: [
      "/java.svg",
      "/spring.svg",
      "/next.svg",
      "/expo.svg",
      "/re.svg",
      "/ts.svg",
      "/postgresql.svg",
      "/keycloak.svg",
      "/dock.svg",
      "/git.svg",
    ],
    accent: "#2563EB",
  },
  {
    id: "corenote",
    brandName: "CoreNote",
    liveUrl: "https://corenotedesk.com.br/",
    status: "live",
    platforms: ["Windows"],
    logoIcon: "/images/brands/corenote/icon-dark.png",
    logoWordmark: "/images/brands/corenote/logo-full.jpg",
    logoFull: "/images/brands/corenote/logo-full.jpg",
    /** Capa do card / 1º slide do carrossel = arte promocional */
    coverImg: "/images/brands/corenote/00-cover.jpg",
    media: [
      { src: "/images/brands/corenote/00-cover.jpg", type: "image" },
      { src: "/images/brands/corenote/demo-abrir-editar-buscar.mp4", type: "video" },
      { src: "/images/brands/corenote/demo-site-oficial.mp4", type: "video" },
      { src: "/images/brands/corenote/01-lista-e-editor.jpg", type: "image" },
      { src: "/images/brands/corenote/02-editor-texto.jpg", type: "image" },
      { src: "/images/brands/corenote/03-busca-na-nota.jpg", type: "image" },
      { src: "/images/brands/corenote/04-busca-global.jpg", type: "image" },
      { src: "/images/brands/corenote/05-modo-foco.jpg", type: "image" },
      { src: "/images/brands/corenote/06-sidebar-tags.jpg", type: "image" },
      { src: "/images/brands/corenote/07-cofre-desbloquear.jpg", type: "image" },
      { src: "/images/brands/corenote/08-gerenciar-tags.jpg", type: "image" },
      { src: "/images/brands/corenote/09-preferencias-cofre.jpg", type: "image" },
      { src: "/images/brands/corenote/10-preferencias-backup.jpg", type: "image" },
      { src: "/images/brands/corenote/11-site-como-funciona.jpg", type: "image" },
      { src: "/images/brands/corenote/12-site-recursos.jpg", type: "image" },
      { src: "/images/brands/corenote/13-site-seguranca.jpg", type: "image" },
      { src: "/images/brands/corenote/14-site-app-galeria.jpg", type: "image" },
      { src: "/images/brands/corenote/15-site-app-lightbox.jpg", type: "image" },
      { src: "/images/brands/corenote/16-site-home-hero.jpg", type: "image" },
      { src: "/images/brands/corenote/17-site-funcionalidades.jpg", type: "image" },
    ],
    iconLists: [
      "/electron.svg",
      "/re.svg",
      "/ts.svg",
      "/sqlite.svg",
      "/amplify.svg",
    ],
    iconListsDetail: [
      "/electron.svg",
      "/re.svg",
      "/ts.svg",
      "/next.svg",
      "/sqlite.svg",
      "/tail.svg",
      "/amplify.svg",
      "/git.svg",
    ],
    accent: "#3B82F6",
  },
];

export function getBrandProduct(id: string): BrandProduct | undefined {
  return brandProducts.find((b) => b.id === id);
}

export function getBrandTranslationItem<T extends { id?: string }>(
  items: T[] | undefined,
  brandId: string,
  indexFallback?: number,
): T | undefined {
  if (!items?.length) return undefined;
  const byId = items.find((item) => item.id === brandId);
  if (byId) return byId;
  if (typeof indexFallback === "number") return items[indexFallback];
  return undefined;
}

export const certificationCategories = [
  "Frontend",
  "Backend",
  "Fundamentos",
  "Liderança",
  "Metodologias Ágeis",
  "Idiomas",
  "Comunicação",
  "Banco de Dados",
  "Inteligência Artificial",
  "Dados",
] as const;

export const certifications: Certification[] = [
  {
    id: 1,
    image: "/images/certificates/next-react-udemy.jpg",
    title: "Next.js e React",
    issuer: "Udemy",
    startedAt: "2023-12",
    issuedAt: "2024-02",
    category: ["Frontend", "Backend"],
    skills: ["React", "Next.js", "Node.js", "HTML", "CSS"],
    topics: [
      "SSR e SSG com Next.js",
      "Arquitetura de componentes em React",
      "Roteamento e estrutura de aplicações",
      "Integração com APIs",
      "Fundamentos de aplicações full stack"
    ],
    description:
      "Formação completa em React e Next.js com aplicação prática em projetos reais, abordando renderização híbrida, roteamento e integração com APIs.",
    practicalApplication:
      "Aplicação dos conceitos no desenvolvimento de aplicações modernas utilizando React, Next.js e APIs REST.",
    impact:
      "Melhoria na organização de aplicações front-end, otimização de carregamento de páginas e melhor estruturação de projetos web.",
    featured: false,
  },
  {
    id: 2,
    image: "/images/certificates/react-maestria-udemy.jpg",
    title: "React do Zero a Maestria (c/Hooks, Router, API, Projetos)",
    issuer: "Udemy",
    startedAt: "2023-11",
    issuedAt: "2024-01",
    category: ["Frontend"],
    skills: ["React", "Node.js", "HTML", "CSS"],
    topics: [
      "Hooks do React",
      "React Router",
      "Consumo de APIs",
      "Componentização",
      "Estruturação de projetos"
    ],
    description:
      "Curso aprofundado em React com foco em Hooks, React Router, consumo de APIs e desenvolvimento de projetos práticos.",
    practicalApplication:
      "Utilização dos conceitos para criação de interfaces modulares e reutilizáveis em aplicações React.",
    impact:
      "Aumento da reutilização de componentes e melhoria na manutenção de aplicações front-end.",
    featured: false,
  },
  {
    id: 3,
    image: "/images/certificates/computacao-fundamentos-ifsul.jpg",
    images: [
      "/images/certificates/computacao-fundamentos-ifsul.jpg",
      "/images/certificates/computacao-fundamentos-ifsul-p2.jpg"
    ],
    title: "Computação: Fundamentos",
    issuer: "IFSUL - Instituto Federal Sul-rio-grandense",
    startedAt: "2025-10",
    issuedAt: "2025-11",
    category: ["Fundamentos"],
    skills: ["Lógica de Programação", "Arquitetura de Computadores", "Algoritmos"],
    topics: [
      "Fundamentos da computação",
      "Estruturas lógicas",
      "Algoritmos básicos",
      "Arquitetura de sistemas computacionais"
    ],
    description:
      "Curso introdutório abordando fundamentos da computação e lógica de programação.",
    practicalApplication:
      "Base teórica aplicada no desenvolvimento de algoritmos e resolução estruturada de problemas em projetos de software.",
    impact:
      "Fortalecimento da base lógica para desenvolvimento de aplicações e melhor entendimento da estrutura de sistemas.",
  },
  {
    id: 4,
    image: "/images/certificates/lideranca-uniasselvi.jpg",
    images: [
      "/images/certificates/lideranca-uniasselvi.jpg",
      "/images/certificates/lideranca-uniasselvi-p2.jpg"
    ],
    title: "A Liderança na Gestão de Equipes",
    issuer: "Centro Universitário Leonardo da Vinci - Uniasselvi",
    startedAt: "2025-11",
    issuedAt: "2025-12",
    category: ["Liderança"],
    skills: ["Gestão de Equipes", "Comunicação", "Tomada de Decisão"],
    topics: [
      "Liderança estratégica",
      "Comunicação organizacional",
      "Gestão de equipes",
      "Tomada de decisão"
    ],
    description:
      "Formação voltada ao desenvolvimento de competências em liderança e gestão de equipes.",
    practicalApplication:
      "Aplicação dos conceitos na organização de fluxos de trabalho e colaboração em projetos de desenvolvimento.",
    impact:
      "Melhoria na comunicação e organização de tarefas em ambientes colaborativos.",
  },
  {
    id: 5,
    image: "/images/certificates/javascript-freecodecamp.jpg",
    imagePt: "/images/certificates/certificado-javascript-pt.JPG",
    imageEn: "/images/certificates/certificado-javascript-en.JPG",
    title: "JavaScript",
    issuer: "freeCodeCamp",
    startedAt: "2024-12",
    issuedAt: "2025-03",
    hours: "300h",
    category: ["Frontend", "Fundamentos"],
    skills: [
      "JavaScript",
      "ES6+",
      "Manipulação de DOM",
      "Estruturas de Dados",
      "Lógica de Programação"
    ],
    topics: [
      "Estruturas de dados",
      "Programação funcional",
      "ES6+",
      "Manipulação de DOM",
      "Algoritmos"
    ],
    description:
      "Certificação com forte abordagem prática em JavaScript moderno e resolução de problemas.",
    practicalApplication:
      "Uso contínuo do JavaScript no desenvolvimento de aplicações com React, Next.js e Node.js.",
    impact:
      "Melhoria na organização da lógica de negócio e maior eficiência na manipulação de dados em aplicações web.",
    featured: false,
  },
  {
    id: 6,
    image: "/images/certificates/scrum-uniasselvi.jpg",
    images: [
      "/images/certificates/scrum-pt1.JPG",
      "/images/certificates/scrum-pt2.JPG"
    ],
    title: "Scrum",
    issuer: "Centro Universitário Leonardo da Vinci - Uniasselvi",
    startedAt: "2025-12",
    issuedAt: "2026-01",
    category: ["Metodologias Ágeis"],
    skills: ["Scrum", "Gestão Ágil", "Sprints", "Product Backlog"],
    topics: [
      "Framework Scrum",
      "Planejamento de sprints",
      "Gestão de backlog",
      "Papéis em times ágeis"
    ],
    description:
      "Formação em metodologia Scrum com foco na organização e execução de projetos ágeis.",
    practicalApplication:
      "Aplicação de práticas ágeis no planejamento e organização de projetos de software.",
    impact:
      "Melhoria na gestão de tarefas e organização do fluxo de desenvolvimento.",
  },
  {
    id: 7,
    image: "/images/certificates/react-native-ifsul.jpg",
    images: [
      "/images/certificates/react-native-ifsul.jpg",
      "/images/certificates/react-native-ifsul-p2.jpg"
    ],
    title: "React Native: Criação de Aplicativos Móveis Modernos",
    issuer: "IFSUL - Instituto Federal Sul-rio-grandense",
    startedAt: "2025-03",
    issuedAt: "2025-05",
    hours: "40h",
    category: ["Frontend"],
    skills: ["React Native", "JavaScript", "Mobile", "iOS", "Android", "Expo"],
    topics: [
      "Componentes React Native",
      "Navegação em aplicações mobile",
      "Gerenciamento de estado",
      "Integração com APIs",
      "Desenvolvimento multiplataforma"
    ],
    description:
      "Curso de React Native com abordagem prática para criação de aplicativos móveis modernos.",
    practicalApplication:
      "Exploração do desenvolvimento mobile multiplataforma utilizando React Native e integração com APIs.",
    impact:
      "Ampliação da capacidade de desenvolvimento para plataformas móveis iOS e Android.",
  },
  {
    id: 8,
    image: "/images/certificates/certificado-A2-english-pt.JPG",
    imagePt: "/images/certificates/certificado-A2-english-pt.JPG",
    imageEn: "/images/certificates/certificado-A2-english-en.JPG",
    title: "English for Developers – A2 (CEFR)",
    description:
      "Certificação de inglês para desenvolvedores com foco em gramática, compreensão auditiva e leitura, alinhada ao nível A2 do Quadro Europeu Comum de Referência para Línguas (CEFR).",
    issuer: "freeCodeCamp",
    startedAt: "2026-02",
    issuedAt: "2026-03",
    category: ["Idiomas", "Comunicação"],
    skills: ["English", "Reading", "Listening", "Grammar", "Technical Communication"],
    topics: [
      "Gramática aplicada",
      "Compreensão auditiva",
      "Leitura em inglês",
      "Vocabulário técnico para desenvolvedores",
      "Comunicação em ambiente técnico"
    ],
    practicalApplication:
      "Utilização do inglês para leitura de documentação técnica, cursos internacionais e acompanhamento de conteúdos da comunidade global de desenvolvimento.",
    impact:
      "Maior autonomia para estudar tecnologias, compreender documentação oficial e interagir com materiais técnicos em inglês.",
    featured: false
  },
  {
    id: 9,
    image: "/images/certificates/banco-de-dados-ifsulp1.png",
    images: [
      "/images/certificates/banco-de-dados-ifsulp1.png",
      "/images/certificates/banco-de-dados-ifsul-p2.png"
    ],
    title: "Banco de Dados: Sistemas e Modelagem Relacional",
    description:
      "Formação em bancos de dados com foco em modelagem relacional, normalização e estruturação eficiente de dados, garantindo integridade, consistência e suporte a aplicações escaláveis.",
    issuer: "IFRS - Instituto Federal do Rio Grande do Sul",
    startedAt: "2026-03",
    issuedAt: "2026-04",
    category: ["Banco de Dados", "Backend"],
    skills: [
      "SQL",
      "Data Modeling",
      "Relational Databases",
      "Database Design",
      "Normalization"
    ],
    topics: [
      "Conceitos de banco de dados",
      "Modelagem de dados",
      "Modelo relacional",
      "Normalização"
    ],
    practicalApplication:
      "Aplicação na modelagem de bancos relacionais para APIs e sistemas web, garantindo consistência de dados e eficiência em consultas.",
    impact:
      "Evolução na capacidade de estruturar bancos de dados de forma escalável e otimizada, reduzindo problemas de integridade e melhorando a performance das aplicações.",
    hours: "20h",
    featured: false
  },
  {
    id: 10,
    image: "/images/certificates/node-pt1.JPG",
    images: [
      "/images/certificates/node-pt1.JPG",
      "/images/certificates/node-pt2.JPG"
    ],
    title: "Node.js Desenvolvimento de APIs e Arquitetura de Backend",
    description:
      "Certificação em desenvolvimento de APIs modernas com Node.js, abrangendo arquitetura RESTful, construção de serviços com Express.js, integração com bancos de dados e implementação de autenticação e autorização.",
    issuer: "Instituto Federal do Rio Grande do Sul (IFRS)",
    startedAt: "2026-03",
    issuedAt: "2026-04",
    category: ["Backend"],
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "Backend Development",
      "Authentication",
      "Authorization",
      "Database Integration"
    ],
    topics: [
      "Fundamentos do Node.js",
      "Arquitetura RESTful",
      "Desenvolvimento com Express.js",
      "Integração com banco de dados",
      "Autenticação e autorização em APIs"
    ],
    practicalApplication:
      "Aplicação na construção de APIs escaláveis, com definição de rotas, integração com banco de dados e implementação de controle de acesso seguro.",
    impact:
      "Fortalecimento na construção de backends robustos e bem estruturados, com foco em segurança, organização e boas práticas de desenvolvimento de APIs.",
    hours: "40h",
    featured: false
  },
  {
    id: 11,
    image: "/images/certificates/ai-iftm.jpg",
    title: "Inteligência Artificial I: Redes Neurais Artificiais",
    description:
      "Formação em Inteligência Artificial com foco em redes neurais artificiais, abordando desde os conceitos iniciais até arquiteturas como Perceptron, Adaline e Multilayer Perceptron (MLP).",
    issuer: "Instituto Federal de Educação, Ciência e Tecnologia do Triângulo Mineiro (IFTM)",
    startedAt: "2026-04",
    issuedAt: null,
    category: ["Inteligência Artificial", "Dados"],
    skills: [
      "Inteligência Artificial",
      "Redes Neurais",
      "Machine Learning",
      "Perceptron",
      "MLP"
    ],
    topics: [
      "Fundamentos de Inteligência Artificial",
      "Redes neurais artificiais",
      "Perceptron de camada simples",
      "Adaline",
      "Multilayer Perceptron (MLP)"
    ],
    practicalApplication:
      "Compreensão e aplicação de conceitos de redes neurais em problemas computacionais, servindo como base para evolução em machine learning e sistemas inteligentes.",
    impact:
      "Expansão da base técnica em inteligência artificial, permitindo entendimento de algoritmos de aprendizado e suas aplicações em soluções modernas.",
    hours: "40h",
    featured: false
  },
  {
    id: 12,
    image: "/images/certificates/ai-iftm-2.jpg",
    title: "Inteligência Artificial II: Arquiteturas Avançadas de Redes Neurais",
    description:
      "Formação avançada em Inteligência Artificial com foco em arquiteturas modernas de redes neurais, incluindo redes convolucionais, modelos recorrentes como LSTM e técnicas para tratamento de dados desbalanceados e redução de dimensionalidade.",
    issuer: "Instituto Federal de Educação, Ciência e Tecnologia do Triângulo Mineiro (IFTM)",
    startedAt: "2026-04",
    issuedAt: null,
    category: ["Inteligência Artificial", "Dados"],
    skills: [
      "Redes Neurais",
      "Deep Learning",
      "CNN",
      "LSTM",
      "Machine Learning",
      "Redução de Dimensionalidade"
    ],
    topics: [
      "Redes neurais convolucionais (CNN)",
      "Mapas auto-organizáveis de Kohonen",
      "Redes LSTM",
      "Tratamento de dados desbalanceados",
      "Redução de dimensionalidade"
    ],
    practicalApplication:
      "Aplicação de arquiteturas avançadas de redes neurais na construção de soluções inteligentes, incluindo processamento de dados complexos e sequenciais.",
    impact:
    "Evolução para o entendimento de modelos mais avançados de aprendizado de máquina, ampliando a capacidade de atuar em problemas reais com dados complexos.",
    hours: "40h",
    featured: false
  },
  {
    id: 13,
    image: "/images/certificates/google-intro-generative-ai.jpg",
    title: "Introduction to Generative AI",
    description:
      "Curso introdutório sobre Inteligência Artificial Generativa, abordando conceitos fundamentais, funcionamento de modelos generativos, aplicações práticas e tecnologias utilizadas na construção de soluções baseadas em IA.",
    issuer: "Google Cloud Skills Boost",
    startedAt: "2026-05",
    issuedAt: "2026-05",
    category: ["Inteligência Artificial", "Dados"],
    skills: [
      "Inteligência Artificial Generativa",
      "Machine Learning",
      "Google Cloud",
    ],
    topics: [
      "Conceitos de IA generativa",
      "Modelos generativos",
      "Aplicações práticas",
      "Tecnologias Google Cloud",
    ],
    practicalApplication:
      "Base para compreender e aplicar soluções de IA generativa em produtos e fluxos no ecossistema Google Cloud.",
    impact:
      "Fundação clara em GenAI para evoluir em MLOps e soluções baseadas em modelos de linguagem.",
    credentialId: "24503430",
    credentialUrl:
      "https://www.skills.google/public_profiles/e8e50834-ab49-4d98-adb7-6cf8eca1c05b/badges/24503430",
    featured: true,
  },
  {
    id: 14,
    image: "/images/certificates/google-mlops-generative-ai.jpg",
    title: "Machine Learning Operations (MLOps) for Generative AI",
    description:
      "Curso focado em práticas de MLOps aplicadas ao ciclo de vida de soluções de IA Generativa no Google Cloud. Abordou deploy, monitoramento, governança e escalabilidade de modelos de linguagem e aplicações baseadas em IA.",
    issuer: "Google Cloud Skills Boost",
    startedAt: "2026-05",
    issuedAt: "2026-05",
    category: ["Inteligência Artificial", "Dados"],
    skills: ["MLOps", "Inteligência Artificial Generativa", "Google Cloud"],
    topics: [
      "Ciclo de vida de GenAI",
      "Deploy e monitoramento",
      "Governança de modelos",
      "Escalabilidade no Google Cloud",
    ],
    practicalApplication:
      "Aplicação de práticas de MLOps no deploy e operação de soluções de IA generativa na nuvem.",
    impact:
      "Capacidade de estruturar fluxos de produção mais confiáveis para aplicações GenAI.",
    credentialId: "24286336",
    credentialUrl:
      "https://www.skills.google/public_profiles/e8e50834-ab49-4d98-adb7-6cf8eca1c05b/badges/24286336",
    featured: true,
  },
  {
    id: 15,
    image: "/images/certificates/google-mlops-vertex-model-evaluation.jpg",
    title: "Machine Learning Operations (MLOps) with Vertex AI: Model Evaluation",
    description:
      "Curso focado na avaliação de modelos de IA dentro de fluxos de MLOps, explorando métricas, estratégias de avaliação e análise de modelos utilizando recursos do Google Cloud Vertex AI, com foco em confiabilidade e otimização.",
    issuer: "Google Cloud Skills Boost",
    startedAt: "2026-05",
    issuedAt: "2026-05",
    category: ["Inteligência Artificial", "Dados"],
    skills: ["MLOps", "Model Evaluation", "Google Cloud", "Vertex AI"],
    topics: [
      "Avaliação de modelos",
      "Métricas de desempenho",
      "Vertex AI",
      "Confiabilidade e otimização",
    ],
    practicalApplication:
      "Uso de métricas e estratégias de avaliação em pipelines MLOps no Vertex AI.",
    impact:
      "Melhor critério técnico para validar e otimizar modelos antes e após o deploy.",
    credentialId: "24379997",
    credentialUrl:
      "https://www.skills.google/public_profiles/e8e50834-ab49-4d98-adb7-6cf8eca1c05b/badges/24379997",
    featured: true,
  },
  {
    id: 16,
    image: "/images/certificates/openai-academy-ai-foundations.png",
    title: "AI Foundations",
    description:
      "Trilha da OpenAI Academy sobre fundamentos de IA, large language models e ChatGPT, com prática em instruções claras, contexto, revisão de saídas e uso responsável de IA no trabalho.",
    issuer: "OpenAI Academy",
    startedAt: "2026-11",
    issuedAt: "2026-11",
    hours: "~70min",
    category: ["Inteligência Artificial"],
    skills: [
      "Fundamentos de IA e LLMs",
      "Prompt writing",
      "Context setting",
      "Output evaluation",
      "Responsible AI use",
    ],
    topics: [
      "Fundamentos de IA e modelos de linguagem",
      "Instruções claras e prompting",
      "Contexto e revisão de saídas",
      "Uso responsável de IA no trabalho",
      "Avaliação prática com ChatGPT",
    ],
    practicalApplication:
      "Aplicação de hábitos de prompting, contexto e revisão em tarefas reais do dia a dia com ChatGPT.",
    impact:
      "Base prática para usar IA com mais clareza, critério e responsabilidade em fluxos de trabalho.",
    credentialId: "6289558f-6884-4945-8dec-b1a21894d79f",
    credentialUrl:
      "https://oaiacademy.credential.net/6289558f-6884-4945-8dec-b1a21894d79f",
    featured: true,
  },
  {
    id: 17,
    image: "/images/certificates/openai-academy-applied-ai-foundations.png",
    title: "Applied AI Foundations",
    description:
      "Trilha intermediária da OpenAI Academy para aplicar IA em trabalho recorrente: quebrar workflows em etapas, identificar onde a IA ajuda e montar um plano prático de uso ao longo do processo.",
    issuer: "OpenAI Academy",
    startedAt: "2026-11",
    issuedAt: "2026-11",
    hours: "~80min",
    category: ["Inteligência Artificial"],
    skills: [
      "AI workflows",
      "Process design",
      "Prompting aplicado",
      "Context setting",
      "Human review checkpoints",
    ],
    topics: [
      "Aplicação de IA em workflows recorrentes",
      "Decomposição de tarefas em etapas",
      "Identificação de pontos de alavancagem com IA",
      "Planejamento prático de uso de IA",
      "Revisão humana e consistência no processo",
    ],
    practicalApplication:
      "Transformação de uma tarefa real de trabalho em um fluxo reutilizável com apoio de IA e pontos de revisão.",
    impact:
      "Uso mais consistente e estruturado de IA em processos do dia a dia, com melhor critério de onde e como aplicar.",
    credentialId: "7e1d16af-c40a-4dbb-914f-43e95259dc89",
    credentialUrl:
      "https://oaiacademy.credential.net/7e1d16af-c40a-4dbb-914f-43e95259dc89",
    featured: true,
  },
  {
    id: 18,
    image: "",
    title: "Java Completo: OO, Spring Boot, JPA e Projetos",
    description:
      "Formação completa em Java e Programação Orientada a Objetos, cobrindo sintaxe, OO, UML, JDBC, JavaFX, Spring Boot, JPA/Hibernate, MySQL, MongoDB e práticas de mercado, com projetos e exercícios.",
    issuer: "Udemy",
    startedAt: "2026-11",
    issuedAt: null,
    hours: "54h",
    category: ["Backend", "Fundamentos"],
    skills: [
      "Java",
      "Orientação a Objetos",
      "Spring Boot",
      "JPA / Hibernate",
      "MySQL",
      "MongoDB",
      "JDBC",
      "Maven",
    ],
    topics: [
      "Lógica, sintaxe Java e OO",
      "UML, herança, polimorfismo e interfaces",
      "Generics, lambdas e Stream API",
      "JDBC, JPA/Hibernate e Spring Data",
      "Spring Boot, JavaFX, MySQL e MongoDB",
    ],
    practicalApplication:
      "Base para desenvolvimento backend em Java com Spring Boot, persistência relacional/NoSQL e construção de soluções orientadas a objetos.",
    impact:
      "Fortalecimento da stack Java no backend, alinhada ao uso profissional com Spring e acesso a dados.",
    featured: false,
  },
  {
    id: 19,
    image: "/images/certificates/openai-academy-agents-and-workflows.png",
    title: "Agents and Workflows",
    description:
      "Trilha intermediária da OpenAI Academy sobre agentes e fluxos de trabalho estruturados: fornecer contexto, definir saídas, estabelecer limites, revisar resultados e melhorar workflows ao longo do tempo.",
    issuer: "OpenAI Academy",
    startedAt: "2026-11",
    issuedAt: "2026-11",
    hours: "~90min",
    category: ["Inteligência Artificial"],
    skills: [
      "AI agents",
      "Workflow design",
      "Context setting",
      "Output definition",
      "Human review",
    ],
    topics: [
      "Direção de trabalho com agentes",
      "Contexto, saídas e limites",
      "Revisão de resultados",
      "Melhoria contínua de workflows",
      "Uso estruturado de IA assistida por agentes",
    ],
    practicalApplication:
      "Direção de tarefas reais com agentes, definindo contexto, limites e checkpoints de revisão humana.",
    impact:
      "Capacidade de operar fluxos mais estruturados com IA agentica, mantendo controle e qualidade do resultado final.",
    featured: true,
  },
];

/** Ordem na home: B2B → Fotocord → Mais Nítido → Voxa → DR Insights */
export const HOME_PROJECT_IDS = [1, 2, 5, 3, 4] as const;

export function getProjectsByIds(ids: readonly number[] | number[]) {
  return ids
    .map((id) => projects.find((p) => p.id === id))
    .filter((p): p is Project => p != null);
}

/** Índice em translations.projects.items até alinhar com os ids */
const PROJECT_TRANSLATION_ITEM_INDEX: Record<number, number> = {
  1: 3,
  2: 1,
  3: 0,
  4: 2,
  5: 4,
};

export function getProjectTranslationItem<T>(
  items: T[] | undefined,
  projectId: number,
): T | undefined {
  if (!items?.length) return undefined;
  const idx = PROJECT_TRANSLATION_ITEM_INDEX[projectId];
  return items[idx ?? projectId - 1];
}

export const projects: Project[] = [
  {
    id: 1,
    title: "B2BHotel – Plataforma SaaS de Gestão e Intermediação de Serviços para Hotéis",
    des: "Plataforma SaaS B2B para intermediação e gestão de serviços no setor hoteleiro, conectando hotéis, prestadores e equipe administrativa.",
    img: "/b2b/home-hotel.PNG",
    iconLists: ["/re.svg", "/next.svg", "/ts.svg", "/chakra.svg", "/git.svg", "/java.svg", "/postgresql.svg"],
    link: "",
    media: [
      { src: "/b2b/home-hotel.PNG", type: "image" as const },
      { src: "/b2b/vagas.PNG", type: "image" as const },
      { src: "/b2b/home.PNG", type: "image" as const },
      { src: "/b2b/agenda.PNG", type: "image" as const },
    ],
    clientName: "Cognitiva Brasil",
    clientLogo: "/cognitiva_brasil_tecnologias_educacionais_logo.jpg",
  },
  {
    id: 2,
    title: "Fotocord",
    des: "App para criar um fotolivro no celular e recebê-lo impresso em casa, com diagramação automática, pagamentos integrados e backoffice de operação.",
    img: "/fotocord/cartoes-salvos.JPG",
    iconLists: ["/re.svg", "/ts.svg", "/nestjs.svg", "/postgresql.svg", "/next.svg"],
    iconListsDetail: [
      "/re.svg",
      "/ts.svg",
      "/expo.svg",
      "/nestjs.svg",
      "/nodejs.svg",
      "/next.svg",
      "/postgresql.svg",
      "/prisma.svg",
      "/keycloak.svg",
      "/dock.svg",
    ],
    clientName: "Cognitiva Brasil",
    clientLogo: "/cognitiva_brasil_tecnologias_educacionais_logo.jpg",
    media: [
      { src: "/fotocord/login-app.JPG", type: "image" as const },
      { src: "/fotocord/fluxo-cadastro-fotocord.mp4", type: "video" as const },
      { src: "/fotocord/tela-verificacao-email-app.JPG", type: "image" as const },
      { src: "/fotocord/tela-notificacoes-app.JPG", type: "image" as const },
      { src: "/fotocord/assinatura-app.JPG", type: "image" as const },
      { src: "/fotocord/cartoes-salvos.JPG", type: "image" as const },
      { src: "/fotocord/cadastro-cartap-app.JPG", type: "image" as const },
      { src: "/fotocord/pix-gerado.JPG", type: "image" as const },
      { src: "/fotocord/fluxo-pagamento-fotocord.mp4", type: "video" as const },
    ],
  },
  {
    id: 3,
    title: "Voxa – Plataforma de Desenvolvimento e Orientação de Carreira",
    des: "Plataforma digital de autoconhecimento e orientação de carreira, com testes, avaliações e simulação de entrevistas com IA.",
    img: "/voxa/voxa1.PNG",
    iconLists: ["/re.svg", "/next.svg", "/ts.svg", "/chakra.svg", "/dock.svg", "/git.svg", "/java.svg", "/postgresql.svg", "/git.svg"],
    link: "",
    media: [
      { src: "/voxa/voxa1.PNG", type: "image" as const },
      { src: "/voxa/voxa2.PNG", type: "image" as const },
      { src: "/voxa/solu2.PNG", type: "image" as const },
      { src: "/voxa/Video%20Project%202.mp4", type: "video" as const },
    ],
    clientName: "Cognitiva Brasil",
    clientLogo: "/cognitiva_brasil_tecnologias_educacionais_logo.jpg",
  },
  {
    id: 4,
    title: "DR Insights — Plataforma de Inteligência e Análise de Dados",
    des: "Plataforma de insights e análise de dados para empresas, integrando múltiplas APIs de redes sociais para análise de posts, textos, documentos e dados de startups.",
    img: "/dr/DrInsights4.PNG",
    iconLists: ["/next.svg", "/re.svg", "/ts.svg", "/chakra.svg", "java.svg", "/postgresql.svg", "/git.svg"],
    link: "",
    media: [
      { src: "/dr/dr2.PNG", type: "image" as const },
      { src: "/dr/Dr6.PNG", type: "image" as const },
      { src: "/dr/Dr3.PNG", type: "image" as const },
      { src: "/dr/DrInsights4.PNG", type: "image" as const },
    ],
    clientName: "Cognitiva Brasil",
    clientLogo: "/cognitiva_brasil_tecnologias_educacionais_logo.jpg",
  },
  {
    id: 5,
    title: "Mais Nítido – Plataforma SaaS de Mentoria para Comunidades e Empresas",
    des: "Plataforma SaaS de mentoria profissional que conecta mentorados e mentores dentro de comunidades, com agendamento, videochamada, avaliação, créditos e analytics para RH.",
    img: "/maisnitido/03-perfil-do-mentor.png",
    iconLists: [],
    link: "",
    media: [
      { src: "/maisnitido/01-cadastro-escolha-de-perfil.png", type: "image" as const },
      { src: "/maisnitido/02-busca-de-mentores.png", type: "image" as const },
      { src: "/maisnitido/03-perfil-do-mentor.png", type: "image" as const },
      { src: "/maisnitido/04-proximas-mentorias-e-coletiva.png", type: "image" as const },
      { src: "/maisnitido/05-mentorias-avaliadas.png", type: "image" as const },
      { src: "/maisnitido/06-agenda-do-mentor.png", type: "image" as const },
      { src: "/maisnitido/07-carteira-do-mentor.png", type: "image" as const },
      { src: "/maisnitido/08-rh-participantes.png", type: "image" as const },
      { src: "/maisnitido/09-rh-analytics.png", type: "image" as const },
      { src: "/maisnitido/10-rh-mentorias-executadas.png", type: "image" as const },
      { src: "/maisnitido/11-admin-area-e-central-de-chamadas.png", type: "image" as const },
      { src: "/maisnitido/demo-telas.mp4", type: "video" as const },
      { src: "/videos/cognitiva-site.mp4", type: "video" as const },
    ],
    clientName: "Cognitiva Brasil",
    clientLogo: "/cognitiva_brasil_tecnologias_educacionais_logo.jpg",
  },
  // {
  //   id: 3,
  //   title: "Mini blog app",
  //   des: "A REAL Software-as-a-Service app with AI features and a payments and credits system using the latest tech stack.",
  //   img: "/p3.svg",
  //   iconLists: ["/re.svg", "/tail.svg", "/ts.svg", "/next.svg", "/c.svg"],
  //   link: "/ui.aiimg.com",
  // },
  // {
  //   id: 4,
  //   title: "Animated Apple Iphone 3D Website",
  //   des: "Recreated the Apple iPhone 15 Pro website, combining GSAP animations and Three.js 3D effects..",
  //   img: "/p4.svg",
  //   iconLists: ["/next.svg", "/tail.svg", "/ts.svg", "/three.svg", "/gsap.svg"],
  //   link: "/ui.apple.com",
  // },
];

export type EngineeringPrinciple = {
  id: number;
  title: string;
  description: string;
  category: string;
  tags: string[];
  visibleIn?: ViewMode[];
  /** Exibir na seção da home (apenas alguns em destaque) */
  featured?: boolean;
};

export const engineeringPrinciples: EngineeringPrinciple[] = [
  {
    id: 1,
    title: "Separação Clara de Responsabilidades",
    category: "Arquitetura",
    tags: ["Clean Architecture", "SRP", "Modularização"],
    description:
      "Estruturação da aplicação com separação clara entre camadas (controller, service e repository), reduzindo acoplamento entre componentes e promovendo maior manutenibilidade, testabilidade e evolução do sistema.",
    visibleIn: ["recruiter", "technical"],
    featured: true,
  },
  {
    id: 2,
    title: "Arquitetura RESTful e Contratos de API Consistentes",
    category: "Backend",
    tags: ["REST", "Spring Boot", "API Contracts"],
    description:
      "Desenvolvimento de APIs REST seguindo boas práticas de padronização de rotas, versionamento e definição de contratos estáveis, garantindo previsibilidade e integração confiável entre frontend e backend.",
    visibleIn: ["recruiter", "technical"],
    featured: true,
  },
  {
    id: 3,
    title: "Controle de Acesso Baseado em Roles",
    category: "Segurança",
    tags: ["RBAC", "Autorização", "JWT"],
    description:
      "Implementação de controle de acesso baseado em papéis (RBAC) no backend, assegurando que diferentes perfis de usuário tenham permissões adequadas e acesso restrito às funcionalidades autorizadas.",
    visibleIn: ["recruiter", "technical"],
    featured: true,
  },
  {
    id: 4,
    title: "Arquitetura de Frontend Escalável",
    category: "Frontend",
    tags: ["React", "Next.js", "Componentização"],
    description:
      "Estruturação do frontend com componentização reutilizável, separação entre lógica de negócio e apresentação e organização de código orientada a domínio, facilitando escalabilidade e manutenção.",
    visibleIn: ["recruiter", "technical"],
  },
  {
    id: 5,
    title: "Modelagem e Persistência de Dados Consistentes",
    category: "Banco de Dados",
    tags: ["PostgreSQL", "Modelagem Relacional"],
    description:
      "Modelagem de dados relacional com foco em integridade, normalização e eficiência de consultas, utilizando PostgreSQL para garantir consistência e confiabilidade na persistência das informações.",
    visibleIn: ["technical"],
  },
  {
    id: 6,
    title: "Infraestrutura e Deploy em Ambiente Cloud",
    category: "DevOps",
    tags: ["AWS", "Cloud", "Deploy"],
    description:
      "Configuração de infraestrutura e deploy em ambiente cloud, com separação adequada de ambientes (homologação e produção), gerenciamento seguro de variáveis e organização de processos de entrega.",
    visibleIn: ["technical"],
  },
  {
    id: 7,
    title: "Código Limpo e Boas Práticas de Engenharia",
    category: "Qualidade",
    tags: ["Clean Code", "Testes", "Manutenibilidade"],
    description:
      "Aplicação de princípios de código limpo, incluindo nomenclatura clara, funções com responsabilidade única e estrutura modular, contribuindo para maior legibilidade, manutenibilidade e redução de débito técnico.",
    visibleIn: ["technical"],
  },
  {
    id: 8,
    title: "Padronização de Geração de Relatórios",
    category: "Backend",
    tags: ["PDF", "CSV", "XLSX", "Exportação"],
    description:
      "Implementação de geração de relatórios em múltiplos formatos (PDF, CSV e XLSX), com padronização de contratos e reutilização de dados, garantindo consistência e confiabilidade nas exportações.",
    visibleIn: ["technical"],
  },
  {
    id: 9,
    title: "Otimização de Consultas e Performance de Dados",
    category: "Banco de Dados",
    tags: ["Performance", "Índices", "Queries"],
    description:
      "Otimização de consultas e modelagem de índices para reduzir carga no banco de dados, evitar problemas como N+1 queries e melhorar o tempo de resposta das aplicações.",
    visibleIn: ["technical"],
  },
];

export const testimonials = [
  {
    quote:
      "Collaborating with Lucas Pilati was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Lucas's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Lucas is the ideal partner.",
    name: "Michael Johnson",
    title: "Director of AlphaStream Technologies",
  },
  {
    quote:
      "Collaborating with Lucas Pilati was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Lucas's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Lucas is the ideal partner.",
    name: "Michael Johnson",
    title: "Director of AlphaStream Technologies",
  },
  {
    quote:
      "Collaborating with Lucas Pilati was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Lucas's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Lucas is the ideal partner.",
    name: "Michael Johnson",
    title: "Director of AlphaStream Technologies",
  },
  {
    quote:
      "Collaborating with Lucas Pilati was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Lucas's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Lucas is the ideal partner.",
    name: "Michael Johnson",
    title: "Director of AlphaStream Technologies",
  },
  {
    quote:
      "Collaborating with Lucas Pilati was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Lucas's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Lucas is the ideal partner.",
    name: "Michael Johnson",
    title: "Director of AlphaStream Technologies",
  },
];

export const companies = [
  {
    id: 1,
    name: "cloudinary",
    img: "/cloud.svg",
    nameImg: "/cloudName.svg",
  },
  {
    id: 2,
    name: "appwrite",
    img: "/app.svg",
    nameImg: "/appName.svg",
  },
  {
    id: 3,
    name: "HOSTINGER",
    img: "/host.svg",
    nameImg: "/hostName.svg",
  },
  {
    id: 4,
    name: "stream",
    img: "/s.svg",
    nameImg: "/streamName.svg",
  },
  {
    id: 5,
    name: "docker.",
    img: "/dock.svg",
    nameImg: "/dockerName.svg",
  },
];

export type ExperienceStackGroupId =
  | "frontend"
  | "backend"
  | "data"
  | "mobile"
  | "infra";

export type ExperienceStackGroup = {
  id: ExperienceStackGroupId;
  icons: string[];
  /** Tecnologias sem ícone no repositório; aparecem como chip de texto. */
  extras?: string[];
};

export type WorkExperienceItem = {
  id: string;
  title: string;
  company: string;
  period: string;
  /** Início em `YYYY-MM`, usado para calcular a duração. */
  startedAt: string;
  /** Fim em `YYYY-MM`. `null` = experiência atual. */
  endedAt: string | null;
  location: string;
  thumbnail: string;
  companyLogo?: string;
  iconLists: string[];
  /** Stack completa na página de detalhes. */
  iconListsDetail?: string[];
  stackGroups?: ExperienceStackGroup[];
  /** Projetos do portfólio ligados a esta experiência */
  relatedProjectIds?: number[];
};

export const workExperience: WorkExperienceItem[] = [
  {
    id: "cognitiva",
    title: "Full Stack Developer",
    company: "Cognitiva Brasil · TechForge",
    period: "12/2023 a Atual",
    startedAt: "2023-12",
    endedAt: null,
    location: "Brasil",
    thumbnail: "/exp1.svg",
    companyLogo: "/cognitiva_brasil_tecnologias_educacionais_logo.jpg",
    iconLists: [
      "/java.svg",
      "/spring.svg",
      "/nestjs.svg",
      "/re.svg",
      "/next.svg",
      "/ts.svg",
      "/postgresql.svg",
      "/keycloak.svg",
    ],
    iconListsDetail: [
      "/java.svg",
      "/spring.svg",
      "/nodejs.svg",
      "/nestjs.svg",
      "/js.png",
      "/ts.svg",
      "/re.svg",
      "/next.svg",
      "/html.png",
      "/css.png",
      "/postgresql.svg",
      "/sqlserver.svg",
      "/prisma.svg",
      "/keycloak.svg",
      "/chakra.svg",
      "/expo.svg",
      "/tail.svg",
      "/dock.svg",
      "/cloud.svg",
      "/git.svg",
    ],
    stackGroups: [
      {
        id: "frontend",
        icons: [
          "/re.svg",
          "/next.svg",
          "/ts.svg",
          "/js.png",
          "/html.png",
          "/css.png",
          "/chakra.svg",
          "/tail.svg",
        ],
      },
      {
        id: "backend",
        icons: [
          "/java.svg",
          "/spring.svg",
          "/nodejs.svg",
          "/nestjs.svg",
          "/keycloak.svg",
        ],
        extras: ["Python (FastAPI, Celery)", "GraphQL"],
      },
      {
        id: "data",
        icons: ["/postgresql.svg", "/sqlserver.svg", "/prisma.svg"],
        extras: ["Redis"],
      },
      {
        id: "mobile",
        icons: ["/expo.svg"],
        extras: ["React Native"],
      },
      {
        id: "infra",
        icons: ["/dock.svg", "/cloud.svg", "/git.svg"],
        extras: ["Jest", "React Testing Library", "CI/CD"],
      },
    ],
    relatedProjectIds: [3, 1, 5, 4, 2],
  },
  {
    id: "ezap",
    title: "Front-End Developer Freelancer",
    company: "Ezap Comunicação Integrada para Empresas",
    period: "01/2025 a 03/2025",
    startedAt: "2025-01",
    endedAt: "2025-03",
    location: "Brasil",
    thumbnail: "/exp2.svg",
    iconLists: ["/re.svg", "/next.svg", "/ts.svg", "/tail.svg", "/git.svg"],
    iconListsDetail: ["/re.svg", "/next.svg", "/ts.svg", "/tail.svg", "/git.svg"],
    stackGroups: [
      {
        id: "frontend",
        icons: ["/re.svg", "/next.svg", "/ts.svg", "/tail.svg"],
        extras: ["Radix UI", "Intro.js"],
      },
      {
        id: "infra",
        icons: ["/git.svg"],
      },
    ],
  },
];

export function getWorkExperience(id: string): WorkExperienceItem | undefined {
  return workExperience.find((item) => item.id === id);
}

export const socialMedia = [
  {
    id: 1,
    img: "/git.svg",
    link: "https://github.com/pilatis",
  },
  {
    id: 2,
    img: "/link.svg",
    link: "https://www.linkedin.com/in/lucas-pilati-15109b293/",
  },
];
