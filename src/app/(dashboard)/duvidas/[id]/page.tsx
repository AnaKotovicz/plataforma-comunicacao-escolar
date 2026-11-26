"use client";

import React, { use, useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getPerfilHref } from "@/mocks/perfisPublicosMock";
import {
  ThumbsUp,
  CheckCircle2,
  MessageSquare,
  Eye,
  Send,
  GraduationCap,
  FileText,
  Download,
  Paperclip,
  X,
} from "lucide-react";
import { useRole } from "@/context/RoleContext";
import {
  Duvida,
  DuvidaAnexo,
  RespostaDuvida,
  loadDuvidasState,
  saveDuvidasState,
} from "@/mocks/duvidasMock";

export default function DuvidaDetalhePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const { role } = useRole();
  const autorNome =
    role === "PROFESSOR"
      ? "Carlos Mendes"
      : role === "PAI"
      ? "Roberto Marques"
      : "Pedro Marques";

  const [duvida, setDuvida] = useState<Duvida | null>(null);
  const [novaRespostaTexto, setNovaRespostaTexto] = useState("");
  const [respostaAnexo, setRespostaAnexo] = useState<DuvidaAnexo | null>(null);
  const [respostasVotadas, setRespostasVotadas] = useState<
    Record<string, boolean>
  >({});
  const respostaFileInputRef = useRef<HTMLInputElement>(null);

  const handleRespostaFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const sizeInKB = file.size / 1024;
    const formattedSize =
      sizeInKB > 1024
        ? `${(sizeInKB / 1024).toFixed(1)} MB`
        : `${Math.max(1, Math.round(sizeInKB))} KB`;

    const ext = file.name.split(".").pop() || "doc";

    setRespostaAnexo({
      name: file.name,
      size: formattedSize,
      type: ext.toLowerCase(),
      url: URL.createObjectURL(file),
    });

    e.target.value = "";
  };

  useEffect(() => {
    const lista = loadDuvidasState();
    const decodedId = decodeURIComponent(id);
    const encontrada = lista.find((d) => d.id === decodedId);
    if (encontrada) {
      setDuvida(encontrada);
    }
  }, [id]);

  const persistDuvidaUpdate = (atualizada: Duvida) => {
    setDuvida(atualizada);
    const lista = loadDuvidasState();
    const novaLista = lista.map((item) =>
      item.id === atualizada.id ? atualizada : item
    );
    saveDuvidasState(novaLista);
  };

  const handleToggleUpvoteDuvida = () => {
    if (!duvida) return;
    const jaVotou = Boolean(duvida.hasVoted);
    const atualizada: Duvida = {
      ...duvida,
      hasVoted: !jaVotou,
      votos: jaVotou ? Math.max(0, duvida.votos - 1) : duvida.votos + 1,
    };
    persistDuvidaUpdate(atualizada);
  };

  const handleToggleVoteResposta = (respostaId: string) => {
    if (!duvida) return;
    const jaVotou = Boolean(respostasVotadas[respostaId]);
    setRespostasVotadas((prev) => ({ ...prev, [respostaId]: !jaVotou }));

    const novasRespostas = duvida.respostas.map((r) =>
      r.id === respostaId
        ? {
            ...r,
            votos: jaVotou ? Math.max(0, r.votos - 1) : r.votos + 1,
          }
        : r
    );
    persistDuvidaUpdate({
      ...duvida,
      respostas: novasRespostas,
    });
  };

  const handleMarcarComoAceita = (respostaId: string) => {
    if (!duvida) return;
    const podeValidar = role === "PROFESSOR" || Boolean(duvida.isMinhaPergunta);
    if (!podeValidar) return;

    const respostaAlvo = duvida.respostas.find((r) => r.id === respostaId);
    const novoEstadoAceita = respostaAlvo ? !respostaAlvo.isAceita : true;

    const novasRespostas = duvida.respostas.map((r) => ({
      ...r,
      isAceita: r.id === respostaId ? novoEstadoAceita : false,
    }));

    const temAlgumaAceita = novasRespostas.some((r) => r.isAceita);

    persistDuvidaUpdate({
      ...duvida,
      temRespostaAceita: temAlgumaAceita,
      respostas: novasRespostas,
    });
  };

  const handleEnviarResposta = (e: React.FormEvent) => {
    e.preventDefault();
    if (!duvida || role === "PAI") return;

    const conteudoLimpo = novaRespostaTexto.trim();
    if (!conteudoLimpo && !respostaAnexo) return;

    const isProf = role === "PROFESSOR";
    const novaResposta: RespostaDuvida = {
      id: `resp-${Date.now()}`,
      autor: autorNome,
      autorRole: isProf ? "PROFESSOR" : "ALUNO",
      tempo: "agora",
      conteudo: conteudoLimpo,
      votos: 0,
      isAceita: false,
      anexo: respostaAnexo || undefined,
    };

    const novasRespostas = [...duvida.respostas, novaResposta];
    persistDuvidaUpdate({
      ...duvida,
      respostas: novasRespostas,
      respostasCount: Math.max(
        duvida.respostasCount + 1,
        novasRespostas.length
      ),
    });

    setNovaRespostaTexto("");
    setRespostaAnexo(null);
  };

  if (!duvida) {
    return (
      <div className="h-full overflow-y-auto pb-10 pr-2 space-y-4">
        <button
          type="button"
          onClick={() => router.push("/duvidas")}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
        >
          ← Voltar ao Fórum
        </button>
        <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-xs text-slate-500">
          Dúvida não encontrada.
        </div>
      </div>
    );
  }

  const podeValidarRespostas =
    role === "PROFESSOR" || Boolean(duvida.isMinhaPergunta);
  const tempoPergunta = duvida.tempo.startsWith("há ")
    ? duvida.tempo
    : `há ${duvida.tempo}`;

  // Ordena respostas colocando a resposta aceita no topo
  const respostasOrdenadas = [...duvida.respostas].sort((a, b) => {
    if (a.isAceita && !b.isAceita) return -1;
    if (!a.isAceita && b.isAceita) return 1;
    return b.votos - a.votos;
  });

  return (
    <div className="h-full overflow-y-auto pb-10 pr-2 space-y-6">
      {/* Barra superior com botão Voltar */}
      <div>
        <button
          type="button"
          onClick={() => router.push("/duvidas")}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors shadow-2xs cursor-pointer"
        >
          <span>← Voltar ao Fórum</span>
        </button>
      </div>

      {/* Card Principal da Pergunta */}
      <article className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2 flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              {duvida.temRespostaAceita ? (
                <span className="inline-flex items-center gap-1 bg-brand text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  ✓ Resposta Aceita
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 bg-slate-100 text-slate-600 text-[11px] font-semibold px-2.5 py-0.5 rounded-full">
                  Em aberto
                </span>
              )}

              <span className="text-xs text-slate-400">
                por{" "}
                <Link
                  href={getPerfilHref(duvida.autor, autorNome)}
                  className="text-slate-700 font-semibold hover:underline hover:text-emerald-600 transition-colors"
                >
                  {duvida.autor}
                </Link>{" "}
                · {tempoPergunta}
              </span>
            </div>

            <h1 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
              {duvida.titulo}
            </h1>
          </div>

          {/* Botão Upvote na Dúvida */}
          <button
            type="button"
            onClick={handleToggleUpvoteDuvida}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-xs font-bold transition-all shrink-0 cursor-pointer ${
              duvida.hasVoted
                ? "bg-brand text-white border-brand shadow-xs"
                : "bg-slate-50 border-slate-200 text-slate-700 hover:border-brand hover:text-brand"
            }`}
          >
            <ThumbsUp className="w-4 h-4" />
            <span>{duvida.votos} Votos</span>
          </button>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {duvida.tags.map((tag, idx) => (
            <span
              key={`${duvida.id}-detail-tag-${idx}`}
              className="bg-slate-50 border border-slate-300 text-slate-600 text-xs px-2.5 py-0.5 rounded font-mono"
            >
              [{tag}]
            </span>
          ))}
        </div>

        {/* Descrição Detalhada */}
        <div className="pt-3 border-t border-slate-100 space-y-3">
          <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
            {duvida.descricao}
          </p>

          {duvida.anexo && (
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200/80">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-lg bg-brand-soft text-brand flex items-center justify-center shrink-0">
                  <FileText className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-slate-900 truncate">
                    {duvida.anexo.name}
                  </p>
                  <p className="text-[10px] text-slate-500">
                    Arquivo anexado • {duvida.anexo.size}
                  </p>
                </div>
              </div>

              <a
                href={duvida.anexo.url || "#"}
                download={duvida.anexo.name}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-brand hover:bg-white rounded-lg border border-slate-200 transition-colors shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Baixar</span>
              </a>
            </div>
          )}
        </div>

        {/* Rodapé de Metadados */}
        <div className="pt-3 border-t border-slate-100 flex items-center gap-5 text-xs text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>{duvida.respostasCount} respostas</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Eye className="w-3.5 h-3.5" />
            <span>{duvida.visualizacoes} visualizações</span>
          </span>
        </div>
      </article>

      {/* Seção de Respostas */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="border-l-4 border-brand pl-2.5 text-xs font-bold tracking-wider text-slate-800 uppercase">
            {respostasOrdenadas.length}{" "}
            {respostasOrdenadas.length === 1 ? "RESPOSTA" : "RESPOSTAS"}
          </h2>

          {podeValidarRespostas && respostasOrdenadas.length > 0 && (
            <span className="text-[11px] text-slate-500">
              {role === "PROFESSOR"
                ? "Como professor, você pode validar a melhor resposta."
                : "Como autor da pergunta, você pode marcar a resposta que solucionou sua dúvida."}
            </span>
          )}
        </div>

        {respostasOrdenadas.length === 0 ? (
          <div className="bg-white rounded-2xl border border-dashed border-slate-200 p-8 text-center text-xs text-slate-500">
            Esta dúvida ainda não possui respostas. Seja o primeiro a ajudar!
          </div>
        ) : (
          respostasOrdenadas.map((resp) => {
            const isVoted = Boolean(respostasVotadas[resp.id]);
            const tempoResp = resp.tempo.startsWith("há ")
              ? resp.tempo
              : `há ${resp.tempo}`;

            return (
              <article
                key={resp.id}
                className={`bg-white rounded-2xl border p-5 shadow-sm transition space-y-3.5 ${
                  resp.isAceita
                    ? "border-emerald-500 ring-1 ring-emerald-500/30 bg-emerald-50/10"
                    : "border-slate-200/80"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <Link
                      href={getPerfilHref(resp.autor, autorNome)}
                      className={`w-8 h-8 rounded-xl font-bold text-xs flex items-center justify-center shrink-0 hover:ring-2 hover:ring-brand/40 transition-all ${
                        resp.autorRole === "PROFESSOR"
                          ? "bg-brand text-white"
                          : "bg-slate-100 text-slate-700 border border-slate-200"
                      }`}
                    >
                      {resp.autor
                        .split(" ")
                        .slice(0, 2)
                        .map((n) => n[0])
                        .join("")}
                    </Link>

                    <Link
                      href={getPerfilHref(resp.autor, autorNome)}
                      className="text-sm font-bold text-slate-900 hover:underline hover:text-emerald-600 transition-colors"
                    >
                      {resp.autor}
                    </Link>

                    {resp.autorRole === "PROFESSOR" && (
                      <span className="inline-flex items-center gap-1 bg-brand-soft text-brand border border-brand/20 text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                        <GraduationCap className="w-3.5 h-3.5" />
                        Professor
                      </span>
                    )}

                    <span className="text-xs text-slate-400">· {tempoResp}</span>
                  </div>

                  {resp.isAceita && (
                    <span className="inline-flex items-center gap-1.5 bg-brand text-white text-xs font-bold px-3 py-1 rounded-full shadow-2xs">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      ✓ Resposta Aceita
                    </span>
                  )}
                </div>

                {resp.conteudo && (
                  <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                    {resp.conteudo}
                  </p>
                )}

                {resp.anexo && (
                  <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-lg bg-brand-soft text-brand flex items-center justify-center shrink-0">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-slate-900 truncate">
                          {resp.anexo.name}
                        </p>
                        <p className="text-[10px] text-slate-500">
                          Arquivo anexado • {resp.anexo.size}
                        </p>
                      </div>
                    </div>

                    <a
                      href={resp.anexo.url || "#"}
                      download={resp.anexo.name}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-brand hover:bg-white rounded-lg border border-slate-200 transition-colors shrink-0"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Baixar</span>
                    </a>
                  </div>
                )}

                <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => handleToggleVoteResposta(resp.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                      isVoted
                        ? "border-brand bg-brand-soft text-brand"
                        : "border-slate-200 text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    <ThumbsUp className="w-3.5 h-3.5" />
                    <span>Útil ({resp.votos})</span>
                  </button>

                  {podeValidarRespostas && (
                    <button
                      type="button"
                      onClick={() => handleMarcarComoAceita(resp.id)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                        resp.isAceita
                          ? "border-emerald-300 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                          : "border-slate-200 text-slate-700 hover:border-brand hover:text-brand bg-white"
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>
                        {resp.isAceita
                          ? "Desmarcar Resposta Aceita"
                          : "Marcar como Resposta Aceita"}
                      </span>
                    </button>
                  )}
                </div>
              </article>
            );
          })
        )}
      </section>

      {/* Formulário para Enviar Nova Resposta */}
      {role !== "PAI" && (
        <form
          onSubmit={handleEnviarResposta}
          className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
              {role === "PROFESSOR"
                ? "Publicar Explicação Docente"
                : "Contribuir com uma Resposta"}
            </h3>
            {role === "PROFESSOR" && (
              <span className="text-[11px] font-semibold text-brand bg-brand-soft px-2.5 py-0.5 rounded-full">
                Sua resposta receberá o selo Professor
              </span>
            )}
          </div>

          <textarea
            rows={4}
            value={novaRespostaTexto}
            onChange={(e) => setNovaRespostaTexto(e.target.value)}
            placeholder="Desenvolva o passo a passo da resolução ou explicação para ajudar na dúvida..."
            className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand text-slate-900 resize-none"
          />

          {/* Pré-visualização do Anexo da Resposta */}
          {respostaAnexo && (
            <div className="flex items-center justify-between p-2.5 bg-brand-soft/30 border border-brand/20 rounded-xl">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-brand-soft text-brand flex items-center justify-center shrink-0">
                  <FileText className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-slate-900 truncate">
                    {respostaAnexo.name}
                  </p>
                  <p className="text-[10px] text-slate-500">
                    Arquivo anexado • {respostaAnexo.size}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setRespostaAnexo(null)}
                className="p-1 text-slate-500 hover:text-red-600 rounded-lg hover:bg-white transition-colors shrink-0 cursor-pointer"
                title="Remover anexo"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div>
              <button
                type="button"
                onClick={() => respostaFileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors cursor-pointer"
                title="Anexar arquivo (PDF, imagem, resolução...)"
              >
                <Paperclip className="w-3.5 h-3.5" />
                <span>Anexar arquivo</span>
              </button>

              <input
                ref={respostaFileInputRef}
                type="file"
                className="hidden"
                onChange={handleRespostaFileChange}
              />
            </div>

            <button
              type="submit"
              disabled={!novaRespostaTexto.trim() && !respostaAnexo}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand text-white text-xs font-semibold hover:bg-brand-hover disabled:opacity-40 disabled:pointer-events-none transition-colors shadow-xs cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Enviar Resposta</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
