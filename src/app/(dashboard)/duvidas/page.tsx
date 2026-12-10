"use client";

import React, { useState, useEffect, useMemo } from "react";
import { ShieldAlert } from "lucide-react";
import { useRole } from "@/context/RoleContext";
import { DuvidaCard } from "@/components/duvidas/DuvidaCard";
import { NovaPerguntaModal } from "@/components/duvidas/NovaPerguntaModal";
import {
  Duvida,
  MOCK_DUVIDAS,
  loadDuvidasState,
  saveDuvidasState,
} from "@/mocks/duvidasMock";

type FiltroKey = "todas" | "sem-resposta" | "com-aceita" | "especifico";
type OrdenacaoKey = "recente" | "votos" | "sem-resposta";

export default function DuvidasPage() {
  const { role } = useRole();
  const autorNome =
    role === "PROFESSOR"
      ? "Carlos Mendes"
      : role === "PAI"
      ? "Roberto Marques"
      : "Pedro Marques";

  const [duvidas, setDuvidas] = useState<Duvida[]>(MOCK_DUVIDAS);
  const [filtroAtivo, setFiltroAtivo] = useState<FiltroKey>("todas");
  const [ordenacao, setOrdenacao] = useState<OrdenacaoKey>("recente");
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    setDuvidas(loadDuvidasState());
  }, []);

  const handleCreateDuvida = (novaDuvida: Duvida) => {
    setDuvidas((prev) => {
      const updated = [novaDuvida, ...prev];
      saveDuvidasState(updated);
      return updated;
    });
  };

  const isProfessor = role === "PROFESSOR";

  const filtrosDisponiveis: { key: FiltroKey; label: string }[] = isProfessor
    ? [
        { key: "todas", label: "Todas" },
        { key: "sem-resposta", label: "Sem resposta" },
        { key: "com-aceita", label: "Com Aceita" },
        { key: "especifico", label: "Física" },
      ]
    : [
        { key: "todas", label: "Todas" },
        { key: "sem-resposta", label: "Sem Respostas" },
        { key: "com-aceita", label: "Com resposta Aceita" },
        { key: "especifico", label: "Minhas perguntas" },
      ];

  const duvidasFiltradasEOrdenadas = useMemo(() => {
    const filtradas = duvidas.filter((d) => {
      if (filtroAtivo === "sem-resposta") {
        return d.respostasCount === 0;
      }
      if (filtroAtivo === "com-aceita") {
        return d.temRespostaAceita;
      }
      if (filtroAtivo === "especifico") {
        if (isProfessor) {
          return (
            d.disciplina.toLowerCase() === "física" ||
            d.tags.some((t) => t.toLowerCase() === "física")
          );
        }
        return Boolean(d.isMinhaPergunta);
      }
      return true;
    });

    const copia = [...filtradas];
    if (ordenacao === "votos") {
      copia.sort((a, b) => b.votos - a.votos);
    } else if (ordenacao === "sem-resposta") {
      copia.sort((a, b) => a.respostasCount - b.respostasCount);
    }
    return copia;
  }, [duvidas, filtroAtivo, ordenacao, isProfessor]);

  // Guarda caso o usuário acesse com perfil PAI pela URL
  if (role === "PAI") {
    return (
      <div className="h-full overflow-y-auto pb-10 pr-2 flex items-center justify-center">
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-8 max-w-md text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 border border-amber-200 flex items-center justify-center mx-auto">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <h1 className="text-base font-bold text-slate-900">
            Ambiente Exclusivo de Interação Acadêmica
          </h1>
          <p className="text-xs text-slate-500 leading-relaxed">
            O Fórum Tira-Dúvidas é dedicado exclusivamente à colaboração direta
            entre alunos e professores para resolução de exercícios e questões
            de aula.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto pb-10 pr-2">
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 sm:p-8 space-y-5">
        {/* Cabeçalho */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-3 border-b border-slate-100">
          <div>
            <h1 className="text-xl font-bold text-slate-900">
              Fórum Tira-Dúvidas
            </h1>
            <div className="h-0.5 w-44 bg-slate-300 mt-1.5 rounded-full" />
          </div>

          {role === "ALUNO" ? (
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg border border-brand text-brand hover:bg-brand-soft font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
            >
              <span>+ Fazer uma pergunta</span>
            </button>
          ) : (
            <button
              type="button"
              disabled
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg border border-slate-200 text-slate-300 cursor-not-allowed bg-slate-50 font-semibold text-xs sm:text-sm select-none"
            >
              <span>+ Fazer uma pergunta</span>
            </button>
          )}
        </div>

        {/* Barra de Filtros (esquerda) e Ordenação (direita) */}
        <div className="space-y-3">
          {/* Filtros em pílulas arredondadas */}
          <div className="flex flex-wrap items-center gap-2">
            {filtrosDisponiveis.map((f) => {
              const ativo = filtroAtivo === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setFiltroAtivo(f.key)}
                  className={`px-3.5 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    ativo
                      ? "bg-brand text-white border border-brand"
                      : "bg-white border border-slate-300 text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          {/* Linha de Ordenação à direita */}
          <div className="flex items-center justify-end gap-1.5">
            <span className="text-xs text-slate-400 mr-1">Ordenar:</span>
            {(
              [
                { key: "recente", label: "Recente" },
                { key: "votos", label: "Votos" },
                { key: "sem-resposta", label: "Sem resposta" },
              ] as { key: OrdenacaoKey; label: string }[]
            ).map((ord) => {
              const isSelected = ordenacao === ord.key;
              return (
                <button
                  key={ord.key}
                  type="button"
                  onClick={() => setOrdenacao(ord.key)}
                  className={`px-2.5 py-1 rounded text-xs transition-colors cursor-pointer ${
                    isSelected
                      ? "border border-slate-800 text-slate-900 font-semibold bg-slate-50"
                      : "border border-slate-300 text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {ord.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Lista de Cards de Dúvidas */}
        <div className="space-y-3 pt-1">
          {duvidasFiltradasEOrdenadas.length === 0 ? (
            <div className="border border-dashed border-slate-200 rounded-xl p-8 text-center text-xs text-slate-500">
              Nenhuma dúvida encontrada para o filtro selecionado.
            </div>
          ) : (
            duvidasFiltradasEOrdenadas.map((duvida) => (
              <DuvidaCard key={duvida.id} duvida={duvida} />
            ))
          )}
        </div>
      </div>

      {/* Modal de Nova Pergunta (exclusivo para ALUNO) */}
      {role === "ALUNO" && (
        <NovaPerguntaModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onCreate={handleCreateDuvida}
          autorNome={autorNome}
        />
      )}
    </div>
  );
}
