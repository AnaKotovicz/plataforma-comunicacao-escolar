"use client";

import React, { use, useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  Users,
  ThumbsUp,
  MessageSquare,
  Pin,
  Send,
  Eye,
  ShieldCheck,
  Paperclip,
  FileText,
  Download,
  X,
} from "lucide-react";
import { useRole } from "@/context/RoleContext";
import {
  CategoriaComunidade,
  ComunidadeAnexo,
  ComunidadeItem,
  ComunidadePost,
  getComunidadeById,
} from "@/mocks/comunidadesMock";

const CATEGORIA_STYLES: Record<CategoriaComunidade, string> = {
  Turma: "border-emerald-500 text-emerald-700 bg-emerald-50/90",
  Temática: "border-blue-500 text-blue-700 bg-blue-50/90",
  Panela: "border-amber-500 text-amber-700 bg-amber-50/90",
};

export default function ComunidadeDetalhePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const { role } = useRole();

  const [comunidade, setComunidade] = useState<ComunidadeItem | null>(null);
  const [posts, setPosts] = useState<ComunidadePost[]>([]);
  const [novoTexto, setNovoTexto] = useState("");
  const [fixarAviso, setFixarAviso] = useState(false);
  const [anexo, setAnexo] = useState<ComunidadeAnexo | null>(null);
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const sizeInKB = file.size / 1024;
    const formattedSize =
      sizeInKB > 1024
        ? `${(sizeInKB / 1024).toFixed(1)} MB`
        : `${Math.max(1, Math.round(sizeInKB))} KB`;

    const ext = file.name.split(".").pop() || "doc";

    setAnexo({
      name: file.name,
      size: formattedSize,
      type: ext.toLowerCase(),
      url: URL.createObjectURL(file),
    });

    e.target.value = "";
  };

  useEffect(() => {
    const found = getComunidadeById(decodeURIComponent(id));
    if (found) {
      setComunidade(found);
      setPosts(found.posts ?? []);
    } else {
      const fallback: ComunidadeItem = {
        id,
        titulo: decodeURIComponent(id).replace(/-/g, " "),
        membros: 25,
        categoria: "Temática",
        bannerClass:
          "bg-gradient-to-br from-emerald-100 via-teal-100 to-emerald-200",
        descricao: "Espaço colaborativo de estudos e avisos da comunidade CEPI.",
        responsavel: "Coordenação CEPI",
        posts: [],
      };
      setComunidade(fallback);
      setPosts([]);
    }
  }, [id]);

  const handlePublicar = (e: React.FormEvent) => {
    e.preventDefault();
    if (role === "PAI") return;

    const texto = novoTexto.trim();
    if (!texto && !anexo) return;

    const isProf = role === "PROFESSOR";
    const novoPost: ComunidadePost = {
      id: `novo-${Date.now()}`,
      autor: isProf ? "Prof. Ricardo Mendes" : "Pedro Marques",
      cargo: isProf ? "Professor" : "Aluno",
      iniciais: isProf ? "RM" : "PM",
      tempo: "agora mesmo",
      conteudo: texto,
      curtidas: 0,
      respostas: 0,
      fixado: isProf && fixarAviso,
      documento: anexo || undefined,
    };

    setPosts((prev) => [novoPost, ...prev]);
    setNovoTexto("");
    setFixarAviso(false);
    setAnexo(null);
  };

  const toggleLike = (postId: string) => {
    setLikedIds((prev) => ({
      ...prev,
      [postId]: !prev[postId],
    }));
  };

  if (!comunidade) {
    return null;
  }

  return (
    <div className="h-full overflow-y-auto pb-10 pr-2 space-y-6">
      {/* Barra superior com botão Voltar */}
      <div>
        <button
          type="button"
          onClick={() => router.push("/comunidades")}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors shadow-2xs cursor-pointer"
        >
          <span>← Voltar</span>
        </button>
      </div>

      {/* Cabeçalho da Comunidade com Banner Colorido */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div className={`h-32 sm:h-36 relative ${comunidade.bannerClass}`}>
          <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
          <div className="absolute top-4 right-4 flex items-center gap-2">
            <span
              className={`text-xs font-semibold px-3 py-1 rounded-full border shadow-2xs ${
                CATEGORIA_STYLES[comunidade.categoria]
              }`}
            >
              {comunidade.categoria}
            </span>
          </div>
        </div>

        <div className="p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
                {comunidade.titulo}
              </h1>
              {comunidade.descricao && (
                <p className="text-xs sm:text-sm text-slate-600 mt-1.5 max-w-3xl leading-relaxed">
                  {comunidade.descricao}
                </p>
              )}
            </div>

            <div className="flex items-center gap-2 bg-slate-50 border border-slate-200/80 px-3.5 py-2 rounded-xl shrink-0">
              <Users className="w-4 h-4 text-brand" />
              <span className="text-xs font-semibold text-slate-700">
                {comunidade.membros} membros
              </span>
            </div>
          </div>

          {comunidade.responsavel && (
            <div className="mt-4 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-500">
              <ShieldCheck className="w-4 h-4 text-brand" />
              <span>
                Responsável:{" "}
                <strong className="text-slate-700">
                  {comunidade.responsavel}
                </strong>
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Caixa de Publicação (ALUNO e PROFESSOR) ou Aviso Somente Leitura (PAI) */}
      {role === "PAI" ? (
        <div className="bg-amber-50/80 border border-amber-200 rounded-2xl p-4 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
            <Eye className="w-4 h-4" />
          </div>
          <div>
            <p className="text-xs font-bold text-amber-900">
              Modo Acompanhamento Familiar (Apenas Leitura)
            </p>
            <p className="text-xs text-amber-700 mt-0.5">
              Como responsável, você pode acompanhar todos os comunicados,
              materiais e atividades publicadas nesta comunidade.
            </p>
          </div>
        </div>
      ) : (
        <form
          onSubmit={handlePublicar}
          className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5 space-y-3"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              {role === "PROFESSOR"
                ? "Publicar Comunicado ou Material na Turma"
                : "Compartilhar Dúvida ou Comentário na Comunidade"}
            </span>
            {role === "PROFESSOR" && (
              <label className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={fixarAviso}
                  onChange={(e) => setFixarAviso(e.target.checked)}
                  className="rounded border-slate-300 text-brand focus:ring-brand"
                />
                <span>Fixar no topo</span>
              </label>
            )}
          </div>

          <textarea
            rows={3}
            value={novoTexto}
            onChange={(e) => setNovoTexto(e.target.value)}
            placeholder={
              role === "PROFESSOR"
                ? "Escreva um aviso, roteiro de aula ou orientação para a comunidade..."
                : "Escreva um comentário, dúvida ou contribuição para os colegas..."
            }
            className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand text-slate-900 resize-none"
          />

          {/* Pré-visualização do Anexo Selecionado */}
          {anexo && (
            <div className="flex items-center justify-between p-2.5 bg-brand-soft/30 border border-brand/20 rounded-xl">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-brand-soft text-brand flex items-center justify-center shrink-0">
                  <FileText className="w-4 h-4 stroke-[2]" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-slate-900 truncate">
                    {anexo.name}
                  </p>
                  <p className="text-[10px] text-slate-500">
                    Arquivo anexado • {anexo.size}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setAnexo(null)}
                className="p-1 text-slate-500 hover:text-red-600 rounded-lg hover:bg-white transition-colors shrink-0 cursor-pointer"
                title="Remover anexo"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          <div className="flex items-center justify-between gap-2 pt-1">
            <div>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors cursor-pointer"
                title="Anexar arquivo (PDF, DOCX, slides, imagem...)"
              >
                <Paperclip className="w-3.5 h-3.5" />
                <span>Anexar arquivo</span>
              </button>

              <input
                ref={fileInputRef}
                type="file"
                className="hidden"
                onChange={handleFileChange}
              />
            </div>

            <button
              type="submit"
              disabled={!novoTexto.trim() && !anexo}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-brand text-white text-xs font-semibold hover:bg-brand-hover disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Publicar</span>
            </button>
          </div>
        </form>
      )}

      {/* Mural de Postagens da Comunidade */}
      <div className="space-y-4">
        <h2 className="border-l-4 border-brand pl-2.5 text-xs font-bold tracking-wider text-slate-800 uppercase">
          MURAL DA COMUNIDADE ({posts.length})
        </h2>

        {posts.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200/80 p-8 text-center text-xs text-slate-500">
            Nenhuma publicação registrada nesta comunidade até o momento.
          </div>
        ) : (
          posts.map((post) => {
            const isLiked = !!likedIds[post.id];
            const totalLikes = post.curtidas + (isLiked ? 1 : 0);

            return (
              <article
                key={post.id}
                className={`bg-white rounded-2xl border p-5 shadow-sm transition ${
                  post.fixado
                    ? "border-emerald-300/90 bg-emerald-50/15"
                    : "border-slate-200/80"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-9 h-9 rounded-xl font-bold text-xs flex items-center justify-center shrink-0 ${
                        post.cargo === "Professor" ||
                        post.cargo === "Coordenação"
                          ? "bg-brand text-white"
                          : "bg-slate-100 text-slate-700 border border-slate-200"
                      }`}
                    >
                      {post.iniciais}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-bold text-slate-900">
                          {post.autor}
                        </span>
                        <span
                          className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                            post.cargo === "Professor"
                              ? "bg-brand-soft text-brand"
                              : post.cargo === "Coordenação"
                              ? "bg-amber-100 text-amber-800"
                              : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {post.cargo}
                        </span>
                      </div>
                      <span className="text-[11px] text-slate-400">
                        {post.tempo}
                      </span>
                    </div>
                  </div>

                  {post.fixado && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                      <Pin className="w-3 h-3" />
                      Fixado
                    </span>
                  )}
                </div>

                {post.conteudo && (
                  <p className="text-sm text-slate-700 mt-3.5 leading-relaxed">
                    {post.conteudo}
                  </p>
                )}

                {post.documento && (
                  <div className="mt-3.5 flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200/80 hover:border-brand/40 transition-colors">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-lg bg-brand-soft text-brand flex items-center justify-center shrink-0">
                        <FileText className="w-4 h-4 stroke-[2]" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-slate-900 truncate">
                          {post.documento.name}
                        </p>
                        <p className="text-[10px] text-slate-500">
                          Arquivo anexado • {post.documento.size}
                        </p>
                      </div>
                    </div>

                    <a
                      href={post.documento.url || "#"}
                      download={post.documento.name}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-brand hover:bg-white rounded-lg border border-slate-200 transition-colors shrink-0"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Baixar</span>
                    </a>
                  </div>
                )}

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-4 text-xs text-slate-500">
                  <button
                    type="button"
                    onClick={() => toggleLike(post.id)}
                    className={`inline-flex items-center gap-1.5 font-semibold transition-colors cursor-pointer ${
                      isLiked ? "text-brand" : "hover:text-slate-800"
                    }`}
                  >
                    <ThumbsUp className="w-3.5 h-3.5" />
                    <span>{totalLikes} curtidas</span>
                  </button>

                  <span className="inline-flex items-center gap-1.5">
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>{post.respostas} comentários</span>
                  </span>
                </div>
              </article>
            );
          })
        )}
      </div>
    </div>
  );
}
