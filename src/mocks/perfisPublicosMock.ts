export type TipoPerfilPublico = "ALUNO" | "PROFESSOR" | "COORDENACAO" | "PAI";

export interface ConquistaPublica {
  id: string;
  titulo: string;
  subtitulo: string;
  estilo: string;
}

export interface ContribuicaoPublica {
  id: string;
  tipo: "validacao" | "comunicado" | "comunidade" | "resposta";
  texto: string;
  tempo: string;
}

export interface PerfilPublicoData {
  slug: string;
  nome: string;
  iniciais: string;
  cargo: TipoPerfilPublico;
  subtitulo: string;
  email?: string;
  status?: string;
  bio: string;
  verificado?: boolean;
  // Campos exclusivos de ALUNO
  nivelTitulo?: string;
  nivelNumero?: number;
  xpAtual?: number;
  xpProximo?: number;
  metricasAluno?: {
    respostasAceitas: number;
    duvidasResolvidas: number;
    comunidadesAtivas: number;
  };
  conquistas?: ConquistaPublica[];
  comunidadesParticipante?: {
    nome: string;
    membros: number;
    tipo: string;
    cor: string;
  }[];
  // Campos exclusivos de PROFESSOR / COORDENACAO
  turmasVinculadas?: string[];
  metricasDocente?: {
    valor: number;
    label: string;
  }[];
  contribuicoesRecentes?: ContribuicaoPublica[];
}

export function slugifyAutor(nome: string): string {
  const semPrefixo = nome
    .replace(/^(prof\.|profa\.|profª\.)\s*/i, "")
    .replace(/\s*\(.*?\)\s*/g, "")
    .trim();

  const slug = semPrefixo
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

  if (slug === "renata-vasconcelos" || slug === "renata") {
    return "renata-lima";
  }
  if (slug === "coordenacao") {
    return "coordenacao-pedagogica";
  }

  return slug || "usuario";
}

export function getPerfilHref(
  autorNome: string,
  currentUserNome?: string
): string {
  const autorSlug = slugifyAutor(autorNome);
  if (currentUserNome) {
    const currentSlug = slugifyAutor(currentUserNome);
    if (autorSlug === currentSlug) {
      return "/perfil";
    }
  }
  return `/perfil/${autorSlug}`;
}

