export interface ResearchPhase {
  id: number;
  name: string;
  shortDesc: string;
  iconName: string;
}

export const RESEARCH_PHASES: ResearchPhase[] = [
  {
    id: 1,
    name: "Prospecção do tema",
    shortDesc: "Exploração inicial de temas de pesquisa, brainstroming de hipóteses e lacunas do conhecimento.",
    iconName: "Compass",
  },
  {
    id: 2,
    name: "Delimitação e terminologia",
    shortDesc: "Definição de escopo, conceitos-chave, vocabulários controlados e termos de busca.",
    iconName: "Target",
  },
  {
    id: 3,
    name: "Busca bibliográfica estruturada",
    shortDesc: "Formulação de equações de busca em bases de dados (Scopus, Web of Science, PubMed, etc.).",
    iconName: "Search",
  },
  {
    id: 4,
    name: "Descoberta apoiada por IA / busca semântica",
    shortDesc: "Localização inteligente de artigos via grafos de citações e correspondência de conceitos.",
    iconName: "Sparkles",
  },
  {
    id: 5,
    name: "Estratégia de busca",
    shortDesc: "Refinamento de filtros, operadores booleanos e reprodutibilidade do protocolo de busca.",
    iconName: "Filter",
  },
  {
    id: 6,
    name: "Mapeamento da literatura",
    shortDesc: "Sintese visual, identificação de co-citações e tendências temporais em redes de autores.",
    iconName: "GitFork",
  },
  {
    id: 7,
    name: "Gestão bibliográfica",
    shortDesc: "Organização de referências, remoção de duplicatas e padronização de citações (ABNT/APA).",
    iconName: "BookOpen",
  },
  {
    id: 8,
    name: "Exploração de corpus documental selecionado",
    shortDesc: "Extração de tópicos, sintese de múltiplos PDFs, Q&A em documentos e leitura assistida.",
    iconName: "FileText",
  },
  {
    id: 9,
    name: "Gestão dos dados (PGD/RDM)",
    shortDesc: "Plano de gestão de dados de pesquisa, dados abertos, FAIR e curadoria digital.",
    iconName: "Database",
  },
  {
    id: 10,
    name: "Escrita científica",
    shortDesc: "Apoio no rascunho de seções, revisão gramatical, concisão, clareza e estrutura acadêmica.",
    iconName: "PenTool",
  },
  {
    id: 11,
    name: "Avaliação crítica e descoberta de novos recursos",
    shortDesc: "Checklist metodológico, detecção de limitações, checagem de integridade e novos alertas.",
    iconName: "CheckCircle",
  },
];

export const PRICING_TYPES = ["Todos", "Gratuito", "Freemium", "Pago"] as const;
