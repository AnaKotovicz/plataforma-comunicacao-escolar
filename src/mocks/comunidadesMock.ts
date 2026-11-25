export type CategoriaComunidade = "Turma" | "Temática" | "Panela";

export type StatusMembroComunidade = "NAO_MEMBRO" | "PENDENTE" | "MEMBRO";

export interface SolicitacaoPendente {
  id: string;
  nome: string;
  iniciais: string;
  turma: string;
  data: string;
}

export interface ComunidadeAnexo {
  name: string;
  size: string;
  type: string;
  url?: string;
}

export interface ComunidadePost {
  id: string;
  autor: string;
  cargo: "Professor" | "Aluno" | "Coordenação";
  iniciais: string;
  tempo: string;
  conteudo: string;
  curtidas: number;
  respostas: number;
  fixado?: boolean;
  documento?: ComunidadeAnexo;
}

export interface ComunidadeItem {
  id: string;
  titulo: string;
  membros: number;
  membrosCount?: number;
  categoria: CategoriaComunidade;
  bannerClass: string;
  novosPosts?: number;
  descricao?: string;
  responsavel?: string;
  criadorNome?: string;
  isCriador?: boolean;
  statusMembro?: StatusMembroComunidade;
  isAdmin?: boolean;
  solicitacoesPendentes?: SolicitacaoPendente[];
  posts?: ComunidadePost[];
}

export interface DependenteComunidades {
  id: string;
  nome: string;
  tituloSecao: string;
  subtitulo: string;
  iniciais: string;
  avatarClass: string;
  comunidades: ComunidadeItem[];
}

