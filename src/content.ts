export const projects = [
  {
    id: 'enterprise-rag',
    name: 'Enterprise RAG',
    url: 'https://github.com/fsoaz/enterprise-rag',
    type: ['DOCUMENT INTELLIGENCE', 'INTELIGÊNCIA DOCUMENTAL'],
    stack: 'FastAPI · PostgreSQL · pgvector',
    desc: [
      'Answers questions about an organization’s documents in English or Portuguese, with citations to the original passages.',
      'Responde a perguntas sobre documentos de uma organização em inglês ou português, com citações dos trechos originais.',
    ],
    detail: [
      'Combines full-text and vector search with reranking. Document permissions are applied during retrieval.',
      'Combina busca textual e vetorial com reordenação dos resultados. As permissões de cada documento são aplicadas durante a busca.',
    ],
  },
  {
    id: 'support-copilot',
    name: 'Support Copilot',
    url: 'https://github.com/fsoaz/ai-customer-support-copilot',
    type: ['RETRIEVAL PROTOTYPE', 'PROTÓTIPO DE BUSCA'],
    stack: 'Python · Hybrid RAG · RRF',
    desc: [
      'A local prototype that evaluates how well a search pipeline finds relevant documentation for support questions.',
      'Protótipo local que avalia a capacidade de um pipeline de busca de encontrar documentação relevante para perguntas de suporte.',
    ],
    detail: [
      'The evaluation suite combines keyword and semantic search and measures ranking quality against a labeled set of questions based on the Auth0 documentation.',
      'A suíte de avaliação combina busca por palavras-chave e busca semântica e mede a qualidade do ranqueamento com perguntas rotuladas baseadas na documentação do Auth0.',
    ],
  },
  {
    id: 'entrelinhas',
    name: 'Entrelinhas',
    url: 'https://github.com/fsoaz/ia-generativa-projeto-final',
    type: ['AI STUDY ASSISTANT', 'ASSISTENTE DE ESTUDOS COM IA'],
    stack: 'FastAPI · Gemini · OpenRouter',
    desc: [
      'A web app that answers study questions in Portuguese using Gemini through OpenRouter.',
      'Aplicação web que responde a perguntas de estudo em português com o Gemini via OpenRouter.',
    ],
    detail: [
      'Built as a final project for the DevOps and AI track at PUC-PR. The app has a lightweight web frontend, a FastAPI backend, and automated tests that simulate the provider.',
      'Projeto final da trilha de DevOps e IA da PUC-PR. A aplicação tem uma interface web leve, uma API em FastAPI e testes automatizados que simulam o provedor.',
    ],
  },
];
export type Language = 'en' | 'pt';

const en = {
  title: 'Backend Engineer', home: 'Home', skip: 'Skip to content', nav: 'Main navigation',
  work: 'Work', expertise: 'Expertise', about: 'About', contact: 'Contact',
  role: 'Backend engineer / Applied AI', headline: 'Engineering with purpose.', accent: 'Built to work.',
  intro: 'I design reliable backend systems and practical AI applications, from production SaaS to document intelligence.',
  explore: 'Explore my work', aboutMe: 'About me', figure: 'System anatomy', logic: 'Logic', data: 'Data',
  systemDescription: 'Exploded diagram showing three layers of a software system: API, application logic, and data.',
  figureFooter: 'Abstraction → implementation', available: 'Open to remote opportunities', location: 'Curitiba, Brazil',
  portfolio: 'Portfolio', selected: 'Selected engineering work.', notes: 'Engineering notes', repo: 'GitHub repository',
  flows: [['Query', 'Text', 'Vector', 'Rerank'], ['Keyword', 'Semantic', 'RRF', 'Evaluate'], ['Web UI', 'FastAPI', 'OpenRouter', 'Gemini']],
  diagrams: ['Permission-aware text and vector retrieval, followed by reranking.', 'Keyword and semantic rankings feed reciprocal rank fusion and evaluation.', 'The web interface calls FastAPI, which uses Gemini through OpenRouter.'],
  capabilities: 'Capabilities', systems: 'A systems-first mindset.', focus: 'From data integrity to application intelligence, I focus on building software that is maintainable, testable and useful.',
  ai: 'Applied AI', delivery: 'Delivery', security: 'Data security', profile: 'Profile', engineer: 'The engineer behind the systems.',
  bio: 'I’m Francisco Soares, a backend developer based in Curitiba, Brazil. Building my own SaaS taught me to own the whole journey, from requirements and payments to testing and production incidents.',
  current: '2026 — present', now: 'Independent Backend & AI Developer', independent: 'Independent projects',
  past: 'Technical Support & Operations Analyst', education: 'Education', edu: 'Postgraduate studies in Software Engineering & DevOps',
  expected: 'Expected 2027', degree: 'Systems Analysis and Development',
  end: 'Let’s build something useful.', email: 'Show email', top: 'Back to top'
};
export type Copy = typeof en;
const pt: Copy = {
  title: 'Desenvolvedor Backend', home: 'Início', skip: 'Pular para o conteúdo', nav: 'Navegação principal',
  work: 'Projetos', expertise: 'Competências', about: 'Sobre', contact: 'Contato',
  role: 'Desenvolvedor backend / IA aplicada', headline: 'Engenharia com propósito.', accent: 'Feita para funcionar.',
  intro: 'Desenvolvo sistemas backend confiáveis e aplicações práticas de IA, de SaaS em produção à inteligência documental.',
  explore: 'Explore meus projetos', aboutMe: 'Sobre mim', figure: 'Anatomia do sistema', logic: 'Lógica', data: 'Dados',
  systemDescription: 'Diagrama das três camadas de um sistema: API, lógica da aplicação e dados.',
  figureFooter: 'Abstração → implementação', available: 'Disponível para trabalho remoto', location: 'Curitiba, Brasil',
  portfolio: 'Portfólio', selected: 'Projetos de engenharia.', notes: 'Notas de engenharia', repo: 'Repositório no GitHub',
  flows: [['Consulta', 'Texto', 'Vetor', 'Reordenar'], ['Lexical', 'Semântica', 'RRF', 'Avaliar'], ['Interface', 'FastAPI', 'OpenRouter', 'Gemini']],
  diagrams: ['Busca textual e vetorial com controle de permissões, seguida de reordenação.', 'Os rankings lexical e semântico passam por fusão de rankings recíprocos e avaliação.', 'A interface web chama a API FastAPI, que utiliza o Gemini via OpenRouter.'],
  capabilities: 'Competências', systems: 'Uma visão de sistemas.', focus: 'Da integridade dos dados à inteligência das aplicações, meu foco é criar software útil, testável e fácil de manter.',
  ai: 'IA aplicada', delivery: 'Entrega', security: 'Segurança de dados', profile: 'Perfil', engineer: 'O engenheiro por trás dos sistemas.',
  bio: 'Sou Francisco Soares, desenvolvedor backend em Curitiba. Criar meu próprio SaaS me ensinou a cuidar de todo o processo, dos requisitos e pagamentos aos testes e incidentes em produção.',
  current: '2026 — atual', now: 'Desenvolvedor Backend e IA Autônomo', independent: 'Projetos próprios',
  past: 'Analista de Suporte Técnico e Operações', education: 'Formação', edu: 'Pós-graduação em Engenharia de Software e DevOps',
  expected: 'Conclusão prevista em 2027', degree: 'Análise e Desenvolvimento de Sistemas',
  end: 'Vamos construir algo útil.', email: 'Mostrar e-mail', top: 'Voltar ao topo'
};
export const copy = { en, pt };
