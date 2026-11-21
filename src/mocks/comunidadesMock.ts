export type CategoriaComunidade = "Turma" | "Temática" | "Panela";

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
  categoria: CategoriaComunidade;
  bannerClass: string;
  novosPosts?: number;
  descricao?: string;
  responsavel?: string;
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
    categoria: "Temática",
    bannerClass: "bg-gradient-to-br from-amber-100 via-orange-100 to-amber-200",
    descricao:
      "Integração entre Ciências da Natureza, Matemática, Humanidades e Linguagens para projetos aplicados à comunidade escolar.",
    responsavel: "Comitê de Projetos CEPI",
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
    categoria: "Temática",
    bannerClass: "bg-gradient-to-br from-violet-100 via-purple-100 to-indigo-200",
    descricao:
      "Comunidade criada pelos estudantes para compartilhamento de resumos colaborativos, mapas mentais e grupos de monitoria.",
    responsavel: "Pedro Marques",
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

const CUSTOM_COMUNIDADES_KEY = "cepidit_custom_comunidades";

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

export function getComunidadeById(id: string): ComunidadeItem | undefined {
  if (COMUNIDADES_CATALOGO[id]) {
    return COMUNIDADES_CATALOGO[id];
  }
  const custom = getCustomComunidades();
  return custom.find((c) => c.id === id);
}
