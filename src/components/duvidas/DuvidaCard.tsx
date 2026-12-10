"use client";

import Link from "next/link";
import { Duvida } from "@/mocks/duvidasMock";
import { getPerfilHref } from "@/mocks/perfisPublicosMock";
import { useRole } from "@/context/RoleContext";

interface DuvidaCardProps {
  duvida: Duvida;
}

export function DuvidaCard({ duvida }: DuvidaCardProps) {
  const { role } = useRole();
  const currentUserName =
    role === "PROFESSOR"
      ? "Carlos Mendes"
      : role === "PAI"
      ? "Roberto Marques"
      : "Pedro Marques";
  const {
    id,
    titulo,
    votos,
    respostasCount,
    temRespostaAceita,
    tags,
    autor,
    tempo,
    visualizacoes,
  } = duvida;

  const tempoFormatado = tempo.startsWith("há ") ? tempo : `há ${tempo}`;

  return (
    <article className="bg-white border border-slate-200 rounded-xl p-4 flex gap-4 hover:border-slate-300 transition">
      {/* Coluna Esquerda: Métricas */}
      <div className="w-24 shrink-0 flex flex-col items-center justify-center border-r border-slate-100 pr-4">
        <div className="flex flex-col items-center leading-tight">
          <span className="text-base font-bold text-slate-900">{votos}</span>
          <span className="text-[10px] uppercase tracking-wider text-slate-400 mt-0.5">
            VOTOS
          </span>
        </div>

        {/* Caixa inferior de status de respostas */}
        {temRespostaAceita ? (
          <div className="w-full py-1.5 px-2 rounded-lg text-center mt-2 bg-brand text-white flex flex-col items-center leading-tight">
            <span className="text-xs font-bold">{respostasCount}</span>
            <span className="text-[10px] font-bold tracking-wide">
              ✓ ACEITA
            </span>
          </div>
        ) : respostasCount > 0 ? (
          <div className="w-full py-1.5 px-2 rounded-lg text-center mt-2 border border-emerald-500/60 text-emerald-700 bg-emerald-50/30 flex flex-col items-center leading-tight">
            <span className="text-xs font-bold">{respostasCount}</span>
            <span className="text-[10px] font-medium uppercase">RESPOSTAS</span>
          </div>
        ) : (
          <div className="w-full py-1.5 px-2 rounded-lg text-center mt-2 border border-dashed border-slate-300 text-slate-400 flex flex-col items-center leading-tight">
            <span className="text-xs font-bold">0</span>
            <span className="text-[10px] font-medium uppercase">RESPOSTAS</span>
          </div>
        )}
      </div>

      {/* Coluna Direita: Conteúdo */}
      <div className="flex-1 min-w-0 flex flex-col justify-center">
        <Link
          href={`/duvidas/${id}`}
          className="font-semibold text-slate-900 hover:text-brand transition text-sm md:text-base leading-snug"
        >
          {titulo}
        </Link>

        <div className="flex flex-wrap gap-1.5 my-2">
          {tags.map((tag, index) => (
            <span
              key={`${id}-tag-${index}`}
              className="bg-slate-50 border border-slate-300 text-slate-600 text-xs px-2 py-0.5 rounded font-mono"
            >
              [{tag}]
            </span>
          ))}
        </div>

        <p className="text-xs text-slate-400">
          por{" "}
          <Link
            href={getPerfilHref(autor, currentUserName)}
            onClick={(e) => e.stopPropagation()}
            className="text-slate-600 font-semibold hover:underline hover:text-emerald-600 transition-colors"
          >
            {autor}
          </Link>{" "}
          · {tempoFormatado} · {visualizacoes} visualizações
        </p>
      </div>
    </article>
  );
}