export const COMUNIDADES_CATALOGO: Record<string, ComunidadeItem> = {
  "matematica-2b": {
    id: "matematica-2b",
    titulo: "Matemática — 2º B",
    membros: 32,
    categoria: "Turma",
    bannerClass: "bg-gradient-to-br from-blue-100 via-sky-100 to-indigo-200",
    descricao:
      "Espaço oficial da turma do 2º Ano B para listas de exercícios, plantão de dúvidas de Geometria Analítica, Trigonometria e avisos de avaliações.",
    responsavel: "Profª. Helena Costa",
    posts: [
      {
        id: "m1",
        autor: "Profª. Helena Costa",
        cargo: "Professor",
        iniciais: "HC",
        tempo: "há 2 horas",
        conteudo:
          "Turma, disponibilizei a lista revisional sobre Matrizes e Determinantes. Teremos resolução comentada na aula de quinta-feira!",
        curtidas: 18,
        respostas: 4,
        fixado: true,
        documento: {
          name: "Lista_Matrizes_Determinantes_2B.pdf",
          size: "1.4 MB",
          type: "pdf",
          url: "#",
        },
      },
      {
        id: "m2",
        autor: "Lucas Ferreira",
        cargo: "Aluno",
        iniciais: "LF",
        tempo: "há 5 horas",
        conteudo:
          "Alguém conseguiu desenvolver a questão 7 pelo Teorema de Laplace? Compartilhei meu rascunho no grupo de estudos.",
        curtidas: 9,
        respostas: 6,
      },
      {
        id: "m3",
        autor: "Beatriz Santos",
        cargo: "Aluno",
        iniciais: "BS",
        tempo: "ontem",
        conteudo:
          "Resumo em PDF da aula sobre Sistemas Lineares disponível no drive da turma!",
        curtidas: 24,
        respostas: 3,
      },
    ],
  },
  "fisica-2b": {
    id: "fisica-2b",
    titulo: "Física — 2º B",
    membros: 32,
    categoria: "Turma",
    bannerClass: "bg-gradient-to-br from-indigo-100 via-blue-100 to-violet-200",
    descricao:
      "Mural acadêmico de Física do 2º Ano B: Termodinâmica, Óptica Geométrica, roteiros de laboratório e discussões de experimentos.",
    responsavel: "Carlos Mendes",
    posts: [
      {
        id: "f2b-1",
        autor: "Carlos Mendes",
        cargo: "Professor",
        iniciais: "CM",
        tempo: "há 40 min",
        conteudo:
          "Lembrete importante: amanhã faremos a prática de Calorimetria no Laboratório 2. Tragam o roteiro impresso ou no tablet.",
        curtidas: 21,
        respostas: 5,
        fixado: true,
        documento: {
          name: "Roteiro_Lab_Calorimetria_2B.pdf",
          size: "860 KB",
          type: "pdf",
          url: "#",
        },
      },
      {
        id: "f2b-2",
        autor: "Pedro Marques",
        cargo: "Aluno",
        iniciais: "PM",
        tempo: "ontem",
        conteudo:
          "Professor, no cálculo do rendimento do Ciclo de Carnot da questão 4, devemos converter a temperatura para Kelvin antes da razão, certo?",
        curtidas: 11,
        respostas: 2,
      },
    ],
  },
  "quimica-2b": {
    id: "quimica-2b",
    titulo: "Química — 2º B",
    membros: 32,
    categoria: "Turma",
    bannerClass: "bg-gradient-to-br from-teal-100 via-emerald-100 to-cyan-200",
    descricao:
      "Espaço da turma 2º Ano B para Físico-Química, Soluções, Termoquímica, Cinética Química e práticas de laboratório.",
    responsavel: "Prof. Eduardo Braga",
    posts: [
      {
        id: "q2b-1",
        autor: "Prof. Eduardo Braga",
        cargo: "Professor",
        iniciais: "EB",
        tempo: "há 2 horas",
        conteudo:
          "Turma, publiquei a lista de exercícios sobre Entalpia de Formação e Lei de Hess para revisarmos antes da avaliação.",
        curtidas: 16,
        respostas: 3,
        fixado: true,
      },
    ],
  },
  "biologia-2b": {
    id: "biologia-2b",
    titulo: "Biologia — 2º B",
    membros: 32,
    categoria: "Turma",
    bannerClass: "bg-gradient-to-br from-emerald-100 via-green-100 to-lime-200",
    descricao:
      "Mural de Biologia do 2º Ano B: Seres Vivos, Botânica, Zoologia e Fisiologia Comparada.",
    responsavel: "Profª. Renata Vasconcelos",
    posts: [
      {
        id: "b2b-1",
        autor: "Profª. Renata Vasconcelos",
        cargo: "Professor",
        iniciais: "RV",
        tempo: "há 3 horas",
        conteudo:
          "Os slides comparativos sobre Sistemas Circulatórios dos Vertebrados já estão disponíveis para estudo.",
        curtidas: 19,
        respostas: 4,
        fixado: true,
      },
    ],
  },
  "historia-2b": {
    id: "historia-2b",
    titulo: "História — 2º B",
    membros: 32,
    categoria: "Turma",
    bannerClass: "bg-gradient-to-br from-amber-100 via-orange-100 to-yellow-200",
    descricao:
      "Mural de História do 2º Ano B: Brasil Império, Revoluções Industriais, Século XIX e análise de fontes históricas.",
    responsavel: "Prof. Gustavo Lemos",
    posts: [
      {
        id: "h2b-1",
        autor: "Prof. Gustavo Lemos",
        cargo: "Professor",
        iniciais: "GL",
        tempo: "há 5 horas",
        conteudo:
          "Compartilhei os textos de apoio para o debate de sexta-feira sobre o Segundo Reinado e a crise do sistema escravista.",
        curtidas: 14,
        respostas: 2,
        fixado: true,
      },
    ],
  },
  "geografia-2b": {
    id: "geografia-2b",
    titulo: "Geografia — 2º B",
    membros: 32,
    categoria: "Turma",
    bannerClass: "bg-gradient-to-br from-sky-100 via-cyan-100 to-teal-200",
    descricao:
      "Mural de Geografia do 2º Ano B: Geopolítica Mundial, Industrialização, Urbanização e Demografia.",
    responsavel: "Profª. Patrícia Nunes",
    posts: [
      {
        id: "g2b-1",
        autor: "Profª. Patrícia Nunes",
        cargo: "Professor",
        iniciais: "PN",
        tempo: "ontem",
        conteudo:
          "Mapas temáticos sobre matriz energética brasileira e transição sustentável adicionados para o seminário.",
        curtidas: 15,
        respostas: 3,
        fixado: true,
      },
    ],
  },
  "portugues-2b": {
    id: "portugues-2b",
    titulo: "Português — 2º B",
    membros: 32,
    categoria: "Turma",
    bannerClass: "bg-gradient-to-br from-rose-100 via-pink-100 to-fuchsia-200",
    descricao:
      "Mural de Língua Portuguesa e Literatura do 2º Ano B: Sintaxe do Período Composto, Romantismo, Realismo e Redação.",
    responsavel: "Prof. Marcos Vinícius",
    posts: [
      {
        id: "p2b-1",
        autor: "Prof. Marcos Vinícius",
        cargo: "Professor",
        iniciais: "MV",
        tempo: "há 4 horas",
        conteudo:
          "Leitura recomendada da semana: contos selecionados de Machado de Assis para nossa roda de análise literária.",
        curtidas: 22,
        respostas: 5,
        fixado: true,
      },
    ],
  },
  "filosofia-2b": {
    id: "filosofia-2b",
    titulo: "Filosofia — 2º B",
    membros: 32,
    categoria: "Turma",
    bannerClass: "bg-gradient-to-br from-violet-100 via-purple-100 to-indigo-200",
    descricao:
      "Mural de Filosofia do 2º Ano B: Epistemologia Moderna, Racionalismo, Empirismo e Ética Kantiana.",
    responsavel: "Prof. Henrique Paiva",
    posts: [
      {
        id: "fil2b-1",
        autor: "Prof. Henrique Paiva",
        cargo: "Professor",
        iniciais: "HP",
        tempo: "ontem",
        conteudo:
          "Roteiro de leitura sobre o Discurso do Método (Descartes) e a dúvida metódica disponível para a aula de quarta-feira.",
        curtidas: 13,
        respostas: 2,
        fixado: true,
      },
    ],
  },
  "sociologia-2b": {
    id: "sociologia-2b",
    titulo: "Sociologia — 2º B",
    membros: 32,
    categoria: "Turma",
    bannerClass: "bg-gradient-to-br from-orange-100 via-amber-100 to-rose-200",
    descricao:
      "Mural de Sociologia do 2º Ano B: Cultura, Trabalho, Cidadania, Movimentos Sociais e Clássicos da Sociologia.",
    responsavel: "Profª. Cláudia Ribeiro",
    posts: [
      {
        id: "soc2b-1",
        autor: "Profª. Cláudia Ribeiro",
        cargo: "Professor",
        iniciais: "CR",
        tempo: "há 1 dia",
        conteudo:
          "Questões orientadoras sobre mundo do trabalho e transformação digital publicadas para preparação do repertório do ENEM.",
        curtidas: 17,
        respostas: 4,
        fixado: true,
      },
    ],
  },
  "fisica-1a": {
    id: "fisica-1a",
    titulo: "Física — 1º A",
    membros: 29,
    categoria: "Turma",
    bannerClass: "bg-gradient-to-br from-slate-200 via-slate-300 to-slate-400",
    descricao:
      "Comunidade da turma 1º Ano A — Cinemática Escalar, Vetores e Leis de Newton.",
    responsavel: "Carlos Mendes",
    posts: [
      {
        id: "f1a-1",
        autor: "Carlos Mendes",
        cargo: "Professor",
        iniciais: "CM",
        tempo: "há 1 hora",
        conteudo:
          "Parabéns pelo desempenho no experimento de Movimento Uniformemente Variado! Os gráficos de posição x tempo ficaram excelentes.",
        curtidas: 19,
        respostas: 3,
        fixado: true,
      },
    ],
  },
  "fisica-1b": {
    id: "fisica-1b",
    titulo: "Física — 1º B",
    membros: 31,
    categoria: "Turma",
    bannerClass: "bg-gradient-to-br from-slate-100 via-blue-100 to-slate-300",
    descricao:
      "Comunidade da turma 1º Ano B — Mecânica Clássica, Dinâmica e Conservação de Energia.",
    responsavel: "Carlos Mendes",
    posts: [
      {
        id: "f1b-1",
        autor: "Carlos Mendes",
        cargo: "Professor",
        iniciais: "CM",
        tempo: "há 3 horas",
        conteudo:
          "Pessoal do 1º B, o gabarito comentado da lista de Leis de Newton já está fixado nos arquivos da disciplina.",
        curtidas: 15,
        respostas: 2,
        fixado: true,
      },
    ],
  },
  "fisica-2a": {
    id: "fisica-2a",
    titulo: "Física — 2º A",
    membros: 30,
    categoria: "Turma",
    bannerClass: "bg-gradient-to-br from-blue-200 via-indigo-200 to-blue-300",
    descricao:
      "Comunidade da turma 2º Ano A — Termologia, Dilatação Térmica e Ondulatória.",
    responsavel: "Carlos Mendes",
    posts: [
      {
        id: "f2a-1",
        autor: "Carlos Mendes",
        cargo: "Professor",
        iniciais: "CM",
        tempo: "ontem",
        conteudo:
          "Slides sobre Propagação de Calor e Gases Perfeitos atualizados para revisão do simulado.",
        curtidas: 22,
        respostas: 4,
        fixado: true,
      },
    ],
  },
  "fisica-3a": {
    id: "fisica-3a",
    titulo: "Física — 3º A",
    membros: 28,
    categoria: "Turma",
    bannerClass: "bg-gradient-to-br from-emerald-100 via-teal-100 to-cyan-200",
    descricao:
      "Comunidade da turma 3º Ano A — Eletrostática, Eletrodinâmica, Magnetismo e Física Moderna para o ENEM.",
    responsavel: "Carlos Mendes",
    posts: [
      {
        id: "f3a-1",
        autor: "Carlos Mendes",
        cargo: "Professor",
        iniciais: "CM",
        tempo: "há 4 horas",
        conteudo:
          "Atenção 3º A: selecionei as 15 questões mais recorrentes de Circuitos Elétricos no ENEM para resolvermos na sexta-feira.",
        curtidas: 26,
        respostas: 7,
        fixado: true,
      },
    ],
  },
  "fisica-3b": {
    id: "fisica-3b",
    titulo: "Física — 3º B",
    membros: 27,
    categoria: "Turma",
    bannerClass: "bg-gradient-to-br from-emerald-100 via-green-100 to-teal-200",
    descricao:
      "Comunidade da turma 3º Ano B — Revisão intensiva de Eletromagnetismo e Física Contemporânea.",
    responsavel: "Carlos Mendes",
    posts: [
      {
        id: "f3b-1",
        autor: "Carlos Mendes",
        cargo: "Professor",
        iniciais: "CM",
        tempo: "ontem",
        conteudo:
          "Roteiro do laboratório de Associação de Resistores e Lei de Ohm liberado para os grupos.",
        curtidas: 20,
        respostas: 3,
        fixado: true,
      },
    ],
  },
  "matematica-7a": {
    id: "matematica-7a",
    titulo: "Matemática — 7º A",
    membros: 28,
    categoria: "Turma",
    bannerClass: "bg-gradient-to-br from-blue-100 via-sky-100 to-cyan-200",
    descricao:
      "Espaço da turma do 7º Ano A do Ensino Fundamental para Números Inteiros, Equações do 1º Grau, Razão, Proporção e Geometria.",
    responsavel: "Prof. Leonardo Farias",
    posts: [
      {
        id: "m7a-1",
        autor: "Prof. Leonardo Farias",
        cargo: "Professor",
        iniciais: "LF",
        tempo: "há 2 horas",
        conteudo:
          "Turma do 7º A, publiquei a trilha de desafios sobre operações com números negativos e ângulos internos de polígonos!",
        curtidas: 15,
        respostas: 3,
        fixado: true,
      },
    ],
  },
  "ciencias-7a": {
    id: "ciencias-7a",
    titulo: "Ciências — 7º A",
    membros: 28,
    categoria: "Turma",
    bannerClass: "bg-gradient-to-br from-pink-100 via-rose-100 to-pink-200",
    descricao:
      "Espaço da turma do 7º Ano A do Ensino Fundamental para projetos de Ciências da Natureza, Ecossistemas e Feira Científica.",
    responsavel: "Profª. Camila Prado",
    posts: [
      {
        id: "c7a-1",
        autor: "Profª. Camila Prado",
        cargo: "Professor",
        iniciais: "CP",
        tempo: "há 1 hora",
        conteudo:
          "Queridos alunos e responsáveis, na próxima terça-feira faremos a observação de células vegetais no microscópio óptico!",
        curtidas: 17,
        respostas: 4,
        fixado: true,
      },
      {
        id: "c7a-2",
        autor: "Joaquim Marques",
        cargo: "Aluno",
        iniciais: "JM",
        tempo: "ontem",
        conteudo:
          "Nosso grupo já terminou a maquete sobre o Bioma Cerrado para a apresentação de sexta!",
        curtidas: 14,
        respostas: 3,
      },
    ],
  },
  "historia-7a": {
    id: "historia-7a",
    titulo: "História — 7º A",
    membros: 28,
    categoria: "Turma",
    bannerClass: "bg-gradient-to-br from-amber-100 via-yellow-100 to-orange-200",
    descricao:
      "Espaço da turma do 7º Ano A do Ensino Fundamental para Renascimento Cultural, Grandes Navegações e Formação do Mundo Moderno.",
    responsavel: "Prof. Gustavo Lemos",
    posts: [
      {
        id: "h7a-1",
        autor: "Prof. Gustavo Lemos",
        cargo: "Professor",
        iniciais: "GL",
        tempo: "há 4 horas",
        conteudo:
          "Pessoal, confiram o mapa interativo das rotas marítimas do século XV que projetamos em sala hoje.",
        curtidas: 12,
        respostas: 2,
        fixado: true,
      },
    ],
  },
  "geografia-7a": {
    id: "geografia-7a",
    titulo: "Geografia — 7º A",
    membros: 28,
    categoria: "Turma",
    bannerClass: "bg-gradient-to-br from-emerald-100 via-teal-100 to-green-200",
    descricao:
      "Espaço da turma do 7º Ano A do Ensino Fundamental para Regionalização do Território Brasileiro, Domínios Morfoclimáticos e População.",
    responsavel: "Profª. Patrícia Nunes",
    posts: [
      {
        id: "g7a-1",
        autor: "Profª. Patrícia Nunes",
        cargo: "Professor",
        iniciais: "PN",
        tempo: "ontem",
        conteudo:
          "Roteiro do trabalho em dupla sobre as 5 macrorregiões do IBGE disponível para download!",
        curtidas: 14,
        respostas: 3,
        fixado: true,
      },
    ],
  },
  "portugues-7a": {
    id: "portugues-7a",
    titulo: "Português — 7º A",
    membros: 28,
    categoria: "Turma",
    bannerClass: "bg-gradient-to-br from-indigo-100 via-violet-100 to-purple-200",
    descricao:
      "Espaço da turma do 7º Ano A do Ensino Fundamental para Leitura, Produção Textual, Gêneros Narrativos e Gramática.",
    responsavel: "Profª. Juliana Martins",
    posts: [
      {
        id: "p7a-1",
        autor: "Profª. Juliana Martins",
        cargo: "Professor",
        iniciais: "JM",
        tempo: "há 6 horas",
        conteudo:
          "Lembrete: tragam o livro paradidático de crônicas na aula de quinta-feira para nossa oficina de escrita criativa.",
        curtidas: 18,
        respostas: 4,
        fixado: true,
      },
    ],
  },
  "filosofia-7a": {
    id: "filosofia-7a",
    titulo: "Filosofia — 7º A",
    membros: 28,
    categoria: "Turma",
    bannerClass: "bg-gradient-to-br from-fuchsia-100 via-purple-100 to-pink-200",
    descricao:
      "Espaço da turma do 7º Ano A do Ensino Fundamental para Introdução ao Pensar Filosófico, Diálogo, Ética e Convivência.",
    responsavel: "Prof. Henrique Paiva",
    posts: [
      {
        id: "fil7a-1",
        autor: "Prof. Henrique Paiva",
        cargo: "Professor",
        iniciais: "HP",
        tempo: "há 1 dia",
        conteudo:
          "Pergunta da roda de conversa desta semana: 'Por que fazemos perguntas sobre o mundo?' — registrem suas reflexões no caderno!",
        curtidas: 11,
        respostas: 2,
        fixado: true,
      },
    ],
  },
  "enem-vestibular": {
    id: "enem-vestibular",
    titulo: "ENEM / VESTIBULAR",
    membros: 210,
    categoria: "Temática",
    bannerClass: "bg-gradient-to-br from-emerald-100 via-teal-100 to-emerald-200",
    descricao:
      "Comunidade aberta a todos os estudantes do CEPI com foco em simulados, repertórios de Redação Nota 1000 e resolução de provas anteriores.",
    responsavel: "Coordenação Pedagógica & Equipe Docente",
    posts: [
      {
        id: "ev-1",
        autor: "Coordenação Pedagógica",
        cargo: "Coordenação",
        iniciais: "CP",
        tempo: "há 30 min",
        conteudo:
          "Inscrições abertas para o 3º Simulado Geral estilo ENEM (1º e 2º dias). Confira os horários e salas no edital fixado.",
        curtidas: 64,
        respostas: 15,
        fixado: true,
      },
      {
        id: "ev-2",
        autor: "Prof. Marcos Vinícius",
        cargo: "Professor",
        iniciais: "MV",
        tempo: "há 6 horas",
        conteudo:
          "Novo guia de repertórios socioculturais sobre Tecnologia, Educação e Meio Ambiente publicado para o treino de redação desta semana!",
        curtidas: 48,
        respostas: 11,
      },
    ],
  },
  "programacao-robotica": {
    id: "programacao-robotica",
    titulo: "Programação e Robótica",
    membros: 48,
    categoria: "Temática",
    bannerClass: "bg-gradient-to-br from-cyan-100 via-sky-100 to-blue-200",
    descricao:
      "Clube de tecnologia, Arduino, lógica de programação em Python/TypeScript e preparação para a Olimpíada Brasileira de Robótica (OBR).",
    responsavel: "Prof. Daniel Azevedo",
    posts: [
      {
        id: "pr-1",
        autor: "Prof. Daniel Azevedo",
        cargo: "Professor",
        iniciais: "DA",
        tempo: "há 3 horas",
        conteudo:
          "Chegaram os novos sensores ultrassônicos e módulos ESP32 no Laboratório Maker! Sexta às 14h faremos oficina prática.",
        curtidas: 31,
        respostas: 9,
        fixado: true,
      },
    ],
  },
  "xadrez-cepi": {
    id: "xadrez-cepi",
    titulo: "Xadrez CEPI",
    membros: 23,
    categoria: "Temática",
    bannerClass: "bg-gradient-to-br from-amber-100 via-yellow-100 to-amber-200",
    descricao:
      "Clube de Xadrez Escolar do CEPI: estudo de aberturas, táticas de meio-jogo, finais e torneios interclasses.",
    responsavel: "Prof. Roberto Nascimento",
    posts: [
      {
        id: "xc-1",
        autor: "Prof. Roberto Nascimento",
        cargo: "Professor",
        iniciais: "RN",
        tempo: "ontem",
        conteudo:
          "Tabela da 4ª rodada do Torneio Interno de Xadrez Rápido (10+5) disponível! As partidas acontecem no intervalo cultural.",
        curtidas: 16,
        respostas: 5,
        fixado: true,
      },
    ],
  },
  "projetos-interdisciplinares": {
    id: "projetos-interdisciplinares",
    titulo: "Projetos interdisciplinares",
    membros: 58,
    membrosCount: 58,
    categoria: "Panela",
    bannerClass: "bg-gradient-to-br from-amber-100 via-orange-100 to-amber-200",
    descricao:
      "Integração entre Ciências da Natureza, Matemática, Humanidades e Linguagens para projetos aplicados à comunidade escolar.",
    responsavel: "Comitê de Projetos CEPI",
    criadorNome: "Comitê de Projetos CEPI",
    isCriador: false,
    statusMembro: "MEMBRO",
    isAdmin: false,
    posts: [
      {
        id: "pi-1",
        autor: "Coordenação de Projetos",
        cargo: "Coordenação",
        iniciais: "CJ",
        tempo: "há 5 horas",
        conteudo:
          "Cronograma da Mostra de Iniciação Científica e Sustentabilidade atualizado. As bancas avaliadoras ocorrerão nos dias 24 e 25.",
        curtidas: 29,
        respostas: 8,
        fixado: true,
      },
    ],
  },
  "exemplo-3": {
    id: "exemplo-3",
    titulo: "Exemplo 3",
    membros: 16,
    membrosCount: 16,
    categoria: "Panela",
    bannerClass: "bg-gradient-to-br from-violet-100 via-purple-100 to-indigo-200",
    descricao:
      "Panela criada pelos estudantes para compartilhamento de resumos colaborativos, mapas mentais e grupos de monitoria.",
    responsavel: "Pedro Marques",
    criadorNome: "Pedro Marques",
    isCriador: false,
    statusMembro: "MEMBRO",
    solicitacoesPendentes: [
      {
        id: "sol-ex3-1",
        nome: "Lucas Fernandes",
        iniciais: "LF",
        turma: "2º Ano B • Ensino Médio",
        data: "há 15 min",
      },
      {
        id: "sol-ex3-2",
        nome: "Beatriz Santos",
        iniciais: "BS",
        turma: "2º Ano B • Ensino Médio",
        data: "há 1 hora",
      },
    ],
    posts: [
      {
        id: "ex3-1",
        autor: "Pedro Marques",
        cargo: "Aluno",
        iniciais: "PM",
        tempo: "há 1 dia",
        conteudo:
          "Bem-vindos à comunidade! Usem este espaço para organizar nossos grupos de estudo e compartilhar mapas mentais das matérias.",
        curtidas: 12,
        respostas: 3,
        fixado: true,
      },
    ],
  },
  "clube-astronomia-cepi": {
    id: "clube-astronomia-cepi",
    titulo: "Clube de Astronomia CEPI",
    membros: 41,
    membrosCount: 41,
    categoria: "Temática",
    bannerClass: "bg-gradient-to-br from-indigo-100 via-blue-100 to-cyan-200",
    descricao:
      "Observação astronômica, astrofísica básica, preparação para a OBA (Olimpíada Brasileira de Astronomia) e sessões de telescópio.",
    responsavel: "Carlos Mendes",
    criadorNome: "Carlos Mendes",
    statusMembro: "NAO_MEMBRO",
    posts: [
      {
        id: "astro-1",
        autor: "Carlos Mendes",
        cargo: "Professor",
        iniciais: "CM",
        tempo: "há 3 horas",
        conteudo:
          "Nesta sexta-feira teremos sessão de observação lunar e de Júpiter no pátio superior às 18h30. Todos os membros estão convidados!",
        curtidas: 27,
        respostas: 6,
        fixado: true,
      },
    ],
  },
  "obmep-cepi": {
    id: "obmep-cepi",
    titulo: "Olimpíada Brasileira de Matemática — OBMEP",
    membros: 84,
    membrosCount: 84,
    categoria: "Temática",
    bannerClass: "bg-gradient-to-br from-emerald-100 via-teal-100 to-sky-200",
    descricao:
      "Resolução de provas anteriores da OBMEP, desafios de raciocínio lógico, combinatória e treinamentos semanais abertos.",
    responsavel: "Profª. Helena Costa",
    criadorNome: "Profª. Helena Costa",
    statusMembro: "NAO_MEMBRO",
    posts: [
      {
        id: "obmep-1",
        autor: "Profª. Helena Costa",
        cargo: "Professor",
        iniciais: "HC",
        tempo: "ontem",
        conteudo:
          "Simulado preparatório para a 2ª Fase da OBMEP liberado! Postem suas demonstrações nos comentários.",
        curtidas: 35,
        respostas: 9,
        fixado: true,
      },
    ],
  },
  "clube-livro-redacao": {
    id: "clube-livro-redacao",
    titulo: "Clube do Livro & Redação",
    membros: 63,
    membrosCount: 63,
    categoria: "Temática",
    bannerClass: "bg-gradient-to-br from-rose-100 via-pink-100 to-amber-200",
    descricao:
      "Leituras mensais de obras clássicas e contemporâneas, debates literários e banco colaborativo de repertórios para redação.",
    responsavel: "Prof. Marcos Vinícius",
    criadorNome: "Prof. Marcos Vinícius",
    statusMembro: "NAO_MEMBRO",
    posts: [
      {
        id: "clr-1",
        autor: "Prof. Marcos Vinícius",
        cargo: "Professor",
        iniciais: "MV",
        tempo: "há 1 dia",
        conteudo:
          "A leitura escolhida para este mês é 'Vidas Secas', de Graciliano Ramos. Nosso primeiro encontro de debate será na próxima quarta!",
        curtidas: 29,
        respostas: 7,
        fixado: true,
      },
    ],
  },
  "grupo-fisica-avancada": {
    id: "grupo-fisica-avancada",
    titulo: "Grupo de Estudos Física Avançada",
    membros: 14,
    membrosCount: 14,
    categoria: "Panela",
    bannerClass: "bg-gradient-to-br from-amber-100 via-orange-100 to-yellow-200",
    descricao:
      "Panela focada em resolução de problemas de nível ITA/IME e Olimpíada Brasileira de Física (OBF). Entrada mediante aprovação.",
    responsavel: "Carlos Mendes",
    criadorNome: "Carlos Mendes",
    statusMembro: "NAO_MEMBRO",
    isAdmin: true,
    solicitacoesPendentes: [
      {
        id: "sol-gfa-1",
        nome: "Pedro Henrique",
        iniciais: "PH",
        turma: "3º Ano A • Ensino Médio",
        data: "há 40 min",
      },
      {
        id: "sol-gfa-2",
        nome: "Ana Beatriz",
        iniciais: "AB",
        turma: "2º Ano B • Ensino Médio",
        data: "há 3 horas",
      },
    ],
    posts: [
      {
        id: "gfa-1",
        autor: "Carlos Mendes",
        cargo: "Professor",
        iniciais: "CM",
        tempo: "há 5 horas",
        conteudo:
          "Lista especial de Mecânica com Cálculo Diferencial postada para os integrantes da equipe olímpica.",
        curtidas: 14,
        respostas: 5,
        fixado: true,
      },
    ],
  },
  "equipe-robotica-torneio": {
    id: "equipe-robotica-torneio",
    titulo: "Equipe Robótica Torneio Regional",
    membros: 12,
    membrosCount: 12,
    categoria: "Panela",
    bannerClass: "bg-gradient-to-br from-orange-100 via-amber-100 to-red-200",
    descricao:
      "Grupo fechado dos competidores titulares e suplentes da equipe de robótica autônoma do CEPI para o Torneio Regional.",
    responsavel: "Prof. Daniel Azevedo",
    criadorNome: "Prof. Daniel Azevedo",
    statusMembro: "NAO_MEMBRO",
    posts: [
      {
        id: "ert-1",
        autor: "Prof. Daniel Azevedo",
        cargo: "Professor",
        iniciais: "DA",
        tempo: "ontem",
        conteudo:
          "Calibração dos sensores PID agendada para amanhã às 15h na bancada 3.",
        curtidas: 11,
        respostas: 4,
        fixado: true,
      },
    ],
  },
  "panela-2b-resumos": {
    id: "panela-2b-resumos",
    titulo: "Panela do 2º B — Resumos",
    membros: 19,
    membrosCount: 19,
    categoria: "Panela",
    bannerClass: "bg-gradient-to-br from-amber-100 via-yellow-100 to-orange-200",
    descricao:
      "Panela privada dos alunos do 2º Ano B para divisão de resumos semanais, flashcards e revisão de véspera de prova.",
    responsavel: "Pedro Marques",
    criadorNome: "Pedro Marques",
    statusMembro: "NAO_MEMBRO",
    isAdmin: true,
    solicitacoesPendentes: [
      {
        id: "sol-p2b-1",
        nome: "Carla Souza",
        iniciais: "CS",
        turma: "2º Ano B • Ensino Médio",
        data: "há 20 min",
      },
      {
        id: "sol-p2b-2",
        nome: "Lucas Ferreira",
        iniciais: "LF",
        turma: "2º Ano B • Ensino Médio",
        data: "há 1 hora",
      },
    ],
    posts: [
      {
        id: "p2br-1",
        autor: "Pedro Marques",
        cargo: "Aluno",
        iniciais: "PM",
        tempo: "ontem",
        conteudo:
          "Planilha de divisão dos resumos do bimestre atualizada! Cada dupla ficou responsável por uma matéria.",
        curtidas: 15,
        respostas: 6,
        fixado: true,
      },
    ],
  },
};

