"use client";

import React from "react";
import { useRole } from "../context/RoleContext";
import { useFeed } from "../context/FeedContext";
import { CreatePostBox } from "./feeds/CreatePostBox";
import { PostCard } from "./feeds/PostCard";
import {
  GraduationCap,
  BookOpen,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

export function Feed() {
  const { role } = useRole();
  const {
    posts,
    currentUser,
    addPost,
    likePost,
    addComment,
    likeComment,
    changeCommentClassification,
  } = useFeed();

  // Configurações contextuais por papel dentro da mesma rede social
  const roleConfig = {
    ALUNO: {
      tituloMural: "Mural Escolar • Visão do Aluno",
      subtitulo: "Conectado como Pedro Marques (Aluno) • 3º Ano B",
      icone: GraduationCap,
      placeholder: "Tirar uma dúvida, compartilhar anotações ou publicar para a escola...",
      allowedTipos: ["Dúvida", "Post", "Desafio/Revisão", "Material"] as const,
      badge: "Estudante",
    },
    PROFESSOR: {
      tituloMural: "Mural Escolar • Carlos Mendes (Professor de Física)",
      subtitulo: "Conectado como Carlos Mendes (Professor de Física)",
      icone: BookOpen,
      placeholder: "Publicar lista de exercícios, comunicado ou desafio para as turmas...",
      allowedTipos: ["Material", "Aviso", "Desafio/Revisão", "Post"] as const,
      badge: "Docente Autorizado",
    },
    PAI: {
      tituloMural: "Mural Escolar • Canal da Família",
      subtitulo: "Conectado como Roberto Marques (Responsável pelo Pedro)",
      icone: ShieldCheck,
      placeholder: "Tirar uma dúvida com a coordenação ou publicar algo...",
      allowedTipos: ["Post", "Dúvida"] as const,
      badge: "Família / Responsável",
    },
  }[role || "ALUNO"];

  const RoleIcon = roleConfig.icone;

  return (
    <div className="flex-1 space-y-6 w-full max-w-full overflow-x-hidden">
      {/* Barra de Contexto do Feed na Rede Social */}
      <div className="flex items-center justify-between px-1 text-xs text-content-secondary">
        <span className="font-semibold text-content-primary flex items-center gap-2">
          <RoleIcon className="w-4 h-4 text-brand" />
          <span>{roleConfig.tituloMural}</span>
        </span>

        <span className="text-[11px] bg-brand-soft text-brand-dark font-medium px-2.5 py-0.5 rounded-full flex items-center gap-1">
          {role === "PROFESSOR" && <Sparkles className="w-3 h-3 text-brand" />}
          {roleConfig.badge}
        </span>
      </div>

      {/* Caixa de Criação de Post Unificada (Publica com a identidade do perfil ativo) */}
      <CreatePostBox
        currentUser={currentUser}
        onPublish={addPost}
        placeholder={roleConfig.placeholder}
        allowedTipos={[...roleConfig.allowedTipos]}
      />

      {/* Linha do Tempo Unificada da Rede Social (Mesmos posts e comentários para todos os papéis) */}
      <div className="space-y-4">
        {posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            currentUser={currentUser}
            onLikePost={likePost}
            onAddComment={addComment}
            onLikeComment={likeComment}
            onChangeCommentClassification={changeCommentClassification}
          />
        ))}
      </div>
    </div>
  );
}
