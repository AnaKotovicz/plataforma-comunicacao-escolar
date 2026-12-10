"use client";

import React, { useState, useRef, useEffect } from "react";
import { Paperclip, ChevronDown, X, FileText, Send, Sparkles } from "lucide-react";
import { DocumentAttachment, Post, PostTipo } from "./types";

interface CreatePostBoxProps {
  onPublish: (newPost: Omit<Post, "id" | "tempo" | "curtidas" | "comentarios">) => void;
  currentUser: {
    nome: string;
    papel: "Aluno" | "Professor" | "Responsável" | "Coordenação";
  };
  placeholder?: string;
  allowedTipos?: PostTipo[];
}

export function CreatePostBox({
  onPublish,
  currentUser,
  placeholder = "Perguntar algo ou compartilhar com a escola...",
  allowedTipos = ["Post", "Dúvida", "Desafio/Revisão", "Material", "Aviso"],
}: CreatePostBoxProps) {
  const [conteudo, setConteudo] = useState("");
  const [tipo, setTipo] = useState<PostTipo>(allowedTipos[0] || "Post");
  const [isTipoDropdownOpen, setIsTipoDropdownOpen] = useState(false);
  const [anexo, setAnexo] = useState<DocumentAttachment | null>(null);

  // Sincroniza o tipo selecionado se allowedTipos mudar com a troca de perfil
  useEffect(() => {
    if (!allowedTipos.includes(tipo)) {
      setTipo(allowedTipos[0] || "Post");
    }
  }, [allowedTipos, tipo]);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Calcular tamanho legível
    const sizeInKB = file.size / 1024;
    const formattedSize =
      sizeInKB > 1024
        ? `${(sizeInKB / 1024).toFixed(1)} MB`
        : `${Math.round(sizeInKB)} KB`;

    // Extrair extensão
    const ext = file.name.split(".").pop() || "doc";

    setAnexo({
      name: file.name,
      size: formattedSize,
      type: ext.toLowerCase(),
      url: URL.createObjectURL(file),
    });

    // Reset input value para permitir selecionar o mesmo arquivo se reanexar
    e.target.value = "";
  };

  const handlePublish = () => {
    if (!conteudo.trim() && !anexo) return;

    onPublish({
      autor: currentUser.nome,
      papel: currentUser.papel,
      tipo,
      conteudo: conteudo.trim(),
      documento: anexo || undefined,
    });

    // Limpar formulário
    setConteudo("");
    setAnexo(null);
    setIsTipoDropdownOpen(false);
  };

  return (
    <div className="bg-surface-card p-4 rounded-2xl border border-surface-border shadow-card space-y-3">
      {/* Linha Principal: Seletor de Tipo + Input de Texto + Botão Anexo + Publicar */}
      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
        {/* Dropdown "Classifique" o Post */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setIsTipoDropdownOpen(!isTipoDropdownOpen)}
            className="flex items-center gap-1.5 text-xs font-semibold text-content-primary border border-surface-border px-3 py-2 rounded-xl bg-surface-subtle hover:bg-surface-card transition-colors select-none"
          >
            <span>{tipo}</span>
            <ChevronDown className="w-3.5 h-3.5 text-content-secondary" />
          </button>

          {isTipoDropdownOpen && (
            <div className="absolute top-full left-0 mt-1.5 w-44 bg-surface-card border border-surface-border shadow-floating rounded-xl py-1.5 z-30">
              <div className="text-[10px] font-bold text-content-disabled uppercase px-3 py-1">
                Classificar Publicação
              </div>
              {allowedTipos.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => {
                    setTipo(t);
                    setIsTipoDropdownOpen(false);
                  }}
                  className={`w-full text-left px-3 py-1.5 text-xs font-medium transition-colors ${
                    tipo === t
                      ? "bg-brand-soft text-brand-dark font-semibold"
                      : "text-content-primary hover:bg-surface-subtle"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Input de Texto */}
        <input
          type="text"
          value={conteudo}
          onChange={(e) => setConteudo(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handlePublish();
            }
          }}
          placeholder={placeholder}
          className="flex-1 min-w-[200px] bg-surface-subtle border border-surface-border text-xs text-content-primary px-3.5 py-2.5 rounded-xl placeholder:text-content-disabled focus:outline-none focus:bg-surface-card focus:border-brand focus:ring-1 focus:ring-brand transition-all"
        />

        {/* Botão Anexar Documento */}
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="flex items-center gap-1.5 text-xs font-semibold text-content-secondary border border-surface-border px-3 py-2 rounded-xl hover:bg-surface-subtle hover:text-content-primary transition-colors shrink-0"
          title="Anexar documento (PDF, DOCX, imagem...)"
        >
          <Paperclip className="w-3.5 h-3.5" />
          <span>Anexo</span>
        </button>

        {/* Input nativo oculto */}
        <input
          ref={fileInputRef}
          type="file"
          className="hidden"
          onChange={handleFileChange}
        />

        {/* Botão Publicar */}
        <button
          type="button"
          onClick={handlePublish}
          disabled={!conteudo.trim() && !anexo}
          className="text-xs font-bold text-white bg-brand hover:bg-brand-hover active:bg-brand-dark disabled:opacity-50 disabled:cursor-not-allowed px-4 py-2 rounded-xl transition-all shadow-card shrink-0 flex items-center gap-1.5"
        >
          <span>Publicar</span>
          <Send className="w-3 h-3" />
        </button>
      </div>

      {/* Pré-visualização do Documento Anexado (se houver) */}
      {anexo && (
        <div className="flex items-center justify-between p-2.5 bg-brand-soft/30 border border-brand/20 rounded-xl">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-brand-soft text-brand-dark flex items-center justify-center shrink-0">
              <FileText className="w-4 h-4 stroke-[2]" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-content-primary truncate">
                {anexo.name}
              </p>
              <p className="text-[10px] text-content-secondary">
                Documento anexado • {anexo.size}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setAnexo(null)}
            className="p-1 text-content-secondary hover:text-status-error rounded-lg hover:bg-surface-card transition-colors shrink-0"
            title="Remover documento"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}