export const VISAO_ALUNO_SECOES = {
  minhaTurma: [
    COMUNIDADES_CATALOGO["matematica-2b"],
    COMUNIDADES_CATALOGO["fisica-2b"],
    COMUNIDADES_CATALOGO["quimica-2b"],
    COMUNIDADES_CATALOGO["biologia-2b"],
    COMUNIDADES_CATALOGO["historia-2b"],
    COMUNIDADES_CATALOGO["geografia-2b"],
    COMUNIDADES_CATALOGO["portugues-2b"],
    COMUNIDADES_CATALOGO["filosofia-2b"],
    COMUNIDADES_CATALOGO["sociologia-2b"],
  ],
  tematicas: [
    COMUNIDADES_CATALOGO["enem-vestibular"],
    COMUNIDADES_CATALOGO["programacao-robotica"],
    COMUNIDADES_CATALOGO["xadrez-cepi"],
    COMUNIDADES_CATALOGO["projetos-interdisciplinares"],
  ],
  minhasComunidades: [COMUNIDADES_CATALOGO["exemplo-3"]],
};

export const VISAO_PROFESSOR_SECOES = {
  minhasAulas: [
    COMUNIDADES_CATALOGO["fisica-1a"],
    COMUNIDADES_CATALOGO["fisica-1b"],
    COMUNIDADES_CATALOGO["fisica-2a"],
    COMUNIDADES_CATALOGO["fisica-2b"],
    COMUNIDADES_CATALOGO["fisica-3a"],
    COMUNIDADES_CATALOGO["fisica-3b"],
  ],
  tematicas: [
    {
      ...COMUNIDADES_CATALOGO["enem-vestibular"],
      titulo: "ENEM / Vestibular",
    },
    COMUNIDADES_CATALOGO["programacao-robotica"],
    COMUNIDADES_CATALOGO["xadrez-cepi"],
    {
      ...COMUNIDADES_CATALOGO["projetos-interdisciplinares"],
      titulo: "Projetos Interdisciplinares",
    },
  ],
};

