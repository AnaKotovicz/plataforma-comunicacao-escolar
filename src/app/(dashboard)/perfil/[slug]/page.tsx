"use client";

import React, { use } from "react";
import { useRouter } from "next/navigation";
import {
  Star,
  Check,
  MessageSquare,
  Users,
  CheckCircle2,
  Megaphone,
  Award,
  Eye,
} from "lucide-react";
import { getPerfilPublicoBySlug } from "@/mocks/perfisPublicosMock";

export default function PerfilPublicoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const router = useRouter();
  const perfil = getPerfilPublicoBySlug(slug);

  const isDocenteOuCoord =
    perfil.cargo === "PROFESSOR" || perfil.cargo === "COORDENACAO";

  return (
    <div className="flex-1 min-w-0 w-full max-w-full h-full overflow-y-auto overflow-x-hidden pb-10 sm:pr-2 space-y-6">
      {/* Barra superior com botão Voltar e selo de Visualização Pública */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => router.back()}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors shadow-2xs cursor-pointer"
        >
          <span>← Voltar</span>
        </button>

        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-600 border border-slate-200">
          <Eye className="w-3.5 h-3.5 text-slate-500" />
          <span>Perfil Público (Somente Leitura)</span>
        </span>
      </div>

      {isDocenteOuCoord ? (
        <>
          {/* Card Superior do Docente / Coordenação (Somente Leitura) */}
          <div className="bg-surface-card rounded-2xl shadow-card border border-surface-border p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row items-start gap-5 min-w-0 w-full">
              <div className="relative shrink-0">
                <div className="w-24 h-24 rounded-full bg-brand text-white font-bold text-3xl flex items-center justify-center border-4 border-emerald-100 shadow-xs">
                  {perfil.iniciais}
                </div>
                {perfil.verificado && (
                  <div
                    className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-brand text-white border-2 border-white flex items-center justify-center shadow-xs"
                    title="Perfil Verificado"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                )}
              </div>

              <div className="min-w-0 flex-1 w-full space-y-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h1 className="text-xl sm:text-2xl font-bold text-slate-900 break-words">
                      {perfil.nome}
                    </h1>
                    <span className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700">
                      {perfil.cargo === "COORDENACAO"
                        ? "✓ Canal Institucional"
                        : "✓ Professor Verificado"}
                    </span>
                    {perfil.status && (
                      <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-600">
                        {perfil.status}
                      </span>
                    )}
                  </div>

                  <p className="text-sm font-medium text-slate-500 mt-1">
                    {perfil.subtitulo}
                  </p>
                  {perfil.email && (
                    <p className="text-xs text-slate-400 mt-0.5 break-all">
                      {perfil.email}
                    </p>
                  )}

                  {perfil.bio && (
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl mt-2.5">
                      {perfil.bio}
                    </p>
                  )}
                </div>

                {/* Turmas Vinculadas */}
                {perfil.turmasVinculadas &&
                  perfil.turmasVinculadas.length > 0 && (
                    <div className="pt-1 space-y-2">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        {perfil.cargo === "COORDENACAO"
                          ? "SEGMENTOS ACOMPANHADOS"
                          : "TURMAS VINCULADAS"}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {perfil.turmasVinculadas.map((turma) => (
                          <span
                            key={turma}
                            className="px-2.5 py-1 rounded-md text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/60"
                          >
                            {turma}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                {/* Métricas Docentes */}
                {perfil.metricasDocente &&
                  perfil.metricasDocente.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                      {perfil.metricasDocente.map((m) => (
                        <div
                          key={m.label}
                          className="rounded-xl bg-slate-50/90 border border-slate-100 p-3.5 text-center"
                        >
                          <span className="block text-xl font-bold text-slate-900">
                            {m.valor}
                          </span>
                          <span className="text-[11px] text-slate-500 font-medium">
                            {m.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
              </div>
            </div>
          </div>

          {/* Contribuições Recentes */}
          {perfil.contribuicoesRecentes &&
            perfil.contribuicoesRecentes.length > 0 && (
              <section className="space-y-4">
                <div className="pb-2.5 border-b border-slate-200">
                  <h2 className="text-base font-bold text-slate-900">
                    Contribuições Recentes
                  </h2>
                </div>

                <div className="space-y-2.5">
                  {perfil.contribuicoesRecentes.map((item) => {
                    const Icon =
                      item.tipo === "validacao"
                        ? Check
                        : item.tipo === "comunidade"
                        ? Users
                        : Megaphone;
                    const textClass =
                      item.tipo === "validacao"
                        ? "text-emerald-600 font-semibold"
                        : item.tipo === "comunidade"
                        ? "text-blue-600 font-semibold"
                        : "text-slate-600 font-medium";
                    const iconClass =
                      item.tipo === "validacao"
                        ? "text-slate-700"
                        : item.tipo === "comunidade"
                        ? "text-amber-600"
                        : "text-slate-400";

                    return (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-white px-4 py-3.5 shadow-2xs"
                      >
                        <div className="flex items-center gap-3 min-w-0 flex-1">
                          <Icon className={`w-4 h-4 shrink-0 ${iconClass}`} />
                          <span
                            className={`text-xs sm:text-sm break-words ${textClass}`}
                          >
                            {item.texto}
                          </span>
                        </div>
                        <span className="text-xs text-slate-400 shrink-0">
                          {item.tempo}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}
        </>
      ) : (
        <>
          {/* Card Superior do Aluno (Somente Leitura - Sem botão Editar Perfil) */}
          <div className="bg-surface-card rounded-2xl shadow-card border border-surface-border overflow-hidden">
            <div className="h-32 bg-gradient-to-r from-brand to-brand-hover relative" />

            <div className="px-6 pb-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:-mt-11 relative z-10">
                <div className="-mt-12 sm:mt-0 w-24 h-24 rounded-full bg-brand text-white font-bold text-3xl flex items-center justify-center border-4 border-surface-card shadow-sm shrink-0">
                  {perfil.iniciais}
                </div>

                <div className="w-full sm:flex-1 min-w-0 sm:pb-2">
                  <h1 className="text-xl sm:text-2xl font-bold text-slate-900 sm:text-white sm:mb-2 whitespace-nowrap truncate">
                    {perfil.nome}
                  </h1>
                  <p className="text-xs text-content-secondary font-medium mt-0.5">
                    {perfil.subtitulo}
                  </p>
                  {perfil.status && (
                    <span className="inline-block mt-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-600">
                      {perfil.status}
                    </span>
                  )}
                </div>
              </div>

              {perfil.bio && (
                <p className="text-sm text-slate-600 leading-relaxed max-w-2xl mt-2.5">
                  {perfil.bio}
                </p>
              )}
            </div>
          </div>

          {/* Card de Nível e XP */}
          {perfil.nivelTitulo && (
            <div className="bg-surface-card rounded-2xl shadow-card border border-surface-border p-5 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Star className="w-7 h-7 fill-yellow-400 text-yellow-400 drop-shadow-sm shrink-0" />
                  <div>
                    <h3 className="text-sm font-bold text-content-primary">
                      {perfil.nivelTitulo}
                    </h3>
                    <p className="text-[11px] text-content-secondary mt-0.5">
                      {perfil.xpAtual ?? 720} / {perfil.xpProximo ?? 1000} XP
                      para o próximo nível
                    </p>
                  </div>
                </div>
                <span className="bg-brand text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm shrink-0">
                  Nv. {perfil.nivelNumero ?? 4}
                </span>
              </div>

              <div className="h-2.5 w-full bg-surface-subtle rounded-full overflow-hidden border border-surface-border/50">
                <div
                  className="h-full bg-brand rounded-full transition-all duration-500"
                  style={{
                    width: `${Math.min(
                      100,
                      Math.round(
                        ((perfil.xpAtual ?? 720) / (perfil.xpProximo ?? 1000)) *
                          100
                      )
                    )}%`,
                  }}
                />
              </div>
            </div>
          )}

          {/* Métricas do Aluno */}
          {perfil.metricasAluno && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-surface-card rounded-2xl shadow-card border border-surface-border p-4 flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center mb-2">
                  <Check className="w-5 h-5 stroke-[2.5]" />
                </div>
                <span className="text-2xl font-bold text-content-primary">
                  {perfil.metricasAluno.respostasAceitas}
                </span>
                <span className="text-xs text-content-secondary font-medium mt-0.5">
                  Respostas Aceitas
                </span>
              </div>

              <div className="bg-surface-card rounded-2xl shadow-card border border-surface-border p-4 flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-full bg-blue-500/10 text-blue-600 flex items-center justify-center mb-2">
                  <MessageSquare className="w-5 h-5 stroke-[2.2]" />
                </div>
                <span className="text-2xl font-bold text-content-primary">
                  {perfil.metricasAluno.duvidasResolvidas}
                </span>
                <span className="text-xs text-content-secondary font-medium mt-0.5">
                  Dúvidas Resolvidas
                </span>
              </div>

              <div className="bg-surface-card rounded-2xl shadow-card border border-surface-border p-4 flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-full bg-purple-500/10 text-purple-600 flex items-center justify-center mb-2">
                  <Users className="w-5 h-5 stroke-[2.2]" />
                </div>
                <span className="text-2xl font-bold text-content-primary">
                  {perfil.metricasAluno.comunidadesAtivas}
                </span>
                <span className="text-xs text-content-secondary font-medium mt-0.5">
                  Comunidades Ativas
                </span>
              </div>
            </div>
          )}

          {/* Conquistas e Badges */}
          {perfil.conquistas && perfil.conquistas.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-content-primary">
                Conquistas e Badges
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {perfil.conquistas.map((badge) => (
                  <div
                    key={badge.id}
                    className={`flex items-center gap-2.5 px-3.5 py-2 rounded-xl border ${badge.estilo}`}
                  >
                    <Award className="w-4 h-4 shrink-0" />
                    <div>
                      <p className="text-xs font-bold leading-tight">
                        {badge.titulo}
                      </p>
                      <p className="text-[10px] opacity-80 leading-tight mt-0.5">
                        {badge.subtitulo}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Comunidades Participantes */}
          {perfil.comunidadesParticipante &&
            perfil.comunidadesParticipante.length > 0 && (
              <div className="space-y-3 pt-1">
                <h3 className="text-sm font-bold text-content-primary">
                  Comunidades Participantes
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {perfil.comunidadesParticipante.map((grupo) => (
                    <div
                      key={grupo.nome}
                      className={`p-4 rounded-2xl border ${grupo.cor} space-y-2.5`}
                    >
                      <div>
                        <h4 className="text-sm font-bold text-content-primary">
                          {grupo.nome}
                        </h4>
                        <p className="text-xs text-content-secondary mt-0.5">
                          {grupo.membros} membros
                        </p>
                      </div>
                      <span className="inline-block px-2.5 py-0.5 bg-white/80 border border-slate-200 rounded-md text-[11px] font-medium text-content-secondary">
                        {grupo.tipo}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
        </>
      )}
    </div>
  );
}
