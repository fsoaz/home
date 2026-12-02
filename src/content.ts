export const projects = [
  {
    id: 'enterprise-rag', featured: true,
    flow: [['ACL','Hybrid','Rerank','Citations'],['ACL','Híbrida','Reordenar','Citações']],
    name: 'Enterprise RAG',
    url: 'https://github.com/fsoaz/enterprise-rag',
    type: ['DOCUMENT INTELLIGENCE', 'INTELIGÊNCIA DOCUMENTAL'],
    stack: 'FastAPI · PostgreSQL · pgvector',
    desc: [
      'Answers questions about an organization’s documents in English or Portuguese, with citations to the original passages.',
      'Responde a perguntas sobre documentos de uma organização em inglês ou português, com citações dos trechos originais.',
    ],
    detail: [
      'Combines full-text and vector search with reranking. Document permissions are applied during retrieval. Final quality, latency and cost measurements are pending.',
      'Combina busca textual e vetorial com reordenação dos resultados. As permissões de cada documento são aplicadas durante a busca. As medições finais de qualidade, latência e custo estão pendentes.',
    ],
  },
  {
    id: 'agent-firewall', featured: true, name: 'Agent Firewall',
    type: ['AI SECURITY INFRASTRUCTURE', 'SEGURANÇA DE AGENTES'],
    stack: 'TypeScript · Node.js · MCP',
    url: 'https://github.com/fsoaz/agentfirewall', demo: 'https://agentfirewall-rose.vercel.app/',
    desc: ['Authorizes tool calls made by AI agents.', 'Autoriza chamadas de ferramentas feitas por agentes de IA.'],
    detail: ['The MCP gateway checks permissions for each run before dispatch. It blocks unauthorized calls and records decisions for audit.', 'O gateway MCP verifica as permissões de cada execução antes do despacho. Ele bloqueia chamadas não autorizadas e registra as decisões para auditoria.'],
    flow: [['Agent','Gateway','Policy','Tool'],['Agente','Gateway','Política','Ferramenta']],
  },
  {
    id: 'pix-collector', featured: true, name: 'PIX Collector',
    type: ['FINANCIAL BACKEND', 'BACKEND FINANCEIRO'], stack: 'FastAPI · PostgreSQL · Redis · Asaas',
    desc: ['Automates recurring PIX charges and payment reconciliation.', 'Automatiza cobranças PIX recorrentes e a conciliação de pagamentos.'],
    detail: ['Asaas sends a payment webhook for a charge. Idempotent processing keeps repeated deliveries from recording the same payment twice. PostgreSQL row-level security isolates each tenant’s records. The MVP awaits full staging validation.', 'O Asaas envia um webhook de pagamento da cobrança. O processamento idempotente impede que entregas repetidas registrem o pagamento duas vezes. Políticas de segurança por linha no PostgreSQL isolam os dados de cada cliente. O MVP aguarda validação completa em staging.'],
    flow: [['Charge','PIX','Webhook','Reconcile'],['Cobrança','PIX','Webhook','Conciliar']],
  },
  {
    id: 'proofpilot', featured: false, name: 'ProofPilot', url: 'https://github.com/fsoaz/proofpilot',
    type: ['SOFTWARE VERIFICATION','VERIFICAÇÃO DE SOFTWARE'], stack: 'TypeScript · Playwright · Podman',
    desc: ['Verifies AI-generated changes in a browser.', 'Verifica no navegador alterações de código geradas por IA.'],
    detail: ['The prototype modifies its bundled task app and runs Playwright tests in Chromium. Failures guide the next repair. Screenshots, diffs and traces document the run.', 'O protótipo modifica a aplicação de tarefas incluída no projeto e executa testes Playwright no Chromium. As falhas orientam a próxima correção. Capturas de tela, diffs e traces documentam a execução.'],
    flow: [['Edit','Test','Repair','Retest'],['Editar','Testar','Corrigir','Retestar']],
  },
  {
    id: 'llm-evaluation-platform', featured: false, name: 'LLM Evaluation Platform',
    type: ['AI EVALUATION','AVALIAÇÃO DE IA'], stack: 'Python · PostgreSQL · Pytest · GitHub Actions',
    desc: ['Compares evaluation runs to detect regressions before release.', 'Compara avaliações para detectar regressões antes de uma versão ser lançada.'],
    detail: ['Evaluators run against versioned datasets. Regression checks compare results across experiments and inform release decisions for Enterprise RAG. Generation evaluation with an LLM judge still awaits validation.', 'Os avaliadores usam datasets versionados. As verificações de regressão comparam experimentos e orientam a liberação de versões do Enterprise RAG. A avaliação de geração com um LLM como juiz ainda aguarda validação.'],
    flow: [['Dataset','Score','Compare','Release'],['Dataset','Avaliar','Comparar','Liberar']],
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
  figureFooter: 'Abstraction → implementation', available: 'Open to remote opportunities', location: 'Brazil',
  portfolio: 'Portfolio', selected: 'Selected engineering work.', notes: 'Engineering notes', repo: 'GitHub repository',
  capabilities: 'Capabilities', systems: 'A systems-first mindset.', focus: 'From data integrity to application intelligence, I focus on building software that is maintainable, testable and useful.',
  ai: 'Applied AI', delivery: 'Delivery', security: 'Data security', profile: 'Profile', engineer: 'The engineer behind the systems.',
  bio: 'I’m Francisco Soares, a backend developer based in Brazil. Building my own SaaS taught me to own the whole journey, from requirements and payments to testing and production incidents.',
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
  figureFooter: 'Abstração → implementação', available: 'Disponível para trabalho remoto', location: 'Brasil',
  portfolio: 'Portfólio', selected: 'Projetos de engenharia.', notes: 'Notas de engenharia', repo: 'Repositório no GitHub',
  capabilities: 'Competências', systems: 'Uma visão de sistemas.', focus: 'Da integridade dos dados à inteligência das aplicações, meu foco é criar software útil, testável e fácil de manter.',
  ai: 'IA aplicada', delivery: 'Entrega', security: 'Segurança de dados', profile: 'Perfil', engineer: 'O engenheiro por trás dos sistemas.',
  bio: 'Sou Francisco Soares, desenvolvedor backend no Brasil. Criar meu próprio SaaS me ensinou a cuidar de todo o processo, dos requisitos e pagamentos aos testes e incidentes em produção.',
  current: '2026 — atual', now: 'Desenvolvedor Backend e IA Autônomo', independent: 'Projetos próprios',
  past: 'Analista de Suporte Técnico e Operações', education: 'Formação', edu: 'Pós-graduação em Engenharia de Software e DevOps',
  expected: 'Conclusão prevista em 2027', degree: 'Análise e Desenvolvimento de Sistemas',
  end: 'Vamos construir algo útil.', email: 'Mostrar e-mail', top: 'Voltar ao topo'
};
export const copy = { en, pt };
