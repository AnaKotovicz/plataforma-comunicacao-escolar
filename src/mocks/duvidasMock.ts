export interface DuvidaAnexo {
  name: string;
  size: string;
  type: string;
  url?: string;
}

export interface RespostaDuvida {
  id: string;
  autor: string;
  autorRole: "ALUNO" | "PROFESSOR";
  tempo: string;
  conteudo: string;
  votos: number;
  isAceita: boolean;
  anexo?: DuvidaAnexo;
}

export interface Duvida {
  id: string;
  titulo: string;
  descricao: string;
  votos: number;
  hasVoted?: boolean;
  respostasCount: number;
  temRespostaAceita: boolean;
  tags: string[];
  disciplina: string;
  autor: string;
  isMinhaPergunta?: boolean;
  tempo: string;
  visualizacoes: number;
  anexo?: DuvidaAnexo;
  respostas: RespostaDuvida[];
}

export const MOCK_DUVIDAS: Duvida[] = [
  {
    id: "questao-17-fisica-cinematica",
    titulo: "Como resolver a questão 17 da lista de Física — Cinemática?",
    descricao:
      "Estou tentando resolver a questão 17 da lista do Prof. Carlos Mendes sobre encontro de dois móveis em Movimento Retilíneo Uniformemente Variado (MRUV). Montei as funções horárias da posição para os dois carros, mas quando igualo S_A = S_B chego em uma equação do 2º grau com duas raízes positivas e não sei qual instante escolher. Alguém pode mostrar o passo a passo?",
    votos: 7,
    respostasCount: 3,
    temRespostaAceita: true,
    tags: ["Física", "2º Ano", "Cinemática"],
    disciplina: "Física",
    autor: "Ana Beatriz",
    tempo: "3h",
    visualizacoes: 42,
    respostas: [
      {
        id: "resp-101",
        autor: "Carlos Mendes",
        autorRole: "PROFESSOR",
        tempo: "2h",
        conteudo:
          "Excelente pergunta, Ana! Na questão 17, o móvel B está freando com aceleração a = -2 m/s² e velocidade inicial de 12 m/s, ou seja, ele para no instante t = 6 s. A primeira raiz (t = 4 s) ocorre enquanto ambos estão em movimento real; já a segunda raiz (t = 9 s) seria matemática caso o móvel B invertesse o sentido após parar, o que o enunciado informa que não acontece. Portanto, o encontro ocorre em t = 4 s (posição S = 48 m).",
        votos: 11,
        isAceita: true,
      },
      {
        id: "resp-102",
        autor: "Pedro Marques",
        autorRole: "ALUNO",
        tempo: "2h",
        conteudo:
          "Eu também tinha caído nessa pegadinha da segunda raiz! Uma dica que me ajudou foi calcular primeiro o tempo de parada do carro B usando v = v0 + a·t antes de igualar as posições.",
        votos: 4,
        isAceita: false,
      },
      {
        id: "resp-103",
        autor: "Ana Beatriz",
        autorRole: "ALUNO",
        tempo: "1h",
        conteudo:
          "Faz todo sentido agora! Não tinha verificado o instante em que o carro B parava completamente. Muito obrigada, professor!",
        votos: 2,
        isAceita: false,
      },
    ],
  },
  {
    id: "diferenca-mru-mruv-graficos-vt",
    titulo: "Qual a diferença entre MRU e MRUV nos gráficos v × t?",
    descricao:
      "Na revisão para o simulado fiquei em dúvida ao interpretar os gráficos de velocidade em função do tempo (v × t). Como diferenciar rapidamente o MRU do MRUV olhando apenas para a inclinação da reta e o que a área sob o gráfico representa em cada caso?",
    votos: 2,
    respostasCount: 1,
    temRespostaAceita: false,
    tags: ["Física", "2º Ano", "Gráficos"],
    disciplina: "Física",
    autor: "Willian Ribeiro",
    tempo: "5h",
    visualizacoes: 18,
    respostas: [
      {
        id: "resp-201",
        autor: "Gabriel Almeida",
        autorRole: "ALUNO",
        tempo: "3h",
        conteudo:
          "No gráfico v × t, o MRU tem velocidade constante, então a linha é uma reta horizontal (paralela ao eixo do tempo). Já no MRUV a velocidade varia de forma linear, formando uma reta inclinada (crescente se a > 0 e decrescente se a < 0). Em ambos os casos, a área entre a reta e o eixo do tempo é numericamente igual ao deslocamento (ΔS)!",
        votos: 3,
        isAceita: false,
      },
    ],
  },
  {
    id: "como-calcular-area-trapezio",
    titulo: "Como calcular a área de um trapézio? Não consigo entender a fórmula.",
    descricao:
      "Sei que a fórmula da área do trapézio é A = ((B + b) · h) / 2, mas sempre confundo por que somamos as duas bases e dividimos por 2. Existe uma forma geométrica intuitiva de visualizar de onde vem essa fórmula para não esquecer na prova?",
    votos: 0,
    respostasCount: 0,
    temRespostaAceita: false,
    tags: ["Matemática", "2º Ano", "Geometria"],
    disciplina: "Matemática",
    autor: "Carla Souza",
    isMinhaPergunta: true,
    tempo: "8h",
    visualizacoes: 9,
    respostas: [],
  },
  {
    id: "diferenca-fotossintese-respiracao-celular",
    titulo: "Qual a diferença entre fotossíntese e respiração celular?",
    descricao:
      "Costumo confundir os reagentes e produtos da fotossíntese com os da respiração celular aeróbica, além do papel dos cloroplastos e das mitocôndrias nas plantas. As plantas fazem os dois processos ao mesmo tempo?",
    votos: 14,
    respostasCount: 6,
    temRespostaAceita: true,
    tags: ["Biologia", "1º Ano", "Celular"],
    disciplina: "Biologia",
    autor: "Pedro Henrique",
    tempo: "2d",
    visualizacoes: 103,
    respostas: [
      {
        id: "resp-401",
        autor: "Profª. Camila Prado",
        autorRole: "PROFESSOR",
        tempo: "2d",
        conteudo:
          "Sim, Pedro! As plantas realizam ambos os processos. A fotossíntese ocorre nos cloroplastos (na presença de luz) e converte CO₂ + H₂O em glicose e O₂. Já a respiração celular ocorre nas mitocôndrias 24 horas por dia (dia e noite), consumindo glicose e O₂ para produzir ATP (energia celular), liberando CO₂ e H₂O. Ou seja: os produtos de uma reação são os reagentes da outra!",
        votos: 19,
        isAceita: true,
      },
      {
        id: "resp-402",
        autor: "Beatriz Santos",
        autorRole: "ALUNO",
        tempo: "1d",
        conteudo:
          "Para questões de vestibular, vale lembrar também do Ponto de Compensação Fótico (PCF): quando a taxa de fotossíntese se iguala à taxa de respiração celular!",
        votos: 7,
        isAceita: false,
      },
    ],
  },
  {
    id: "analise-sintatica-oracao-subordinada-adverbial",
    titulo: "Como fazer análise sintática de uma oração subordinada adverbial?",
    descricao:
      "Tenho dificuldade em diferenciar as orações subordinadas adverbiais consecutivas das causais quando aparecem na mesma frase. Quais conjunções ou perguntas ao verbo principal ajudam a classificar sem errar?",
    votos: 5,
    respostasCount: 2,
    temRespostaAceita: false,
    tags: ["Português", "2º Ano", "Sintaxe"],
    disciplina: "Português",
    autor: "Mariana Costa",
    tempo: "3d",
    visualizacoes: 66,
    respostas: [
      {
        id: "resp-501",
        autor: "Prof. Marcos Vinícius",
        autorRole: "PROFESSOR",
        tempo: "2d",
        conteudo:
          "Uma técnica prática é identificar onde está a causa (o motivo) e onde está o efeito (a consequência). A oração causal introduz o motivo ('porque', 'visto que', 'já que'). Já a consecutiva introduz a consequência de uma intensidade anterior — geralmente precedida por 'tanto', 'tão', 'tamanho' na oração principal seguida de 'que' (ex: 'Estudou tanto [causa intensa] que gabaritou a prova [consecutiva]').",
        votos: 8,
        isAceita: false,
      },
      {
        id: "resp-502",
        autor: "Lucas Ferreira",
        autorRole: "ALUNO",
        tempo: "1d",
        conteudo:
          "Essa dica do 'tão/tanto... que' salva demais nas provas de Português!",
        votos: 3,
        isAceita: false,
      },
    ],
  },
];

const DUVIDAS_STORAGE_KEY = "cepidit_duvidas_state_v3";

export function loadDuvidasState(): Duvida[] {
  if (typeof window === "undefined") return MOCK_DUVIDAS;
  try {
    const raw = sessionStorage.getItem(DUVIDAS_STORAGE_KEY);
    if (!raw) return MOCK_DUVIDAS;
    return JSON.parse(raw) as Duvida[];
  } catch {
    return MOCK_DUVIDAS;
  }
}

export function saveDuvidasState(duvidas: Duvida[]): void {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.setItem(DUVIDAS_STORAGE_KEY, JSON.stringify(duvidas));
  } catch {
    // Ignora erro em ambientes restritos
  }
}
