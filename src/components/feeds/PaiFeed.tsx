"use client";

import React, { useState } from "react";
import { CreatePostBox } from "./CreatePostBox";
import { PostCard } from "./PostCard";
import {
  Post,
  Comment,
  CommentClassification,
} from "./types";
import { ShieldCheck, HeartHandshake } from "lucide-react";

const INITIAL_PAI_POSTS: Post[] = [
  {
    id: "pai-1",
    autor: "Coordenação Pedagógica",
    papel: "Coordenação",
    tempo: "há 3h",
    tipo: "Comunicado",
    turma: "Ensino Médio",
    conteudo:
      "Senhores pais e responsáveis, convocamos a todos para a nossa 3ª Reunião Bimestral de Pais e Mestres, que ocorrerá no próximo sábado das 08h30 às 12h00. No anexo abaixo constam os horários individuais com os professores de cada componente curricular.",
    documento: {
      name: "Pauta_e_Horarios_Reuniao_Pais.pdf",
      size: "680 KB",
      type: "pdf",
    },
    curtidas: 32,
    curtidoPorMim: true,
    comentarios: [
      {
        id: "cpai-1",
        autor: "Mariana Costa (Mãe do Pedro)",
        papel: "Responsável",
        tempo: "há 2h",
        conteudo:
          "Boa tarde! Os atendimentos individuais serão por ordem de chegada ou agendamento prévio com a secretaria?",
        curtidas: 6,
        curtidoPorMim: false,
        classificacao: "Dúvida",
      },
      {
        id: "cpai-2",
        autor: "Coordenação Pedagógica",
        papel: "Coordenação",
        tempo: "há 1h",
        conteudo:
          "Olá, Mariana! Conforme detalhado na página 2 do anexo, os horários com os professores titulares já foram pré-distribuídos em blocos de 15 minutos para evitar filas.",
        curtidas: 11,
        curtidoPorMim: true,
        classificacao: "Explicação",
      },
    ],
  },
  {
    id: "pai-2",
    autor: "Orientação Educacional (SOE)",
    papel: "Coordenação",
    tempo: "há 6h",
    tipo: "Aviso",
    turma: "3º Ano - Reta Final",
    conteudo:
      "Prezadas famílias, preparamos uma cartilha especial com orientações práticas para apoiar a saúde emocional e a rotina de descanso dos estudantes durante os últimos meses que antecedem as provas do ENEM e vestibulares.",
    documento: {
      name: "Cartilha_Apoio_Familiar_Vestibulares.pdf",
      size: "1.1 MB",
      type: "pdf",
    },
    curtidas: 45,
    curtidoPorMim: false,
    comentarios: [
      {
        id: "cpai-3",
        autor: "Roberto Marques (Pai do Pedro)",
        papel: "Responsável",
        tempo: "há 4h",
        conteudo:
          "Excelente iniciativa do colégio! Esse suporte psicológico faz toda a diferença para os jovens nessa fase de tanta pressão.",
        curtidas: 8,
        curtidoPorMim: true,
        classificacao: "Destaque",
      },
    ],
  },
  {
    id: "pai-3",
    autor: "Secretaria Escolar",
    papel: "Coordenação",
    tempo: "ontem",
    tipo: "Comunicado",
    turma: "Atividade Extracurricular",
    conteudo:
      "Informamos que as inscrições para a visita técnica ao Museu da Gente Sergipana estão abertas. Os responsáveis devem assinar o termo de autorização abaixo e enviá-lo digitalizado ou impresso até quinta-feira.",
    documento: {
      name: "Termo_Autorizacao_Passeio_Cultural.pdf",
      size: "290 KB",
      type: "pdf",
    },
    curtidas: 18,
    curtidoPorMim: false,
    comentarios: [],
  },
];

export function PaiFeed() {
  const [posts, setPosts] = useState<Post[]>(INITIAL_PAI_POSTS);

  const currentUser = {
    nome: "Roberto Marques",
    papel: "Responsável" as const,
  };

  const handlePublishPost = (
    newPostData: Omit<Post, "id" | "tempo" | "curtidas" | "comentarios">
  ) => {
    const newPost: Post = {
      ...newPostData,
      id: `pai-post-${Date.now()}`,
      tempo: "agora mesmo",
      curtidas: 0,
      curtidoPorMim: false,
      comentarios: [],
      turma: "Canal da Família",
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
      id: `cpai-${Date.now()}`,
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
      {/* Banner de Identificação da Visão da Família */}
      <div className="flex items-center justify-between px-1 text-xs text-content-secondary">
        <span className="font-semibold text-content-primary flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-brand" />
          Portal da Família • Comunicados & Acompanhamento
        </span>
        <span className="text-[11px] bg-brand-soft text-brand-dark font-medium px-2 py-0.5 rounded-full flex items-center gap-1">
          <HeartHandshake className="w-3 h-3" />
          2 Alunos Vinculados
        </span>
      </div>

      {/* Caixa de Criação de Post do Responsável */}
      <CreatePostBox
        currentUser={currentUser}
        onPublish={handlePublishPost}
        placeholder="Tirar uma dúvida com a coordenação ou publicar algo..."
        allowedTipos={["Post", "Dúvida"]}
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

