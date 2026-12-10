"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  Lock,
  Users,
  ShieldCheck,
  Clock,
  ArrowRight,
  LogOut,
  Compass,
} from "lucide-react";
import {
  ComunidadeItem,
  getExplorarComunidades,
  joinTematicaComunidade,
  leaveTematicaComunidade,
  solicitarEntradaPanela,
} from "@/mocks/comunidadesMock";
import { useRole } from "@/context/RoleContext";

type FiltroExplorar = "Todas" | "Temáticas" | "Panelas";

export default function ExplorarComunidadesPage() {
  const router = useRouter();
  const { role } = useRole();
  const isProfessor = role === "PROFESSOR";
  const [comunidades, setComunidades] = useState<ComunidadeItem[]>([]);
  const [busca, setBusca] = useState("");
  const [filtro, setFiltro] = useState<FiltroExplorar>("Todas");

  useEffect(() => {
    setComunidades(getExplorarComunidades());
  }, []);

  const handleEntrarTematica = (id: string) => {
    joinTematicaComunidade(id);
    setComunidades(getExplorarComunidades());
  };

  const handleSairTematica = (id: string) => {
    leaveTematicaComunidade(id);
    setComunidades(getExplorarComunidades());
  };

  const handleSolicitarPanela = (id: string) => {
    solicitarEntradaPanela(id);
    setComunidades(getExplorarComunidades());
  };

  const comunidadesFiltradas = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    return comunidades.filter((c) => {
      if (filtro === "Temáticas" && c.categoria !== "Temática") return false;
      if (filtro === "Panelas" && c.categoria !== "Panela") return false;
      if (!termo) return true;
      return (
        c.titulo.toLowerCase().includes(termo) ||
        (c.descricao ?? "").toLowerCase().includes(termo) ||
        (c.criadorNome ?? c.responsavel ?? "").toLowerCase().includes(termo)
      );
    });
  }, [comunidades, busca, filtro]);

  return (
    <div className="h-full overflow-y-auto pb-10 pr-2 space-y-6">
      {/* Botão Voltar */}
      <div>
        <button
          type="button"
          onClick={() => router.push("/comunidades")}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors shadow-2xs cursor-pointer"
        >
          <span>← Voltar para Comunidades</span>
        </button>
      </div>

      {/* Container Principal */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 sm:p-8 space-y-6">
        {/* Cabeçalho */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-soft text-brand flex items-center justify-center shrink-0">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">
                Explorar Comunidades
              </h1>
              <p className="text-xs text-slate-500 mt-0.5">
                Descubra comunidades temáticas abertas ou solicite participação
                em panelas de estudo.
              </p>
            </div>
          </div>
        </div>

        {/* Barra de Busca e Filtros por Categoria */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="Buscar por nome, descrição ou responsável..."
              className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand text-slate-900"
            />
          </div>

          <div className="flex items-center gap-2">
            {(["Todas", "Temáticas", "Panelas"] as FiltroExplorar[]).map(
              (item) => {
                const ativo = filtro === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setFiltro(item)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                      ativo
                        ? "bg-brand text-white border border-brand"
                        : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    {item}
                  </button>
                );
              }
            )}
          </div>
        </div>

        {/* Grid de Cards */}
        {comunidadesFiltradas.length === 0 ? (
          <div className="border border-dashed border-slate-200 rounded-2xl p-10 text-center text-xs text-slate-500">
            Nenhuma comunidade encontrada para os critérios selecionados.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {comunidadesFiltradas.map((com) => {
              const isPanela = com.categoria === "Panela";
              const status = com.statusMembro ?? "NAO_MEMBRO";
              const admNome =
                com.criadorNome ?? com.responsavel ?? "Coordenação CEPI";
              const totalMembros = com.membrosCount ?? com.membros;

              return (
                <div
                  key={com.id}
                  className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-2xs hover:shadow-md transition flex flex-col justify-between"
                >
                  <div>
                    {/* Banner Gradiente */}
                    <div className={`h-24 relative ${com.bannerClass}`}>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/[0.06] to-transparent" />
                      <div className="absolute top-3 right-3">
                        {isPanela ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full border border-amber-500 text-amber-700 bg-amber-50/95 shadow-2xs">
                            <Lock className="w-3 h-3" />
                            <span>Panela</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center text-[11px] font-semibold px-2.5 py-0.5 rounded-full border border-blue-500 text-blue-700 bg-blue-50/95 shadow-2xs">
                            Temática
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Conteúdo */}
                    <div className="p-5 space-y-2.5">
                      <h3 className="text-base font-bold text-slate-900 leading-snug">
                        {com.titulo}
                      </h3>

                      <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                        {com.descricao}
                      </p>

                      <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                        <span className="inline-flex items-center gap-1.5">
                          <ShieldCheck className="w-3.5 h-3.5 text-brand" />
                          <span className="truncate">
                            ADM: <strong className="text-slate-700">{admNome}</strong>
                          </span>
                        </span>

                        <span className="inline-flex items-center gap-1 font-medium text-slate-500">
                          <Users className="w-3.5 h-3.5" />
                          <span>{totalMembros} membros</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Rodapé de Ação */}
                  <div className="px-5 pb-5 pt-2 border-t border-slate-100">
                    {!isPanela || isProfessor ? (
                      status === "MEMBRO" ? (
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              router.push(`/comunidades/${com.id}`)
                            }
                            className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-brand text-white text-xs font-semibold hover:bg-brand-hover transition-colors cursor-pointer"
                          >
                            <span>Acessar</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleSairTematica(com.id)}
                            title="Sair da Comunidade"
                            className="inline-flex items-center justify-center gap-1 py-2 px-3 rounded-xl border border-slate-200 text-slate-600 hover:text-red-600 hover:border-red-200 hover:bg-red-50 text-xs font-semibold transition-colors cursor-pointer"
                          >
                            <LogOut className="w-3.5 h-3.5" />
                            <span>Sair</span>
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleEntrarTematica(com.id)}
                          className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3.5 rounded-xl border border-brand text-brand hover:bg-brand-soft text-xs font-semibold transition-colors cursor-pointer"
                        >
                          <span>
                            {isPanela && isProfessor
                              ? "Entrar para Acompanhar"
                              : "Entrar na Comunidade"}
                          </span>
                        </button>
                      )
                    ) : status === "MEMBRO" ? (
                      <button
                        type="button"
                        onClick={() => router.push(`/comunidades/${com.id}`)}
                        className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3.5 rounded-xl bg-brand text-white text-xs font-semibold hover:bg-brand-hover transition-colors cursor-pointer"
                      >
                        <span>Acessar</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    ) : status === "PENDENTE" ? (
                      <button
                        type="button"
                        disabled
                        className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-700 text-xs font-semibold cursor-not-allowed select-none"
                      >
                        <Clock className="w-3.5 h-3.5" />
                        <span>Aguardando Aprovação</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleSolicitarPanela(com.id)}
                        className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3.5 rounded-xl border border-amber-500 text-amber-700 hover:bg-amber-50 text-xs font-semibold transition-colors cursor-pointer"
                      >
                        <Lock className="w-3.5 h-3.5" />
                        <span>Solicitar Entrada</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