export const VISAO_PAIS_DEPENDENTES: DependenteComunidades[] = [
  {
    id: "pedro",
    nome: "Pedro",
    tituloSecao: "COMUNIDADES DE PEDRO",
    subtitulo: "2º Ano B • Ensino Médio",
    iniciais: "PM",
    avatarClass: "bg-blue-600 text-white",
    comunidades: [
      {
        ...COMUNIDADES_CATALOGO["matematica-2b"],
        bannerClass: "bg-blue-100/80",
        novosPosts: 3,
      },
      {
        ...COMUNIDADES_CATALOGO["fisica-2b"],
        bannerClass: "bg-indigo-100/80",
        novosPosts: 1,
      },
      {
        ...COMUNIDADES_CATALOGO["quimica-2b"],
        bannerClass: "bg-teal-100/80",
        novosPosts: 2,
      },
      {
        ...COMUNIDADES_CATALOGO["biologia-2b"],
        bannerClass: "bg-emerald-100/80",
      },
      {
        ...COMUNIDADES_CATALOGO["historia-2b"],
        bannerClass: "bg-amber-100/80",
        novosPosts: 1,
      },
      {
        ...COMUNIDADES_CATALOGO["geografia-2b"],
        bannerClass: "bg-sky-100/80",
      },
      {
        ...COMUNIDADES_CATALOGO["portugues-2b"],
        bannerClass: "bg-rose-100/80",
        novosPosts: 2,
      },
      {
        ...COMUNIDADES_CATALOGO["filosofia-2b"],
        bannerClass: "bg-violet-100/80",
      },
      {
        ...COMUNIDADES_CATALOGO["sociologia-2b"],
        bannerClass: "bg-orange-100/80",
      },
      {
        ...COMUNIDADES_CATALOGO["enem-vestibular"],
        titulo: "ENEM / Vestibular",
        bannerClass: "bg-emerald-100/80",
        novosPosts: 12,
      },
      {
        ...COMUNIDADES_CATALOGO["projetos-interdisciplinares"],
        titulo: "Projetos Interdisciplinares",
        categoria: "Panela",
        bannerClass: "bg-amber-100/80",
        novosPosts: 2,
      },
    ],
  },
  {
    id: "joaquim",
    nome: "Joaquim",
    tituloSecao: "COMUNIDADES DE JOAQUIM",
    subtitulo: "7º Ano A • Ensino Fundamental",
    iniciais: "JM",
    avatarClass: "bg-pink-600 text-white",
    comunidades: [
      {
        ...COMUNIDADES_CATALOGO["matematica-7a"],
        bannerClass: "bg-sky-100/80",
        novosPosts: 2,
      },
      {
        ...COMUNIDADES_CATALOGO["ciencias-7a"],
        bannerClass: "bg-pink-100/80",
        novosPosts: 4,
      },
      {
        ...COMUNIDADES_CATALOGO["historia-7a"],
        bannerClass: "bg-amber-100/80",
        novosPosts: 1,
      },
      {
        ...COMUNIDADES_CATALOGO["geografia-7a"],
        bannerClass: "bg-emerald-100/80",
      },
      {
        ...COMUNIDADES_CATALOGO["portugues-7a"],
        bannerClass: "bg-indigo-100/80",
        novosPosts: 3,
      },
      {
        ...COMUNIDADES_CATALOGO["filosofia-7a"],
        bannerClass: "bg-fuchsia-100/80",
      },
      {
        ...COMUNIDADES_CATALOGO["programacao-robotica"],
        bannerClass: "bg-purple-100/80",
        novosPosts: 5,
      },
      {
        ...COMUNIDADES_CATALOGO["xadrez-cepi"],
        bannerClass: "bg-slate-100",
      },
    ],
  },
];

