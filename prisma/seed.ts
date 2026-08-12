import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting seed database...');

  // Clean existing data
  await prisma.academicWork.deleteMany();
  await prisma.phaseRating.deleteMany();
  await prisma.aITool.deleteMany();
  await prisma.user.deleteMany();

  // Create Users
  const hashedPassword = await bcrypt.hash('Senha123!', 10);

  const admin = await prisma.user.create({
    data: {
      name: 'Hugo da Silva Carlos',
      email: 'hugo.carlos@usp.br',
      passwordHash: hashedPassword,
      role: 'ADMIN',
    },
  });

  const professor = await prisma.user.create({
    data: {
      name: 'Profa. Dra. Cibele',
      email: 'cibele@usp.br',
      passwordHash: hashedPassword,
      role: 'PROFESSOR',
    },
  });

  const student = await prisma.user.create({
    data: {
      name: 'Estudante PPGCI-USP',
      email: 'aluno@usp.br',
      passwordHash: hashedPassword,
      role: 'STUDENT',
    },
  });

  console.log('✅ Users seeded');

  // AI Tools Data
  const toolsData = [
    {
      name: 'ChatGPT',
      url: 'https://chatgpt.com',
      summary: 'Assistente de IA generativa versátil da OpenAI para ideação, estruturação e revisão.',
      description: 'O ChatGPT é um modelo de linguagem de grande porte (LLM) amplamente empregado na prospecção de ideias, síntese de tópicos complexos, tradução e aprimoramento da escrita científica.',
      usabilityNotes: 'Interface intuitiva; excelente para brainstorming inicial. Exige verificação criteriosa contra alucinações de citações.',
      pricingType: 'Freemium',
      priceDetails: 'Plano gratuito (GPT-4o mini) e Pro ($20/mês para GPT-4o)',
      phases: [
        'Prospecção do tema',
        'Delimitação e terminologia',
        'Exploração de corpus documental selecionado',
        'Escrita científica',
      ],
      ratings: [
        { phase: 'Prospecção do tema', stars: 5, comment: 'Excelente para brainstorm inicial de palavras-chave e escopo.', userId: admin.id },
        { phase: 'Delimitação e terminologia', stars: 4, comment: 'Ajuda a refinar termos técnicos em diferentes idiomas.', userId: professor.id },
        { phase: 'Escrita científica', stars: 4, comment: 'Ótimo assistente de estilística e concisão textual.', userId: student.id },
      ],
      works: [
        {
          title: 'O impacto de LLMs no fluxo de trabalho de pós-graduandos em Ciência da Informação',
          publicationUrlOrDoi: 'https://doi.org/10.11606/ppgci.2026.01',
          description: 'Estudo de caso no PPGCI-USP avaliando o ganho de produtividade na fase de escrita inicial.',
          userId: admin.id,
        },
      ],
    },
    {
      name: 'Gemini',
      url: 'https://gemini.google.com',
      summary: 'Modelo multimodal do Google integrado ao ecossistema acadêmico de ferramentas de busca.',
      description: 'O Gemini oferece suporte multimodal para leitura de gráficos, imagens e documentos em texto, com integração nativa ao ecossistema Google Workspace e capacidade estendida de contexto.',
      usabilityNotes: 'Grande janela de contexto de tokens; excelente capacidade de analisar documentos extensos diretamente.',
      pricingType: 'Freemium',
      priceDetails: 'Gratuito com conta Google / Google One AI Premium ($19.99/mês)',
      phases: [
        'Prospecção do tema',
        'Busca bibliográfica estruturada',
        'Exploração de corpus documental selecionado',
        'Escrita científica',
      ],
      ratings: [
        { phase: 'Prospecção do tema', stars: 5, comment: 'Integração rápida com pesquisas na web em tempo real.', userId: professor.id },
        { phase: 'Exploração de corpus documental selecionado', stars: 5, comment: 'Consegue ler PDFs gigantescos sem perder o contexto.', userId: admin.id },
        { phase: 'Escrita científica', stars: 4, comment: 'Textos muito bem articulados em português.', userId: student.id },
      ],
      works: [
        {
          title: 'Análise multimodal de gráficos científicos com Gemini 2.0 Pro',
          publicationUrlOrDoi: 'https://doi.org/10.11606/ppgci.2026.02',
          description: 'Relato metodológico de extração de dados tabulares e gráficos em teses do PPGCI.',
          userId: professor.id,
        },
      ],
    },
    {
      name: 'Claude',
      url: 'https://claude.ai',
      summary: 'Assistente da Anthropic focado em raciocínio analítico, síntese rigorosa e redação acadêmica.',
      description: 'Conhecido pela alta fidelidade de interpretação de textos densos, o Claude se destaca na redação científica sofisticada, síntese de literatura e análise crítica de argumentos acadêmicos.',
      usabilityNotes: 'Tom de escrita natural e rigoroso; reduz consideravelmente vieses de alucinação em análises de texto.',
      pricingType: 'Freemium',
      priceDetails: 'Versão gratuita com limite de mensagens / Pro por $20/mês',
      phases: [
        'Delimitação e terminologia',
        'Exploração de corpus documental selecionado',
        'Escrita científica',
        'Avaliação crítica e descoberta de novos recursos',
      ],
      ratings: [
        { phase: 'Escrita científica', stars: 5, comment: 'Sem dúvida o melhor modelo para revisão de estilo acadêmico fluido.', userId: admin.id },
        { phase: 'Avaliação crítica e descoberta de novos recursos', stars: 5, comment: 'Sensacional para apontar fragilidades em argumentos metodológicos.', userId: professor.id },
      ],
      works: [],
    },
    {
      name: 'NotebookLM',
      url: 'https://notebooklm.google.com',
      summary: 'Caderno de notas fundamentado em fontes próprias com geração de resumos e podcasts interativos.',
      description: 'Desenvolvido pelo Google, o NotebookLM permite ao pesquisador carregar seus próprios PDFs, artigos e documentos, garantindo que todas as respostas e citações sejam 100% extraídas exclusivamente dos materiais fornecidos.',
      usabilityNotes: 'Zero alucinação em relação ao corpus carregado. Citações clicáveis direto nas páginas de origem.',
      pricingType: 'Gratuito',
      priceDetails: '100% Gratuito durante a fase atual do Google Labs',
      phases: [
        'Mapeamento da literatura',
        'Exploração de corpus documental selecionado',
        'Escrita científica',
        'Avaliação crítica e descoberta de novos recursos',
      ],
      ratings: [
        { phase: 'Exploração de corpus documental selecionado', stars: 5, comment: 'A melhor ferramenta para interrogar 20 artigos de uma só vez.', userId: admin.id },
        { phase: 'Mapeamento da literatura', stars: 5, comment: 'As notas automáticas e guia de estudo facilitam muito a revisão bibliográfica.', userId: student.id },
      ],
      works: [
        {
          title: 'Cadernos de Leitura Inteligentes: O uso do NotebookLM na disciplina MPI4008',
          publicationUrlOrDoi: 'https://doi.org/10.11606/ppgci.2026.03',
          description: 'Experiência prática de síntese da ementa do curso com repositório de PDFs.',
          userId: student.id,
        },
      ],
    },
    {
      name: 'Semantic Scholar',
      url: 'https://www.semanticscholar.org',
      summary: 'Motor de busca semântica acadêmica baseado em IA do Allen Institute for AI.',
      description: 'Analisa milhões de artigos científicos extraindo citações influentes, métodos utilizados, resultados principais e conexões semânticas entre diferentes publicações de forma automatizada.',
      usabilityNotes: 'Gratuito e sem anúncios. Filtros robustos por área, ano e impacto de citação.',
      pricingType: 'Gratuito',
      priceDetails: 'Gratuito para toda a comunidade acadêmica mundial',
      phases: [
        'Busca bibliográfica estruturada',
        'Descoberta apoiada por IA / busca semântica',
        'Estratégia de busca',
        'Mapeamento da literatura',
      ],
      ratings: [
        { phase: 'Descoberta apoiada por IA / busca semântica', stars: 5, comment: 'Essencial para descobrir artigos por relevância semântica além de palavras-chave exatas.', userId: professor.id },
        { phase: 'Busca bibliográfica estruturada', stars: 5, comment: 'O indicador de Highly Influential Citations economiza dezenas de horas.', userId: admin.id },
      ],
      works: [],
    },
    {
      name: 'SciSpace',
      url: 'https://typeset.io',
      summary: 'Plataforma integrada de exploração bibliográfica, Copilot para leitura de PDFs e tabelas.',
      description: 'Permite pesquisar milhões de artigos, formular perguntas em linguagem natural e conversar diretamente com arquivos PDF, extraindo tabelas, conclusões e conceitos com explicações simplificadas.',
      usabilityNotes: 'Excelente para quem lê artigos em inglês e precisa de explicações e traduções simultâneas.',
      pricingType: 'Freemium',
      priceDetails: 'Plano básico gratuito; Premium por $12/mês com perguntas ilimitadas',
      phases: [
        'Descoberta apoiada por IA / busca semântica',
        'Mapeamento da literatura',
        'Exploração de corpus documental selecionado',
      ],
      ratings: [
        { phase: 'Exploração de corpus documental selecionado', stars: 5, comment: 'O Copilot de leitura tira dúvidas de fórmulas e gráficos na hora.', userId: student.id },
        { phase: 'Descoberta apoiada por IA / busca semântica', stars: 4, comment: 'A matriz comparativa de artigos é espetacular.', userId: admin.id },
      ],
      works: [],
    },
    {
      name: 'Litmaps',
      url: 'https://www.litmaps.com',
      summary: 'Mapeamento visual de redes de citações para descobertas bibliográficas e mapas de literatura.',
      description: 'Litmaps gera grafos interativos onde cada nó é um artigo científico. A posição e tamanho dos nós refletem a data de publicação e contagem de citações, permitindo visualizar a evolução de um tópico.',
      usabilityNotes: 'Interface visual altamente responsiva. Perfeito para identificar o "artigo seminal" de uma área.',
      pricingType: 'Freemium',
      priceDetails: 'Grátis até 10 mapas ativos; Pro por $10/mês',
      phases: [
        'Estratégia de busca',
        'Mapeamento da literatura',
        'Descoberta apoiada por IA / busca semântica',
      ],
      ratings: [
        { phase: 'Mapeamento da literatura', stars: 5, comment: 'Visualizar a genealogia de citações em mapa 2D é transformador.', userId: professor.id },
        { phase: 'Estratégia de busca', stars: 4, comment: 'Ideal para garantir que nenhum artigo clássico ficou de fora.', userId: student.id },
      ],
      works: [],
    },
    {
      name: 'ResearchRabbit',
      url: 'https://www.researchrabbit.ai',
      summary: 'Plataforma visual de descoberta de artigos ("Spotify para trabalhos acadêmicos").',
      description: 'Permite criar coleções de artigos e descobre automaticamente publicações relacionadas, redes de coautorias, trabalhos anteriores e posteriores com atualizações periódicas no e-mail.',
      usabilityNotes: 'Interface dinâmica e muito fluida. 100% focada na jornada de descoberta do pesquisador.',
      pricingType: 'Gratuito',
      priceDetails: 'Gratuito para pesquisadores',
      phases: [
        'Busca bibliográfica estruturada',
        'Descoberta apoiada por IA / busca semântica',
        'Mapeamento da literatura',
      ],
      ratings: [
        { phase: 'Descoberta apoiada por IA / busca semântica', stars: 5, comment: 'As recomendações parecem mágicas e encontram papers que o Google Scholar não mostra.', userId: admin.id },
        { phase: 'Mapeamento da literatura', stars: 5, comment: 'Exporta facilmente para Zotero e Mendeley.', userId: student.id },
      ],
      works: [],
    },
    {
      name: 'Mendeley',
      url: 'https://www.mendeley.com',
      summary: 'Gerenciador de referências bibliográficas da Elsevier com integração a navegadores e Word.',
      description: 'Ferramenta tradicional de gestão de biblioteca pessoal, organização em pastas, anotações colaborativas em PDFs e gerador de citações automáticas em múltiplos estilos acadêmicos.',
      usabilityNotes: 'Web Importer prático para salvar artigos de qualquer base com um único clique.',
      pricingType: 'Gratuito',
      priceDetails: 'Gratuito até 2GB de armazenamento em nuvem',
      phases: [
        'Busca bibliográfica estruturada',
        'Gestão bibliográfica',
        'Gestão dos dados (PGD/RDM)',
      ],
      ratings: [
        { phase: 'Gestão bibliográfica', stars: 5, comment: 'Gerenciador sólido para padronização ABNT/APA em teses.', userId: professor.id },
        { phase: 'Gestão dos dados (PGD/RDM)', stars: 4, comment: 'Integração direta com o Mendeley Data para publicação de conjuntos de dados.', userId: admin.id },
      ],
      works: [],
    },
    {
      name: 'Zotero',
      url: 'https://www.zotero.org',
      summary: 'Gerenciador de referências de código aberto com amplo suporte a plugins e plugins de IA.',
      description: 'Zotero é o padrão-ouro em gestão bibliográfica livre, com ecossistema de extensões (como Zotero Integration para Obsidian/Logseq, plugins de IA para síntese de PDFs e leitor de PDF embutido).',
      usabilityNotes: 'Código aberto, altamente personalizável e sem bloqueios de fornecedor.',
      pricingType: 'Gratuito',
      priceDetails: '100% Gratuito e Código Aberto (300MB de sync de mídia grátis)',
      phases: [
        'Estratégia de busca',
        'Gestão bibliográfica',
        'Gestão dos dados (PGD/RDM)',
      ],
      ratings: [
        { phase: 'Gestão bibliográfica', stars: 5, comment: 'Imprescindível no PPGCI. A integração com plugins de IA abre infinitas possibilidades.', userId: admin.id },
        { phase: 'Gestão dos dados (PGD/RDM)', stars: 5, comment: 'Extração automática de metadados DOI e RIS imbatível.', userId: professor.id },
      ],
      works: [
        {
          title: 'Organização de fontes de pesquisa e reprodutibilidade com Zotero e plugins no PPGCI-USP',
          publicationUrlOrDoi: 'https://doi.org/10.11606/ppgci.2026.04',
          description: 'Tutorial metodológico de preservação e catalogação de corpus documental.',
          userId: admin.id,
        },
      ],
    },
  ];

  for (const item of toolsData) {
    const { ratings, works, ...toolFields } = item;

    const tool = await prisma.aITool.create({
      data: {
        ...toolFields,
        createdByUserId: admin.id,
      },
    });

    for (const r of ratings) {
      await prisma.phaseRating.create({
        data: {
          toolId: tool.id,
          userId: r.userId,
          phaseName: r.phase,
          ratingStars: r.stars,
          comment: r.comment,
        },
      });
    }

    for (const w of works) {
      await prisma.academicWork.create({
        data: {
          toolId: tool.id,
          userId: w.userId,
          title: w.title,
          publicationUrlOrDoi: w.publicationUrlOrDoi,
          description: w.description,
        },
      });
    }
  }

  console.log('✅ AI Tools, Phase Ratings, and Academic Works seeded successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
