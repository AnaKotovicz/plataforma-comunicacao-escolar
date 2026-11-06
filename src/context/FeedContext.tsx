"use client";

import React, { createContext, useContext, useState } from "react";
import {
  Post,
  Comment,
  CommentClassification,
} from "../components/feeds/types";
import { useRole } from "./RoleContext";

export interface CurrentUser {
  nome: string;
  papel: "Aluno" | "Professor" | "Responsável" | "Coordenação";
  avatarText: string;
}

interface FeedContextType {
  posts: Post[];
  currentUser: CurrentUser;
  addPost: (
    newPostData: Omit<Post, "id" | "tempo" | "curtidas" | "comentarios">
  ) => void;
  likePost: (postId: string) => void;
  addComment: (
    postId: string,
    commentData: Omit<Comment, "id" | "tempo" | "curtidas">
  ) => void;
  likeComment: (postId: string, commentId: string) => void;
  changeCommentClassification: (
    postId: string,
    commentId: string,
    newClassificacao: CommentClassification
  ) => void;
}

const INITIAL_SHARED_POSTS: Post[] = [
  {
    id: "post-1",
    autor: "Prof. Carlos Mendes",
    papel: "Professor",
    avatarText: "CM",
    tempo: "há 45min",
    tipo: "Desafio/Revisão",
    turma: "Física Geral • 3º Ano",
    conteudo:
      "Vamos colocar as mentes pra funcionar? 🔥 DESAFIO NÍVEL MÉDIO: CINEMÁTICA 🔥\nResolvam a questão do anexo abaixo e postem suas resoluções aqui nos comentários! Quem apresentar a dedução passo a passo correta terá a resposta marcada como Solução Oficial!",
    documento: {
      name: "desafio_cinematica_exercicio.pdf",
      size: "340 KB",
      type: "pdf",
    },
    curtidas: 18,
    curtidoPorMim: false,
    comentarios: [
      {
        id: "c-101",
        autor: "Pedro Marques",
        papel: "Aluno",
        avatarText: "PM",
        tempo: "há 30min",
        conteudo:
          "Professor, usei Torricelli considerando aceleração constante de 2 m/s² e encontrei a velocidade final de 20 m/s. Está no caminho?",
        curtidas: 5,
        curtidoPorMim: false,
        classificacao: "Dúvida",
      },
      {
        id: "c-102",
        autor: "Prof. Carlos Mendes",
        papel: "Professor",
        avatarText: "CM",
        tempo: "há 20min",
        conteudo:
          "Exato, Pedro! Como o enunciado não forneceu o intervalo de tempo, a Equação de Torricelli (v² = v₀² + 2aΔs) é o método mais direto e elegante. Parabéns!",
        curtidas: 10,
        curtidoPorMim: true,
        classificacao: "Solução",
      },
      {
        id: "c-103",
        autor: "Roberto Marques (Pai)",
        papel: "Responsável",
        avatarText: "RM",
        tempo: "há 10min",
        conteudo:
          "Muito bom ver esse canal de resolução rápida e incentivo entre docentes e alunos!",
        curtidas: 4,
        curtidoPorMim: false,
        classificacao: "Destaque",
      },
    ],
  },
  {
    id: "post-2",
    autor: "Pedro Marques",
    papel: "Aluno",
    avatarText: "PM",
    tempo: "há 1h",
    tipo: "Dúvida",
    turma: "3º Ano B",
    conteudo:
      "Pessoal, alguém consegue me explicar a diferença prática entre MRU e MRUV na interpretação dos gráficos velocidade x tempo? Sempre me confundo quando a reta é inclinada.",
    curtidas: 8,
    curtidoPorMim: true,
    comentarios: [
      {
        id: "c-201",
        autor: "Mariana Silva",
        papel: "Aluno",
        avatarText: "MS",
        tempo: "há 40min",
        conteudo:
          "No MRU a velocidade é constante (reta horizontal no gráfico v x t). No MRUV, como a aceleração é constante e não nula, a reta é inclinada (função do 1º grau v = v₀ + at). Segue meu resumo em anexo:",
        curtidas: 9,
        curtidoPorMim: false,
        classificacao: "Explicação",
        documento: {
          name: "resumo_graficos_cinematica.pdf",
          size: "420 KB",
          type: "pdf",
        },
      },
      {
        id: "c-202",
        autor: "Prof. Carlos Mendes",
        papel: "Professor",
        avatarText: "CM",
        tempo: "há 25min",
        conteudo:
          "Excelente síntese, Mariana! Vale lembrar também que a área sob o gráfico v x t é sempre numericamente igual ao deslocamento escalar (Δs).",
        curtidas: 12,
        curtidoPorMim: true,
        classificacao: "Solução",
      },
    ],
  },
  {
    id: "post-3",
    autor: "Coordenação Pedagógica",
    papel: "Coordenação",
    avatarText: "CP",
    tempo: "há 3h",
    tipo: "Comunicado",
    turma: "Comunidade Escolar",
    conteudo:
      "Senhores pais, responsáveis, professores e estudantes:\nConvocamos a comunidade para a nossa 3ª Reunião de Acompanhamento Pedagógico deste sábado, das 08h30 às 12h00. O cronograma de atendimento individual por componente curricular está disponível no anexo.",
    documento: {
      name: "Cronograma_Reuniao_Pais_Mestres_2026.pdf",
      size: "680 KB",
      type: "pdf",
    },
    curtidas: 41,
    curtidoPorMim: true,
    comentarios: [
      {
        id: "c-301",
        autor: "Mariana Costa",
        papel: "Responsável",
        avatarText: "MC",
        tempo: "há 2h",
        conteudo:
          "Bom dia! Os atendimentos com os professores das disciplinas de exatas serão por ordem de chegada?",
        curtidas: 4,
        curtidoPorMim: false,
        classificacao: "Dúvida",
      },
      {
        id: "c-302",
        autor: "Coordenação Pedagógica",
        papel: "Coordenação",
        avatarText: "CP",
        tempo: "há 1h",
        conteudo:
          "Olá, Mariana! Conforme detalhado no anexo, cada responsável tem um intervalo de 15 minutos pré-agendado por aluno para evitar esperas.",
        curtidas: 8,
        curtidoPorMim: false,
        classificacao: "Explicação",
      },
    ],
  },
  {
    id: "post-4",
    autor: "Profa. Renata Vasconcelos",
    papel: "Professor",
    avatarText: "RV",
    tempo: "há 5h",
    tipo: "Aviso",
    turma: "Biologia Celular • 3º Ano",
    conteudo:
      "Atenção turmas do 3º ano: nesta quinta-feira teremos aula prática no Laboratório de Ciências sobre Mitose e Meiose. O uso de jaleco branco de manga longa é obrigatório para entrada no laboratório.",
    documento: {
      name: "Roteiro_Pratico_Mitose_Meiose.pdf",
      size: "540 KB",
      type: "pdf",
    },
    curtidas: 26,
    curtidoPorMim: false,
    comentarios: [
      {
        id: "c-401",
        autor: "Lucas Rocha",
        papel: "Aluno",
        avatarText: "LR",
        tempo: "há 4h",
        conteudo:
          "Profa., podemos levar os esquemas já pré-desenhados no caderno de campo?",
        curtidas: 3,
        curtidoPorMim: false,
        classificacao: "Dúvida",
      },
    ],
  },
];