export const COMUNIDADES_EXPLORAR: ComunidadeItem[] = [
  COMUNIDADES_CATALOGO["clube-astronomia-cepi"],
  COMUNIDADES_CATALOGO["obmep-cepi"],
  COMUNIDADES_CATALOGO["clube-livro-redacao"],
  COMUNIDADES_CATALOGO["grupo-fisica-avancada"],
  COMUNIDADES_CATALOGO["equipe-robotica-torneio"],
  COMUNIDADES_CATALOGO["panela-2b-resumos"],
];

const CUSTOM_COMUNIDADES_KEY = "cepidit_custom_comunidades";
const EXPLORAR_STATUS_KEY = "cepidit_explorar_status_v1";
const LEFT_COMUNIDADES_KEY = "cepidit_left_comunidades_v1";
const COMUNIDADES_OVERRIDES_KEY = "cepidit_comunidades_overrides_v1";

export function getCustomComunidades(): ComunidadeItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = sessionStorage.getItem(CUSTOM_COMUNIDADES_KEY);
    return raw ? (JSON.parse(raw) as ComunidadeItem[]) : [];
  } catch {
    return [];
  }
}

export function saveCustomComunidade(nova: ComunidadeItem): void {
  if (typeof window === "undefined") return;
  try {
    const atuais = getCustomComunidades();
    sessionStorage.setItem(
      CUSTOM_COMUNIDADES_KEY,
      JSON.stringify([...atuais, nova])
    );
  } catch {
    // Ignora erro em ambientes restritos
  }
}