export const PERFIS_PUBLICOS_MOCK: Record<string, PerfilPublicoData> = {
  "carlos-mendes": {
    slug: "carlos-mendes",
    nome: "Prof. Carlos Mendes",
    iniciais: "CM",
    cargo: "PROFESSOR",
    subtitulo: "Física — Ensino Médio",
    email: "carlos.mendes@cepidit.edu.br",
    status: "Online",
    verificado: true,
    bio: "Docente de Física do Ensino Médio no CEPI. Coordenador de laboratório e preparatório para Olimpíada Brasileira de Física (OBF) e ENEM.",
    turmasVinculadas: [
      "Física 1º A",
      "Física 1º B",
      "Física 2º A",
      "Física 2º B",
      "Física 3º A",
      "Física 3º B",
    ],
    metricasDocente: [
      { valor: 48, label: "Respostas Validadas" },
      { valor: 3, label: "Comunidades Criadas" },
      { valor: 6, label: "Turmas Ativas" },
      { valor: 127, label: "Publicações" },
    ],
    contribuicoesRecentes: [
      {
        id: "cm-1",
        tipo: "validacao",
        texto: "Validou resposta de Pedro Marques",
        tempo: "há 3h",
      },
      {
        id: "cm-2",
        tipo: "comunicado",
        texto: "Publicou desafio de Cinemática para todas as turmas",
        tempo: "há 45min",
      },
      {
        id: "cm-3",
        tipo: "validacao",
        texto: "Validou resposta sobre MRU e MRUV",
        tempo: "há 1d",
      },
      {
        id: "cm-4",
        tipo: "comunidade",
        texto: "Criou comunidade 'Olimpíada de Física 2026'",
        tempo: "há 3d",
      },
    ],
  },
  "willian-ribeiro": {
    slug: "willian-ribeiro",
    nome: "Willian Ribeiro",
    iniciais: "WR",
    cargo: "ALUNO",
    subtitulo: "3º Ano B — Ensino Médio",
    status: "Online",
    bio: "Estudante do 3º Ano B focado na preparação para o ENEM e vestibulares de Engenharia. Entusiasta de Física, Cálculo e Xadrez.",
    nivelTitulo: "Nível 5 — Monitor de Exatas",
    nivelNumero: 5,
    xpAtual: 840,
    xpProximo: 1000,
    metricasAluno: {
      respostasAceitas: 15,
      duvidasResolvidas: 24,
      comunidadesAtivas: 6,
    },
    conquistas: [
      {
        id: "wr-c1",
        titulo: "Destaque em Física",
        subtitulo: "10+ resoluções comentadas",
        estilo: "bg-emerald-50 border-emerald-200 text-emerald-700",
      },
      {
        id: "wr-c2",
        titulo: "Foco no ENEM",
        subtitulo: "Participante ativo nos simulados",
        estilo: "bg-blue-50 border-blue-200 text-blue-700",
      },
      {
        id: "wr-c3",
        titulo: "Top Colaborador",
        subtitulo: "15+ votos positivos",
        estilo: "bg-purple-50 border-purple-200 text-purple-700",
      },
    ],
    comunidadesParticipante: [
      {
        nome: "Física — 3º B",
        membros: 27,
        tipo: "Turma",
        cor: "bg-blue-50/70 border-blue-200/80",
      },
      {
        nome: "ENEM / Vestibular",
        membros: 210,
        tipo: "Temática",
        cor: "bg-emerald-50/70 border-emerald-200/80",
      },
      {
        nome: "Programação e Robótica",
        membros: 48,
        tipo: "Temática",
        cor: "bg-purple-50/70 border-purple-200/80",
      },
      {
        nome: "Xadrez CEPI",
        membros: 23,
        tipo: "Temática",
        cor: "bg-amber-50/70 border-amber-200/80",
      },
    ],
  },
  "pedro-marques": {
    slug: "pedro-marques",
    nome: "Pedro Marques",
    iniciais: "PM",
    cargo: "ALUNO",
    subtitulo: "2º Ano B — Ensino Médio",
    status: "Online",
    bio: "Apaixonado por Exatas, programação e resolução de desafios. Sempre disponível para ajudar no fórum! 🚀",
    nivelTitulo: "Nível 4 — Colaborador Acadêmico",
    nivelNumero: 4,
    xpAtual: 720,
    xpProximo: 1000,
    metricasAluno: {
      respostasAceitas: 12,
      duvidasResolvidas: 18,
      comunidadesAtivas: 5,
    },
    conquistas: [
      {
        id: "pm-c1",
        titulo: "Mestre em Matemática",
        subtitulo: "5+ respostas aceitas",
        estilo: "bg-emerald-50 border-emerald-200 text-emerald-700",
      },
      {
        id: "pm-c2",
        titulo: "Primeira Resposta",
        subtitulo: "Engajamento inicial",
        estilo: "bg-amber-50 border-amber-200 text-amber-700",
      },
      {
        id: "pm-c3",
        titulo: "Colega Solidário",
        subtitulo: "Ajudou na semana de provas",
        estilo: "bg-blue-50 border-blue-200 text-blue-700",
      },
    ],
    comunidadesParticipante: [
      {
        nome: "Física 2º B",
        membros: 32,
        tipo: "Turma",
        cor: "bg-blue-50/70 border-blue-200/80",
      },
      {
        nome: "Matemática 2º B",
        membros: 32,
        tipo: "Turma",
        cor: "bg-emerald-50/70 border-emerald-200/80",
      },
      {
        nome: "Clube de Xadrez",
        membros: 23,
        tipo: "Temática",
        cor: "bg-purple-50/70 border-purple-200/80",
      },
      {
        nome: "Projetos Interdisciplinares",
        membros: 58,
        tipo: "Panela",
        cor: "bg-orange-50/70 border-orange-200/80",
      },
    ],
  },
  "renata-lima": {
    slug: "renata-lima",
    nome: "Profa. Renata Vasconcelos",
    iniciais: "RV",
    cargo: "PROFESSOR",
    subtitulo: "Química e Biologia — Ensino Médio",
    email: "renata.vasconcelos@cepidit.edu.br",
    status: "Online",
    verificado: true,
    bio: "Professora titular de Ciências da Natureza (Biologia Celular e Química). Responsável pelas práticas de laboratório e Mostra Científica do CEPI.",
    turmasVinculadas: [
      "Biologia 1º A",
      "Biologia 2º B",
      "Biologia 3º A",
      "Química 2º B",
      "Laboratório 3º Ano",
    ],
    metricasDocente: [
      { valor: 39, label: "Respostas Validadas" },
      { valor: 2, label: "Comunidades Criadas" },
      { valor: 5, label: "Turmas Ativas" },
      { valor: 94, label: "Publicações" },
    ],
    contribuicoesRecentes: [
      {
        id: "rv-1",
        tipo: "comunicado",
        texto: "Publicou roteiro prático de laboratório sobre Mitose e Meiose",
        tempo: "há 5h",
      },
      {
        id: "rv-2",
        tipo: "validacao",
        texto: "Validou explicação sobre Fotossíntese e Respiração Celular",
        tempo: "há 1d",
      },
      {
        id: "rv-3",
        tipo: "comunidade",
        texto: "Atualizou materiais na comunidade 'Biologia — 2º B'",
        tempo: "há 2d",
      },
    ],
  },
  "coordenacao-pedagogica": {
    slug: "coordenacao-pedagogica",
    nome: "Coordenação Pedagógica",
    iniciais: "CP",
    cargo: "COORDENACAO",
    subtitulo: "Equipe Diretiva e Pedagógica • CEPI",
    email: "coordenacao@cepidit.edu.br",
    status: "Institucional",
    verificado: true,
    bio: "Canal oficial da Coordenação Pedagógica do CEPI Expansão para comunicados institucionais, calendário de avaliações, simulados e atendimento às famílias.",
    turmasVinculadas: [
      "Ensino Fundamental II",
      "1º Ano — Ensino Médio",
      "2º Ano — Ensino Médio",
      "3º Ano — Ensino Médio",
      "Canal da Família",
    ],
    metricasDocente: [
      { valor: 64, label: "Comunicados Oficiais" },
      { valor: 8, label: "Projetos Escolares" },
      { valor: 14, label: "Turmas Acompanhadas" },
      { valor: 100, label: "% Comunidade Ativa" },
    ],
    contribuicoesRecentes: [
      {
        id: "cp-1",
        tipo: "comunicado",
        texto:
          "Publicou cronograma oficial da 3ª Reunião de Acompanhamento Pedagógico",
        tempo: "há 3h",
      },
      {
        id: "cp-2",
        tipo: "comunicado",
        texto: "Abriu inscrições para o 3º Simulado Geral ENEM do CEPI",
        tempo: "há 1d",
      },
      {
        id: "cp-3",
        tipo: "validacao",
        texto: "Respondeu dúvidas de responsáveis no mural institucional",
        tempo: "há 2d",
      },
    ],
  },
  "mariana-silva": {
    slug: "mariana-silva",
    nome: "Mariana Silva",
    iniciais: "MS",
    cargo: "ALUNO",
    subtitulo: "3º Ano B — Ensino Médio",
    status: "Online",
    bio: "Estudante do 3º Ano B. Gosto de organizar resumos em PDF e mapas mentais de Física e Química para ajudar a turma.",
    nivelTitulo: "Nível 4 — Colaboradora de Estudos",
    nivelNumero: 4,
    xpAtual: 690,
    xpProximo: 1000,
    metricasAluno: {
      respostasAceitas: 11,
      duvidasResolvidas: 16,
      comunidadesAtivas: 4,
    },
    conquistas: [
      {
        id: "ms-c1",
        titulo: "Autora de Resumos",
        subtitulo: "Materiais mais baixados",
        estilo: "bg-emerald-50 border-emerald-200 text-emerald-700",
      },
      {
        id: "ms-c2",
        titulo: "Colega Solidária",
        subtitulo: "Ajudou na semana de provas",
        estilo: "bg-blue-50 border-blue-200 text-blue-700",
      },
    ],
    comunidadesParticipante: [
      {
        nome: "Física — 3º B",
        membros: 27,
        tipo: "Turma",
        cor: "bg-blue-50/70 border-blue-200/80",
      },
      {
        nome: "ENEM / Vestibular",
        membros: 210,
        tipo: "Temática",
        cor: "bg-emerald-50/70 border-emerald-200/80",
      },
    ],
  },
};

