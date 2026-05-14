export interface Experiencia {
  empresa: string;
  cargo: string;
  periodo: string;
  descricao: string;
}

export interface Formacao {
  instituicao: string;
  curso: string;
  periodo: string;
  conclusao: string;
}

export interface Curriculo {
  id: string;
  nome: string;
  cargoDesejado: string;
  email: string;
  telefone: string;
  cpf: string;
  resumoProfissional: string;
  experiencias: Experiencia[];
  formacoes: Formacao[];
  habilidades: string[];
  foto?: string;
  criadoEm: string;
}

// Dados mockados
export const curriculosMockados: Curriculo[] = [
  {
    id: '1',
    nome: 'João Silva',
    cargoDesejado: 'Desenvolvedor Full Stack',
    email: 'joao.silva@email.com',
    telefone: '(11) 99999-9999',
    cpf: '123.456.789-00',
    resumoProfissional: 'Desenvolvedor Full Stack com 5 anos de experiência em React, Node.js e bancos de dados relacionais. Apaixonado por criar soluções inovadoras e trabalhar em equipe.',
    experiencias: [
      {
        empresa: 'Tech Solutions Ltda',
        cargo: 'Desenvolvedor Senior',
        periodo: '2022 - Presente',
        descricao: 'Desenvolvimento de aplicações web utilizando React, TypeScript e Node.js. Liderança de equipe de 4 desenvolvedores.'
      },
      {
        empresa: 'Startup Inovadora',
        cargo: 'Desenvolvedor Full Stack',
        periodo: '2020 - 2022',
        descricao: 'Desenvolvimento completo de aplicações web, desde o frontend até o backend, utilizando stack MERN.'
      }
    ],
    formacoes: [
      {
        instituicao: 'Universidade Federal',
        curso: 'Ciência da Computação',
        periodo: '2016 - 2020',
        conclusao: '2020'
      }
    ],
    habilidades: ['React', 'Node.js', 'TypeScript', 'MongoDB', 'PostgreSQL', 'Git'],
    foto: '/avatars/avatar-1.jpg',
    criadoEm: '2024-01-15'
  },
  {
    id: '2',
    nome: 'Maria Santos',
    cargoDesejado: 'UX/UI Designer',
    email: 'maria.santos@email.com',
    telefone: '(21) 88888-8888',
    cpf: '987.654.321-00',
    resumoProfissional: 'Designer UX/UI com foco em experiência do usuário e design centrado no humano. Especialista em pesquisa de usuário e prototipagem.',
    experiencias: [
      {
        empresa: 'Design Studio',
        cargo: 'UX Designer Senior',
        periodo: '2021 - Presente',
        descricao: 'Criação de experiências digitais para grandes clientes. Pesquisa de usuário, wireframes, protótipos e testes de usabilidade.'
      }
    ],
    formacoes: [
      {
        instituicao: 'Universidade de Design',
        curso: 'Design Gráfico',
        periodo: '2017 - 2021',
        conclusao: '2021'
      }
    ],
    habilidades: ['Figma', 'Adobe XD', 'Sketch', 'InVision', 'Pesquisa UX', 'Prototipagem'],
    foto: '/avatars/avatar-2.jpg',
    criadoEm: '2024-02-20'
  },
  {
    id: '3',
    nome: 'Carlos Oliveira',
    cargoDesejado: 'Analista de Dados',
    email: 'carlos.oliveira@email.com',
    telefone: '(31) 77777-7777',
    cpf: '456.789.123-00',
    resumoProfissional: 'Analista de dados com experiência em business intelligence e machine learning. Capacidade de transformar dados em insights acionáveis.',
    experiencias: [
      {
        empresa: 'Data Corp',
        cargo: 'Analista de BI',
        periodo: '2023 - Presente',
        descricao: 'Análise de dados empresariais, criação de dashboards e relatórios executivos utilizando Power BI e SQL.'
      }
    ],
    formacoes: [
      {
        instituicao: 'Universidade Tecnológica',
        curso: 'Estatística',
        periodo: '2018 - 2022',
        conclusao: '2022'
      }
    ],
    habilidades: ['Python', 'SQL', 'Power BI', 'Tableau', 'Machine Learning', 'Excel'],
    foto: '/avatars/avatar-3.jpg',
    criadoEm: '2024-03-10'
  }
];

// Funções utilitárias
export const salvarCurriculo = (curriculo: Omit<Curriculo, 'id' | 'criadoEm'>) => {
  const novoCurriculo: Curriculo = {
    ...curriculo,
    id: Date.now().toString(),
    criadoEm: new Date().toISOString().split('T')[0]
  };

  const curriculos = JSON.parse(localStorage.getItem('curriculos') || '[]');
  curriculos.push(novoCurriculo);
  localStorage.setItem('curriculos', JSON.stringify(curriculos));

  return novoCurriculo;
};

export const obterCurriculos = (): Curriculo[] => {
  if (typeof window === 'undefined') return curriculosMockados;

  const curriculosSalvos = localStorage.getItem('curriculos');
  if (!curriculosSalvos) return curriculosMockados;

  return [...curriculosMockados, ...JSON.parse(curriculosSalvos)];
};

export const obterCurriculoPorId = (id: string): Curriculo | undefined => {
  const curriculos = obterCurriculos();
  return curriculos.find(curriculo => curriculo.id === id);
};

export const atualizarCurriculo = (id: string, dadosAtualizados: Partial<Curriculo>) => {
  const curriculos = obterCurriculos();
  const index = curriculos.findIndex(curriculo => curriculo.id === id);

  if (index !== -1) {
    curriculos[index] = { ...curriculos[index], ...dadosAtualizados };
    localStorage.setItem('curriculos', JSON.stringify(curriculos.filter(c => !curriculosMockados.some(mock => mock.id === c.id))));
  }
};

export const excluirCurriculo = (id: string) => {
  const curriculos = obterCurriculos();
  const filtrados = curriculos.filter(curriculo => curriculo.id !== id);
  localStorage.setItem('curriculos', JSON.stringify(filtrados.filter(c => !curriculosMockados.some(mock => mock.id === c.id))));
};