function getStatusMap(): Record<string, StatusMembroComunidade> {
  if (typeof window === "undefined") return {};
  try {
    const raw = sessionStorage.getItem(EXPLORAR_STATUS_KEY);
    return raw ? (JSON.parse(raw) as Record<string, StatusMembroComunidade>) : {};
  } catch {
    return {};
  }
}

function saveStatusMap(map: Record<string, StatusMembroComunidade>): void {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.setItem(EXPLORAR_STATUS_KEY, JSON.stringify(map));
  } catch {
    // Ignora erro
  }
}

export function getLeftComunidadeIds(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = sessionStorage.getItem(LEFT_COMUNIDADES_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

function saveLeftComunidadeIds(ids: string[]): void {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.setItem(LEFT_COMUNIDADES_KEY, JSON.stringify(ids));
  } catch {
    // Ignora erro
  }
}

interface ComunidadeOverride {
  membros?: number;
  solicitacoesPendentes?: SolicitacaoPendente[];
}

function getOverridesMap(): Record<string, ComunidadeOverride> {
  if (typeof window === "undefined") return {};
  try {
    const raw = sessionStorage.getItem(COMUNIDADES_OVERRIDES_KEY);
    return raw ? (JSON.parse(raw) as Record<string, ComunidadeOverride>) : {};
  } catch {
    return {};
  }
}

function saveOverridesMap(map: Record<string, ComunidadeOverride>): void {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.setItem(COMUNIDADES_OVERRIDES_KEY, JSON.stringify(map));
  } catch {
    // Ignora erro
  }
}