export function getPerfilPublicoBySlug(slug: string): PerfilPublicoData {
  const cleanSlug = decodeURIComponent(slug).toLowerCase();
  if (PERFIS_PUBLICOS_MOCK[cleanSlug]) {
    return PERFIS_PUBLICOS_MOCK[cleanSlug];
  }

  // Fallback amigável para qualquer outro autor clicado no Feed ou Fórum
  const nomeFormatado = cleanSlug
    .split("-")
    .filter(Boolean)
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
    .join(" ");

  const iniciais =
    nomeFormatado
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase() ?? "")
      .join("") || "CE";

  return {
    slug: cleanSlug,
    nome: nomeFormatado || "Membro da Comunidade",
    iniciais,
    cargo: "ALUNO",
    subtitulo: "2º Ano B — Ensino Médio",
    status: "Online",
    bio: "Estudante participante das comunidades de aprendizagem e fóruns colaborativos do CEPI Expansão.",
    nivelTitulo: "Nível 3 — Participante Ativo",
    nivelNumero: 3,
    xpAtual: 480,
    xpProximo: 1000,
    metricasAluno: {
      respostasAceitas: 6,
      duvidasResolvidas: 11,
      comunidadesAtivas: 4,
    },
    conquistas: [
      {
        id: "fb-1",
        titulo: "Participante Ativo",
        subtitulo: "Colabora nos fóruns do CEPI",
        estilo: "bg-emerald-50 border-emerald-200 text-emerald-700",
      },
      {
        id: "fb-2",
        titulo: "Colega Solidário",
        subtitulo: "Contribuições na comunidade",
        estilo: "bg-blue-50 border-blue-200 text-blue-700",
      },
    ],
    comunidadesParticipante: [
      {
        nome: "Matemática — 2º B",
        membros: 32,
        tipo: "Turma",
        cor: "bg-emerald-50/70 border-emerald-200/80",
      },
      {
        nome: "ENEM / Vestibular",
        membros: 210,
        tipo: "Temática",
        cor: "bg-blue-50/70 border-blue-200/80",
      },
    ],
  };
}
