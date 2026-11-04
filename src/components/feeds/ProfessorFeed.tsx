"use client";

import React, { useState } from "react";
import { CreatePostBox } from "./CreatePostBox";
import { PostCard } from "./PostCard";
import {
  Post,
  Comment,
  CommentClassification,
} from "./types";
import { GraduationCap, Users } from "lucide-react";

const INITIAL_PROFESSOR_POSTS: Post[] = [
  {
    id: "prof-1",
    autor: "Prof. Carlos Mendes",
    papel: "Professor",
    tempo: "há 2h",
    tipo: "Material",
    turma: "Física • 3º Ano A & B",
    conteudo:
      "Prezados alunos, disponibilizo abaixo a Lista de Exercícios #03 referente ao conteúdo de Termodinâmica e Máquinas Térmicas. Lembrem-se de focar na interpretação dos ciclos p x V e no Teorema de Carnot.",
    documento: {
      name: "Lista_03_Termodinamica_Carnot.pdf",
      size: "820 KB",
      type: "pdf",
    },
    curtidas: 19,
    curtidoPorMim: true,
    comentarios: [
      {
        id: "cp-1",
        autor: "Pedro Marques",
        papel: "Aluno",
        tempo: "há 1h",
        conteudo:
          "Professor, a questão 7 pede o rendimento máximo teórico. Devemos considerar a fórmula de Carnot (1 - T_fria/T_quente) com temperaturas obrigatoriamente em Kelvin?",
        curtidas: 5,
        curtidoPorMim: true,
        classificacao: "Dúvida",
      },
      {
        id: "cp-2",
        autor: "Prof. Carlos Mendes",
        papel: "Professor",
        tempo: "há 45min",
        conteudo:
          "Exatamente, Pedro! Em todas as relações termodinâmicas que envolvem cálculo de rendimento ou energia interna, a conversão para a escala Kelvin (T(K) = T(°C) + 273) é obrigatória.",
        curtidas: 9,
        curtidoPorMim: true,
        classificacao: "Solução",
      },
    ],
  },
  {
    id: "prof-2",
    autor: "Profa. Renata Vasconcelos",
    papel: "Professor",
    tempo: "há 4h",
    tipo: "Aviso",
    turma: "Biologia Celular",
    conteudo:
      "Atenção turmas do 3º ano: nesta quinta-feira teremos aula prática no Laboratório de Ciências sobre Divisão Celular (Mitose e Meiose). O uso de jaleco branco de manga longa é estritamente obrigatório.",
    documento: {
      name: "Roteiro_Pratico_Mitose_Meiose.pdf",
      size: "540 KB",
      type: "pdf",
    },
    curtidas: 24,
    curtidoPorMim: false,
    comentarios: [
      {
        id: "cp-3",
        autor: "Gabriel Souza",
        papel: "Aluno",
        tempo: "há 3h",
        conteudo:
          "Profa., podemos levar os esquemas desenhados no relatório previamente?",
        curtidas: 2,
        curtidoPorMim: false,
        classificacao: "Dúvida",
      },
    ],
  },
  {
    id: "prof-3",
    autor: "Coordenação Pedagógica",
    papel: "Coordenação",
    tempo: "ontem",
    tipo: "Comunicado",
    turma: "Corpo Docente",
    conteudo:
      "Prezados docentes, o prazo final para lançamento dos relatórios parciais de rendimento e assiduidade do 3º bimestre encerra-se na próxima segunda-feira. Segue o manual atualizado do sistema acadêmico.",
    documento: {
      name: "Manual_Lancamento_Notas_CEPI_2026.pdf",
      size: "1.4 MB",
      type: "pdf",
    },
    curtidas: 12,
    curtidoPorMim: false,
    comentarios: [],
  },
];

export function ProfessorFeed() {
  const [posts, setPosts] = useState<Post[]>(INITIAL_PROFESSOR_POSTS);

  const currentUser = {
    nome: "Prof. Carlos Mendes",
    papel: "Professor" as const,
  };

  const handlePublishPost = (
    newPostData: Omit<Post, "id" | "tempo" | "curtidas" | "comentarios">
  ) => {
    const newPost: Post = {
      ...newPostData,
      id: `prof-post-${Date.now()}`,
      tempo: "agora mesmo",
      curtidas: 0,
      curtidoPorMim: false,
      comentarios: [],
      turma: "Minhas Turmas (Física)",
    };

    setPosts([newPost, ...posts]);
  };

  const handleLikePost = (postId: string) => {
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

  const handleAddComment = (
    postId: string,
    commentData: Omit<Comment, "id" | "tempo" | "curtidas">
  ) => {
    const newComment: Comment = {
      ...commentData,
      id: `cp-${Date.now()}`,
      tempo: "agora mesmo",
      curtidas: 0,
      curtidoPorMim: false,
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

  const handleLikeComment = (postId: string, commentId: string) => {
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

  const handleChangeCommentClassification = (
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
    <div className="flex-1 space-y-6 max-w-2xl mx-auto w-full">
      {/* Banner de Identificação da Visão do Docente */}
      <div className="flex items-center justify-between px-1 text-xs text-content-secondary">
        <span className="font-semibold text-content-primary flex items-center gap-1.5">
          <GraduationCap className="w-4 h-4 text-brand" />
          Painel Docente • Gestão de Turmas & Materiais
        </span>
        <span className="text-[11px] bg-brand-soft text-brand-dark font-medium px-2 py-0.5 rounded-full flex items-center gap-1">
          <Users className="w-3 h-3" />
          3 Turmas Ativas
        </span>
      </div>

      {/* Caixa de Criação de Post do Professor */}
      <CreatePostBox
        currentUser={currentUser}
        onPublish={handlePublishPost}
        placeholder="Publicar lista de exercícios, comunicado ou material didático para as turmas..."
        allowedTipos={["Material", "Aviso", "Desafio/Revisão", "Post"]}
      />

      {/* Lista de Publicações */}
      <div className="space-y-4">
        {posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            currentUser={currentUser}
            onLikePost={handleLikePost}
            onAddComment={handleAddComment}
            onLikeComment={handleLikeComment}
            onChangeCommentClassification={handleChangeCommentClassification}
          />
        ))}
      </div>
    </div>
  );
}