export function getExplorarComunidades(): ComunidadeItem[] {
  const statusMap = getStatusMap();
  const overrides = getOverridesMap();
  const custom = getCustomComunidades().filter(
    (c) => c.categoria === "Temática" || c.categoria === "Panela"
  );

  const baseList = [...COMUNIDADES_EXPLORAR, ...custom];
  return baseList.map((item) => {
    const override = overrides[item.id];
    const savedStatus = statusMap[item.id];
    const membros = override?.membros ?? item.membros;
    return {
      ...item,
      membros,
      membrosCount: membros,
      statusMembro:
        savedStatus ??
        item.statusMembro ??
        (custom.some((c) => c.id === item.id) ? "MEMBRO" : "NAO_MEMBRO"),
      solicitacoesPendentes:
        override?.solicitacoesPendentes ?? item.solicitacoesPendentes,
    };
  });
}

export function getJoinedExplorarComunidades(): ComunidadeItem[] {
  const statusMap = getStatusMap();
  const overrides = getOverridesMap();
  return COMUNIDADES_EXPLORAR.filter(
    (item) => statusMap[item.id] === "MEMBRO"
  ).map((item) => {
    const override = overrides[item.id];
    const membros = override?.membros ?? item.membros;
    return {
      ...item,
      membros,
      membrosCount: membros,
      statusMembro: "MEMBRO",
    };
  });
}

