"use client";

import React, { useState, useRef } from "react";
import {
  ThumbsUp,
  MessageSquare,
  Paperclip,
  FileText,
  X,
  Send,
  ChevronDown,
  Check,
  CheckCircle2,
  Filter,
  Download,
  Award,
  Sparkles,
} from "lucide-react";
import {
  Post,
  Comment,
  DocumentAttachment,
  CommentClassification,
} from "./types";

interface PostCardProps {
  post: Post;
  currentUser: {
    nome: string;
    papel: "Aluno" | "Professor" | "Responsável" | "Coordenação";
  };
  onLikePost: (postId: string) => void;
  onAddComment: (
    postId: string,
    comment: Omit<Comment, "id" | "tempo" | "curtidas">
  ) => void;
  onLikeComment: (postId: string, commentId: string) => void;
  onChangeCommentClassification: (
    postId: string,
    commentId: string,
    newClassificacao: CommentClassification
  ) => void;
}

export function PostCard({
  post,
  currentUser,
  onLikePost,
  onAddComment,
  onLikeComment,
  onChangeCommentClassification,
}: PostCardProps) {
  const [isCommentsOpen, setIsCommentsOpen] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [commentClassification, setCommentClassification] =
    useState<CommentClassification>("Geral");
  const [isClassificationDropdownOpen, setIsClassificationDropdownOpen] =
    useState(false);
  const [commentAttachment, setCommentAttachment] =
    useState<DocumentAttachment | null>(null);

  // Filtro/Ordenação de comentários
  const [commentFilter, setCommentFilter] = useState<"recentes" | "curtidos" | "solucoes">("recentes");
  const [editingClassificationCommentId, setEditingClassificationCommentId] =
    useState<string | null>(null);

  const commentFileInputRef = useRef<HTMLInputElement>(null);

  const getTagStyle = (tipo: Post["tipo"]) => {
    switch (tipo) {
      case "Desafio/Revisão":
        return "border-emerald-400 text-emerald-700 bg-emerald-50";
      case "Aviso":
      case "Comunicado":
        return "border-amber-400 text-amber-700 bg-amber-50";
      case "Material":
        return "border-blue-400 text-blue-700 bg-blue-50";
      case "Dúvida":
        return "border-purple-400 text-purple-700 bg-purple-50";
      default:
        return "border-slate-200 text-slate-700 bg-slate-50";
    }
  };

  const getCommentBadgeStyle = (classification?: CommentClassification) => {
    switch (classification) {
      case "Solução":
        return "border-emerald-500 text-emerald-700 bg-emerald-50 font-semibold";
      case "Explicação":
        return "border-blue-400 text-blue-700 bg-blue-50 font-medium";
      case "Dúvida":
        return "border-amber-400 text-amber-700 bg-amber-50 font-medium";
      case "Destaque":
        return "border-purple-400 text-purple-700 bg-purple-50 font-semibold";
      default:
        return "border-surface-border text-content-secondary bg-surface-subtle font-medium";
    }
  };

  const handleCommentFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const sizeInKB = file.size / 1024;
    const formattedSize =
      sizeInKB > 1024
        ? `${(sizeInKB / 1024).toFixed(1)} MB`
        : `${Math.round(sizeInKB)} KB`;

    const ext = file.name.split(".").pop() || "doc";

    setCommentAttachment({
      name: file.name,
      size: formattedSize,
      type: ext.toLowerCase(),
      url: URL.createObjectURL(file),
    });

    e.target.value = "";
  };

  const handlePostComment = () => {
    if (!commentText.trim() && !commentAttachment) return;

    onAddComment(post.id, {
      autor: currentUser.nome,
      papel: currentUser.papel,
      conteudo: commentText.trim(),
      classificacao: commentClassification,
      documento: commentAttachment || undefined,
    });

    setCommentText("");
    setCommentAttachment(null);
    setCommentClassification("Geral");
    setIsClassificationDropdownOpen(false);
  };

  // Filtragem/Ordenação dos comentários
  const sortedComments = [...post.comentarios]
    .filter((c) => {
      if (commentFilter === "solucoes") {
        return c.classificacao === "Solução";
      }
      return true;
    })
    .sort((a, b) => {
      if (commentFilter === "curtidos") {
        return b.curtidas - a.curtidas;
      }
      return 0; // mantém a ordem por padrão
    });

  const availableClassifications: CommentClassification[] = [
    "Geral",
    "Solução",
    "Explicação",
    "Dúvida",
    "Destaque",
  ];

  return (
    <article className="bg-surface-card p-5 rounded-2xl border border-surface-border shadow-card space-y-4 transition-all">
      {/* Header do Post */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-brand-soft text-brand-dark border border-brand/20 flex items-center justify-center font-bold text-xs shrink-0 shadow-xs">
            {post.avatarText || post.autor.charAt(0)}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-xs font-bold text-content-primary">
                {post.autor}
              </h4>
              <span className="text-[10px] font-semibold text-content-secondary bg-surface-subtle px-1.5 py-0.5 rounded border border-surface-border">
                {post.papel}
              </span>
            </div>
            <p className="text-[11px] text-content-secondary mt-0.5">
              {post.tipo} • {post.tempo}
              {post.turma && ` • ${post.turma}`}
            </p>
          </div>
        </div>

        {/* Tag do Tipo de Post */}
        <span
          className={`text-[10px] font-bold px-3 py-1 rounded-full border shrink-0 ${getTagStyle(
            post.tipo
          )}`}
        >
          {post.tipo}
        </span>
      </div>

      {/* Conteúdo em Texto */}
      <p className="text-xs text-content-primary leading-relaxed font-normal whitespace-pre-line">
        {post.conteudo}
      </p>

      {/* Imagem do Post (se existir) */}
      {post.imagem && (
        <div className="rounded-xl overflow-hidden border border-surface-border">
          <img
            src={post.imagem}
            alt="Anexo do post"
            className="w-full h-auto object-cover max-h-64"
          />
        </div>
      )}

      {/* Documento Anexo do Post (se existir) */}
      {post.documento && (
        <div className="flex items-center justify-between p-3 rounded-xl bg-surface-subtle border border-surface-border hover:border-brand/40 transition-colors">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-brand-soft text-brand-dark flex items-center justify-center shrink-0">
              <FileText className="w-4 h-4 stroke-[2]" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-content-primary truncate">
                {post.documento.name}
              </p>
              <p className="text-[10px] text-content-secondary">
                Documento anexado • {post.documento.size}
              </p>
            </div>
          </div>

          <a
            href={post.documento.url || "#"}
            download={post.documento.name}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-brand hover:text-brand-dark hover:bg-surface-card rounded-lg border border-surface-border transition-colors shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Baixar</span>
          </a>
        </div>
      )}

      {/* Barra de Ações: Curtir e Comentar */}
      <div className="pt-3 border-t border-surface-border flex items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          {/* Botão Curtir Post */}
          <button
            type="button"
            onClick={() => onLikePost(post.id)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border transition-all ${
              post.curtidoPorMim
                ? "border-brand bg-brand-soft/60 text-brand-dark font-bold shadow-xs"
                : "border-surface-border text-content-secondary hover:bg-surface-subtle hover:text-content-primary font-medium"
            }`}
          >
            <ThumbsUp
              className={`w-3.5 h-3.5 ${
                post.curtidoPorMim ? "fill-brand text-brand" : ""
              }`}
            />
            <span>Curtir ({post.curtidas})</span>
          </button>

          {/* Botão Abrir Comentários */}
          <button
            type="button"
            onClick={() => setIsCommentsOpen(!isCommentsOpen)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border transition-all ${
              isCommentsOpen
                ? "border-brand text-brand font-semibold bg-surface-subtle"
                : "border-surface-border text-content-secondary hover:bg-surface-subtle hover:text-content-primary font-medium"
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>
              Comentários ({post.comentarios.length})
            </span>
          </button>
        </div>

        {/* Indicador de Respostas com Solução */}
        {post.comentarios.some((c) => c.classificacao === "Solução") && (
          <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            Solução aprovada
          </span>
        )}
      </div>

      {/* ============================================================== */}
      {/* SEÇÃO EXPANSÍVEL DE COMENTÁRIOS                                */}
      {/* ============================================================== */}
      {isCommentsOpen && (
        <div className="pt-4 border-t border-surface-border space-y-4">
          
          {/* Box para Postar Comentário */}
          <div className="bg-surface-subtle p-3.5 rounded-xl border border-surface-border space-y-3">
            <div className="flex items-center justify-between text-xs font-semibold text-content-primary">
              <span>Deixar um comentário / resposta</span>
              
              {/* Seletor "Classificar Comentário" antes de enviar */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() =>
                    setIsClassificationDropdownOpen(!isClassificationDropdownOpen)
                  }
                  className="flex items-center gap-1.5 text-[11px] font-medium border border-surface-border px-2.5 py-1 rounded-lg bg-surface-card hover:bg-surface-subtle text-content-primary transition-colors"
                >
                  <span className="text-content-secondary">Classificar:</span>
                  <span className="font-semibold text-brand">
                    {commentClassification}
                  </span>
                  <ChevronDown className="w-3 h-3 text-content-secondary" />
                </button>

                {isClassificationDropdownOpen && (
                  <div className="absolute right-0 top-full mt-1 w-36 bg-surface-card border border-surface-border shadow-floating rounded-xl py-1 z-20">
                    <div className="text-[10px] font-bold text-content-disabled uppercase px-2.5 py-1">
                      Tipo de Resposta
                    </div>
                    {availableClassifications.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => {
                          setCommentClassification(item);
                          setIsClassificationDropdownOpen(false);
                        }}
                        className={`w-full text-left px-2.5 py-1.5 text-xs transition-colors flex items-center justify-between ${
                          commentClassification === item
                            ? "bg-brand-soft text-brand-dark font-semibold"
                            : "text-content-primary hover:bg-surface-subtle"
                        }`}
                      >
                        <span>{item}</span>
                        {commentClassification === item && (
                          <Check className="w-3 h-3 text-brand" />
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Input de Texto do Comentário */}
            <textarea
              rows={2}
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder={`Escreva sua contribuição como ${currentUser.nome}...`}
              className="w-full bg-surface-card border border-surface-border text-xs text-content-primary p-3 rounded-xl placeholder:text-content-disabled focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand resize-none transition-all"
            />

            {/* Prévia do Anexo no Comentário */}
            {commentAttachment && (
              <div className="flex items-center justify-between p-2 bg-surface-card border border-brand/30 rounded-lg">
                <div className="flex items-center gap-2 min-w-0">
                  <FileText className="w-4 h-4 text-brand shrink-0" />
                  <span className="text-xs font-semibold text-content-primary truncate">
                    {commentAttachment.name}
                  </span>
                  <span className="text-[10px] text-content-secondary shrink-0">
                    ({commentAttachment.size})
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setCommentAttachment(null)}
                  className="p-1 text-content-secondary hover:text-status-error transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {/* Ações do Comentário: Anexar Documento e Botão Enviar */}
            <div className="flex items-center justify-between gap-2 pt-1">
              <div>
                <button
                  type="button"
                  onClick={() => commentFileInputRef.current?.click()}
                  className="flex items-center gap-1.5 text-xs font-medium text-content-secondary hover:text-content-primary px-2.5 py-1.5 rounded-lg border border-surface-border bg-surface-card hover:bg-surface-subtle transition-colors"
                  title="Anexar documento ao comentário"
                >
                  <Paperclip className="w-3.5 h-3.5" />
                  <span>Anexar documento</span>
                </button>

                <input
                  ref={commentFileInputRef}
                  type="file"
                  className="hidden"
                  onChange={handleCommentFileChange}
                />
              </div>

              <button
                type="button"
                onClick={handlePostComment}
                disabled={!commentText.trim() && !commentAttachment}
                className="flex items-center gap-1.5 px-4 py-1.5 bg-brand hover:bg-brand-hover active:bg-brand-dark disabled:opacity-50 disabled:cursor-not-allowed text-white text-xs font-bold rounded-xl transition-all shadow-card"
              >
                <span>Responder</span>
                <Send className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* Barra de Filtro / Ordenação de Comentários */}
          {post.comentarios.length > 0 && (
            <div className="flex items-center justify-between text-xs pt-1 pb-1 text-content-secondary">
              <span className="font-semibold text-content-primary">
                Respostas ({post.comentarios.length})
              </span>

              <div className="flex items-center gap-1.5">
                <Filter className="w-3 h-3 text-content-disabled" />
                <span className="text-[11px]">Classificar por:</span>
                <button
                  type="button"
                  onClick={() => setCommentFilter("recentes")}
                  className={`px-2 py-0.5 rounded text-[11px] font-medium transition-colors ${
                    commentFilter === "recentes"
                      ? "bg-surface-card font-semibold text-content-primary border border-surface-border"
                      : "text-content-secondary hover:text-content-primary"
                  }`}
                >
                  Recentes
                </button>
                <button
                  type="button"
                  onClick={() => setCommentFilter("curtidos")}
                  className={`px-2 py-0.5 rounded text-[11px] font-medium transition-colors ${
                    commentFilter === "curtidos"
                      ? "bg-surface-card font-semibold text-content-primary border border-surface-border"
                      : "text-content-secondary hover:text-content-primary"
                  }`}
                >
                  Mais curtidos
                </button>
                <button
                  type="button"
                  onClick={() => setCommentFilter("solucoes")}
                  className={`px-2 py-0.5 rounded text-[11px] font-medium transition-colors ${
                    commentFilter === "solucoes"
                      ? "bg-emerald-50 text-emerald-800 font-semibold border border-emerald-200"
                      : "text-content-secondary hover:text-content-primary"
                  }`}
                >
                  Soluções
                </button>
              </div>
            </div>
          )}

          {/* Lista de Comentários */}
          <div className="space-y-3">
            {sortedComments.length === 0 ? (
              <p className="text-xs text-content-disabled text-center py-4 bg-surface-subtle/60 rounded-xl">
                {commentFilter === "solucoes"
                  ? "Nenhum comentário classificado como solução até o momento."
                  : "Nenhum comentário publicado ainda. Seja o primeiro a responder!"}
              </p>
            ) : (
              sortedComments.map((c) => (
                <div
                  key={c.id}
                  className={`p-3.5 rounded-xl border transition-all ${
                    c.classificacao === "Solução"
                      ? "bg-emerald-50/40 border-emerald-200 shadow-xs"
                      : "bg-surface-subtle/80 border-surface-border hover:bg-surface-subtle"
                  }`}
                >
                  {/* Linha superior: Autor + Classificação do Comentário + Tempo */}
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-lg bg-surface-card border border-surface-border flex items-center justify-center text-[10px] font-bold text-content-secondary">
                        {c.avatarText || c.autor.charAt(0)}
                      </div>
                      <span className="text-xs font-bold text-content-primary">
                        {c.autor}
                      </span>
                      <span className="text-[10px] text-content-secondary font-medium">
                        ({c.papel})
                      </span>
                      <span className="text-[10px] text-content-disabled">•</span>
                      <span className="text-[10px] text-content-disabled">
                        {c.tempo}
                      </span>
                    </div>

                    {/* Classificação do Comentário com possibilidade de Alterar/Classificar */}
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() =>
                          setEditingClassificationCommentId(
                            editingClassificationCommentId === c.id ? null : c.id
                          )
                        }
                        className={`text-[10px] px-2 py-0.5 rounded-md border flex items-center gap-1 transition-all hover:scale-105 ${getCommentBadgeStyle(
                          c.classificacao
                        )}`}
                        title="Clique para classificar este comentário"
                      >
                        {c.classificacao === "Solução" && (
                          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        )}
                        <span>{c.classificacao || "Geral"}</span>
                        <ChevronDown className="w-2.5 h-2.5 opacity-60" />
                      </button>

                      {/* Dropdown para Reclassificar Comentário */}
                      {editingClassificationCommentId === c.id && (
                        <div className="absolute right-0 top-full mt-1 w-36 bg-surface-card border border-surface-border shadow-floating rounded-xl py-1 z-30">
                          <div className="text-[10px] font-bold text-content-disabled uppercase px-2.5 py-1">
                            Classificar como
                          </div>
                          {availableClassifications.map((item) => (
                            <button
                              key={item}
                              type="button"
                              onClick={() => {
                                onChangeCommentClassification(post.id, c.id, item);
                                setEditingClassificationCommentId(null);
                              }}
                              className={`w-full text-left px-2.5 py-1.5 text-xs transition-colors flex items-center justify-between ${
                                c.classificacao === item
                                  ? "bg-brand-soft text-brand-dark font-semibold"
                                  : "text-content-primary hover:bg-surface-subtle"
                              }`}
                            >
                              <span>{item}</span>
                              {c.classificacao === item && (
                                <Check className="w-3 h-3 text-brand" />
                              )}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Conteúdo do Comentário */}
                  <p className="text-xs text-content-primary leading-relaxed pl-8 whitespace-pre-line">
                    {c.conteudo}
                  </p>

                  {/* Documento Anexo no Comentário (se houver) */}
                  {c.documento && (
                    <div className="ml-8 mt-2 p-2 bg-surface-card border border-surface-border rounded-lg flex items-center justify-between gap-2 max-w-sm">
                      <div className="flex items-center gap-2 min-w-0">
                        <FileText className="w-3.5 h-3.5 text-brand shrink-0" />
                        <span className="text-xs font-medium text-content-primary truncate">
                          {c.documento.name}
                        </span>
                        <span className="text-[10px] text-content-secondary shrink-0">
                          ({c.documento.size})
                        </span>
                      </div>
                      <a
                        href={c.documento.url || "#"}
                        download={c.documento.name}
                        className="text-[11px] font-semibold text-brand hover:underline shrink-0"
                      >
                        Baixar
                      </a>
                    </div>
                  )}

                  {/* Ação Curtir Comentário */}
                  <div className="pl-8 mt-2 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onLikeComment(post.id, c.id)}
                      className={`flex items-center gap-1.5 text-[11px] px-2 py-0.5 rounded-md border transition-all ${
                        c.curtidoPorMim
                          ? "border-brand bg-brand-soft/70 text-brand-dark font-bold shadow-xs"
                          : "border-surface-border text-content-secondary hover:text-content-primary hover:bg-surface-card font-medium"
                      }`}
                    >
                      <ThumbsUp
                        className={`w-3 h-3 ${
                          c.curtidoPorMim ? "fill-brand text-brand" : ""
                        }`}
                      />
                      <span>Curtir ({c.curtidas})</span>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </article>
  );
}