const FeedContext = createContext<FeedContextType | undefined>(undefined);

export function FeedProvider({ children }: { children: React.ReactNode }) {
  const { role } = useRole();
  const [posts, setPosts] = useState<Post[]>(INITIAL_SHARED_POSTS);

  // Mapeamento dinâmico da identidade conforme a visão selecionada
  const currentUser: CurrentUser =
    role === "ALUNO"
      ? { nome: "Pedro Marques", papel: "Aluno", avatarText: "PM" }
      : role === "PROFESSOR"
      ? { nome: "Prof. Carlos Mendes", papel: "Professor", avatarText: "CM" }
      : { nome: "Roberto Marques (Pai)", papel: "Responsável", avatarText: "RM" };

  const addPost = (
    newPostData: Omit<Post, "id" | "tempo" | "curtidas" | "comentarios">
  ) => {
    const newPost: Post = {
      ...newPostData,
      id: `post-${Date.now()}`,
      tempo: "agora mesmo",
      curtidas: 0,
      curtidoPorMim: false,
      comentarios: [],
      turma:
        role === "ALUNO"
          ? "3º Ano B"
          : role === "PROFESSOR"
          ? "Docente • Turmas de Física"
          : "Canal da Família",
    };

    setPosts((prev) => [newPost, ...prev]);
  };

  const likePost = (postId: string) => {
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id === postId) {
          const isLiked = p.curtidoPorMim;
          return {
            ...p,
            curtidoPorMim: !isLiked,
            curtidas: isLiked ? p.curtidas - 1 : p.curtidas + 1,
          };
        }
        return p;
      })
    );
  };

  const addComment = (
    postId: string,
    commentData: Omit<Comment, "id" | "tempo" | "curtidas">
  ) => {
    const newComment: Comment = {
      ...commentData,
      id: `comment-${Date.now()}`,
      tempo: "agora mesmo",
      curtidas: 0,
      curtidoPorMim: false,
      avatarText: currentUser.avatarText,
    };

    setPosts((prev) =>
      prev.map((p) => {
        if (p.id === postId) {
          return {
            ...p,
            comentarios: [...p.comentarios, newComment],
          };
        }
        return p;
      })
    );
  };

  const likeComment = (postId: string, commentId: string) => {
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id === postId) {
          return {
            ...p,
            comentarios: p.comentarios.map((c) => {
              if (c.id === commentId) {
                const isLiked = c.curtidoPorMim;
                return {
                  ...c,
                  curtidoPorMim: !isLiked,
                  curtidas: isLiked ? c.curtidas - 1 : c.curtidas + 1,
                };
              }
              return c;
            }),
          };
        }
        return p;
      })
    );
  };

  const changeCommentClassification = (
    postId: string,
    commentId: string,
    newClassificacao: CommentClassification
  ) => {
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id === postId) {
          return {
            ...p,
            comentarios: p.comentarios.map((c) => {
              if (c.id === commentId) {
                return {
                  ...c,
                  classificacao: newClassificacao,
                };
              }
              return c;
            }),
          };
        }
        return p;
      })
    );
  };

  return (
    <FeedContext.Provider
      value={{
        posts,
        currentUser,
        addPost,
        likePost,
        addComment,
        likeComment,
        changeCommentClassification,
      }}
    >
      {children}
    </FeedContext.Provider>
  );
}

export function useFeed() {
  const context = useContext(FeedContext);
  if (!context) {
    throw new Error("useFeed deve ser usado dentro de um FeedProvider");
  }
  return context;
}