export function joinTematicaComunidade(id: string): void {
  const statusMap = getStatusMap();
  statusMap[id] = "MEMBRO";
  saveStatusMap(statusMap);

  const leftIds = getLeftComunidadeIds().filter((item) => item !== id);
  saveLeftComunidadeIds(leftIds);

  const base = getComunidadeById(id);
  if (base) {
    const overrides = getOverridesMap();
    const currentMembros = overrides[id]?.membros ?? base.membros;
    overrides[id] = {
      ...overrides[id],
      membros: currentMembros + 1,
    };
    saveOverridesMap(overrides);
  }
}

export function leaveTematicaComunidade(id: string): void {
  const statusMap = getStatusMap();
  statusMap[id] = "NAO_MEMBRO";
  saveStatusMap(statusMap);

  const leftIds = getLeftComunidadeIds();
  if (!leftIds.includes(id)) {
    saveLeftComunidadeIds([...leftIds, id]);
  }

  const base = getComunidadeById(id);
  if (base) {
    const overrides = getOverridesMap();
    const currentMembros = overrides[id]?.membros ?? base.membros;
    overrides[id] = {
      ...overrides[id],
      membros: Math.max(1, currentMembros - 1),
    };
    saveOverridesMap(overrides);
  }
}

export function solicitarEntradaPanela(id: string): void {
  const statusMap = getStatusMap();
  statusMap[id] = "PENDENTE";
  saveStatusMap(statusMap);
}

export function aprovarSolicitacaoPanela(
  comunidadeId: string,
  solicitacaoId: string
): ComunidadeItem | undefined {
  const atual = getComunidadeById(comunidadeId);
  if (!atual) return undefined;

  const pendentesAtuais = atual.solicitacoesPendentes ?? [];
  const novasPendentes = pendentesAtuais.filter((s) => s.id !== solicitacaoId);
  const novoTotalMembros = atual.membros + 1;

  const overrides = getOverridesMap();
  overrides[comunidadeId] = {
    membros: novoTotalMembros,
    solicitacoesPendentes: novasPendentes,
  };
  saveOverridesMap(overrides);

  // Atualiza também caso seja comunidade customizada
  const custom = getCustomComunidades();
  if (custom.some((c) => c.id === comunidadeId)) {
    const atualizadas = custom.map((c) =>
      c.id === comunidadeId
        ? {
            ...c,
            membros: novoTotalMembros,
            membrosCount: novoTotalMembros,
            solicitacoesPendentes: novasPendentes,
          }
        : c
    );
    if (typeof window !== "undefined") {
      sessionStorage.setItem(
        CUSTOM_COMUNIDADES_KEY,
        JSON.stringify(atualizadas)
      );
    }
  }

  return getComunidadeById(comunidadeId);
}

export function recusarSolicitacaoPanela(
  comunidadeId: string,
  solicitacaoId: string
): ComunidadeItem | undefined {
  const atual = getComunidadeById(comunidadeId);
  if (!atual) return undefined;

  const pendentesAtuais = atual.solicitacoesPendentes ?? [];
  const novasPendentes = pendentesAtuais.filter((s) => s.id !== solicitacaoId);

  const overrides = getOverridesMap();
  overrides[comunidadeId] = {
    membros: atual.membros,
    solicitacoesPendentes: novasPendentes,
  };
  saveOverridesMap(overrides);

  const custom = getCustomComunidades();
  if (custom.some((c) => c.id === comunidadeId)) {
    const atualizadas = custom.map((c) =>
      c.id === comunidadeId
        ? {
            ...c,
            solicitacoesPendentes: novasPendentes,
          }
        : c
    );
    if (typeof window !== "undefined") {
      sessionStorage.setItem(
        CUSTOM_COMUNIDADES_KEY,
        JSON.stringify(atualizadas)
      );
    }
  }

  return getComunidadeById(comunidadeId);
}

export function getComunidadeById(id: string): ComunidadeItem | undefined {
  const statusMap = getStatusMap();
  const overrides = getOverridesMap();
  const leftIds = getLeftComunidadeIds();

  const base =
    COMUNIDADES_CATALOGO[id] ??
    getCustomComunidades().find((c) => c.id === id);

  if (!base) return undefined;

  const override = overrides[id];
  const membros = override?.membros ?? base.membros;
  const isDefaultMember =
    !COMUNIDADES_EXPLORAR.some((e) => e.id === id) && !leftIds.includes(id);

  return {
    ...base,
    membros,
    membrosCount: membros,
    statusMembro:
      statusMap[id] ??
      (isDefaultMember ? "MEMBRO" : base.statusMembro ?? "NAO_MEMBRO"),
    solicitacoesPendentes:
      override?.solicitacoesPendentes ?? base.solicitacoesPendentes,
  };
}
