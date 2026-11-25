"use client";

import React, { useState } from "react";
import { CreatePostBox } from "./CreatePostBox";
import { PostCard } from "./PostCard";
import {
  Post,
  Comment,
  CommentClassification,
} from "./types";
import { Sparkles, BookOpen } from "lucide-react";

const INITIAL_ALUNO_POSTS: Post[] = [
  {
    id: "1",
    autor: "Prof. Carlos Mendes",
    papel: "Professor",
    tempo: "há 45min",
    tipo: "Desafio/Revisão",
    turma: "Física Geral",
    conteudo:
      "Vamos colocar as mentes pra funcionar? 🔥 DESAFIO NÍVEL MÉDIO: CINEMÁTICA 🔥\nResolvam a questão do anexo abaixo e postem suas soluções nos comentários! Quem postar a resolução correta passo a passo ganha destaque no mural semanal!",
    documento: {
      name: "desafio_cinematica_exercicio.pdf",
      size: "340 KB",
      type: "pdf",
    },
    curtidas: 14,
    curtidoPorMim: false,
    comentarios: [
      {
        id: "c-101",
        autor: "Lucas Rocha",
        papel: "Aluno",
        tempo: "há 30min",
        conteudo:
          "Prof., usei Torricelli considerando aceleração constante de 2 m/s² e encontrei a velocidade final de 20 m/s. Está no caminho?",
        curtidas: 4,
        curtidoPorMim: false,
        classificacao: "Dúvida",
      },
      {
        id: "c-102",
        autor: "Prof. Carlos Mendes",
        papel: "Professor",
        tempo: "há 20min",
        conteudo:
          "Exato, Lucas! Como a aceleração é constante e o enunciado não forneceu o tempo, a Equação de Torricelli (v² = v₀² + 2aΔs) é o melhor caminho! Parabéns!",
        curtidas: 8,
        curtidoPorMim: true,
        classificacao: "Solução",
      },
    ],
  },
  {
    id: "2",
    autor: "Willian Ribeiro",
    papel: "Aluno",
    avatarText: "WR",
    tempo: "há 1h",
    tipo: "Dúvida",
    turma: "3º Ano B",
    conteudo:
      "Pessoal, alguém consegue me explicar a diferença prática entre MRU e MRUV na interpretação dos gráficos velocidade x tempo? Sempre me confundo quando a reta é inclinada.",
    curtidas: 5,
    curtidoPorMim: true,
    comentarios: [
      {
        id: "c-201",
        autor: "Mariana Silva",
        papel: "Aluno",
        tempo: "há 40min",
        conteudo:
          "No MRU a velocidade é constante, então a reta é horizontal no gráfico v x t. Já no MRUV, como existe aceleração constante, a reta é inclinada (função do 1º grau v = v₀ + at)! Segue um resumo que fiz no caderno:",
        curtidas: 7,
        curtidoPorMim: false,
        classificacao: "Explicação",
        documento: {
          name: "resumo_graficos_cinematica.pdf",
          size: "420 KB",
          type: "pdf",
        },
      },
    ],
  },
  {
    id: "3",
    autor: "Coordenação Pedagógica",
    papel: "Coordenação",
    tempo: "há 5h",
    tipo: "Aviso",
    conteudo:
      "🏆 GINCANA ESCOLAR CEPI 2026 — Inscrições abertas!\nForme sua equipe com até 8 alunos de qualquer turma do Ensino Médio. Consulte o regulamento completo no documento anexo e entregue a ficha até sexta-feira.",
    documento: {
      name: "regulamento_gincana_2026.pdf",
      size: "1.2 MB",
      type: "pdf",
    },
    curtidas: 28,
    curtidoPorMim: false,
    comentarios: [],
  },
];

export function AlunoFeed() {
  const [posts, setPosts] = useState<Post[]>(INITIAL_ALUNO_POSTS);

  const currentUser = {
    nome: "Pedro Marques",
    papel: "Aluno" as const,
  };

  // Publicar novo post
  const handlePublishPost = (
    newPostData: Omit<Post, "id" | "tempo" | "curtidas" | "comentarios">
  ) => {
    const newPost: Post = {
      ...newPostData,
      id: `post-${Date.now()}`,
      tempo: "agora mesmo",
      curtidas: 0,
      curtidoPorMim: false,
      comentarios: [],
      turma: "3º Ano B",
    };

    setPosts([newPost, ...posts]);
  };

  // Curtir Post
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

  // Postar Comentário
  const handleAddComment = (
    postId: string,
    commentData: Omit<Comment, "id" | "tempo" | "curtidas">
  ) => {
    const newComment: Comment = {
      ...commentData,
      id: `c-${Date.now()}`,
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

  // Função de curtir os comentários e aparecer na tela (Com animação de contagem de curtidas e coloração de botão)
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

  // Função para alterar a classificação do comentário (Dúvida, Solução, Explicação, etc.) e atualizar o estado do post correspondente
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
      {/* Banner de Identificação da Visão do Aluno */}
      <div className="flex items-center justify-between px-1 text-xs text-content-secondary">
        <span className="font-semibold text-content-primary flex items-center gap-1.5">
          <BookOpen className="w-4 h-4 text-brand" />
          Mural dos Alunos • Fórum & Dúvidas
        </span>
        <span className="text-[11px] bg-brand-soft text-brand-dark font-medium px-2 py-0.5 rounded-full">
          3º Ano do Ensino Médio
        </span>
      </div>

      {/* Caixa de Criação de Post */}
      <CreatePostBox
        currentUser={currentUser}
        onPublish={handlePublishPost}
        placeholder="Tire uma dúvida, compartilhe anotações ou publique no fórum..."
        allowedTipos={["Dúvida", "Post", "Desafio/Revisão", "Material"]}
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
