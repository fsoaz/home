export type Language = 'en' | 'pt';
export const copy = {
en:{work:'Selected work',about:'Trajectory',contact:'Let’s connect',label:'BACKEND ENGINEER · APPLIED AI',headline:'Engineering<br>beyond the<br><em>ordinary.</em>',intro:'I build reliable backend systems and practical AI applications — from production SaaS to document intelligence.',view:'Explore my work',available:'AVAILABLE FOR REMOTE OPPORTUNITIES',scroll:'SCROLL TO EXPLORE',projects:'Built for the real world.',detail:'Engineering notes',projectLink:'View on GitHub',bio:'Curiosity, translated<br>into <em>systems.</em>',bioText:'I’m a backend developer based in Curitiba, Brazil. I work with Python, FastAPI, and PostgreSQL to turn complex requirements into dependable software. Building my own SaaS taught me to own the whole journey: data integrity, payments, testing, and production incidents.',now:'Independent Backend & AI Developer',past:'Technical Support & Operations Analyst',education:'Education',edu:'Postgraduate studies in Software Engineering & DevOps · PUC-PR · Expected 2027. Systems Analysis and Development · UNOPAR · 2023–2025.',end:'Have something<br><em>worth building?</em>',endText:'Let’s talk about reliable systems, useful AI, and your next engineering challenge.',footer:'Built with curiosity. Grounded in engineering.'},
pt:{work:'Projetos',about:'Trajetória',contact:'Vamos conversar',label:'DESENVOLVEDOR BACKEND · IA APLICADA',headline:'Engenharia<br>além do<br><em>comum.</em>',intro:'Sou Francisco Soares. Construo sistemas backend confiáveis e aplicações práticas de IA — de SaaS transacionais à inteligência documental.',view:'Explore meus projetos',available:'DISPONÍVEL PARA TRABALHO REMOTO',scroll:'ROLE PARA EXPLORAR',projects:'Feito para o mundo real.',detail:'Notas de engenharia',projectLink:'Ver no GitHub',bio:'Curiosidade traduzida<br>em <em>sistemas.</em>',bioText:'Sou desenvolvedor backend em Curitiba. Trabalho com Python, FastAPI e PostgreSQL para transformar requisitos complexos em software confiável. Criar meu próprio SaaS me ensinou a cuidar de toda a jornada: integridade de dados, pagamentos, testes e incidentes em produção.',now:'Desenvolvedor Backend & IA Autônomo',past:'Analista de Suporte Técnico e Operações',education:'Formação',edu:'Pós-graduação em Engenharia de Software e DevOps · PUC-PR · Conclusão prevista em 2027. Análise e Desenvolvimento de Sistemas · UNOPAR · 2023–2025.',end:'Algo que vale<br><em>a pena construir?</em>',endText:'Vamos conversar sobre sistemas confiáveis, IA útil e seu próximo desafio de engenharia.',footer:'Feito com curiosidade. Fundamentado em engenharia.'}};
export const projects = [
  {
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
export const skills = ['Python','FastAPI','PostgreSQL','TypeScript','Docker','Pytest','RAG & LLMs','Redis','CI/CD','Data security'];
