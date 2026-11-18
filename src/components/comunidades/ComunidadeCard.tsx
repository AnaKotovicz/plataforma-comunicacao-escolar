"use client";

import { useRouter } from "next/navigation";
import { CategoriaComunidade } from "@/mocks/comunidadesMock";

export interface ComunidadeCardProps {
  id: string;
  titulo: string;
  membros: number;
  categoria: CategoriaComunidade;
  bannerClass?: string;
  novosPosts?: number;
}

const CATEGORIA_STYLES: Record<CategoriaComunidade, string> = {
  Turma: "border-emerald-500 text-emerald-600 bg-emerald-50/50",
  Temática: "border-blue-500 text-blue-600 bg-blue-50/50",
  Panela: "border-amber-500 text-amber-600 bg-amber-50/50",
};

export function ComunidadeCard({
  id,
  titulo,
  membros,
  categoria,
  bannerClass = "bg-gradient-to-br from-emerald-100 to-teal-200",
  novosPosts,
}: ComunidadeCardProps) {
  const router = useRouter();

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => router.push(`/comunidades/${id}`)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          router.push(`/comunidades/${id}`);
        }
      }}
      className="bg-white border border-slate-200 rounded-xl overflow-hidden hover:shadow-md transition cursor-pointer flex flex-col"
    >
      {/* Topo: Banner colorido */}
      <div className={`h-24 relative rounded-t-xl ${bannerClass}`}>
        <div className="absolute inset-0 bg-gradient-to-t from-black/[0.04] to-transparent pointer-events-none" />
        {typeof novosPosts === "number" && novosPosts > 0 && (
          <span className="absolute top-2.5 right-2.5 bg-brand text-white text-xs font-semibold px-2.5 py-0.5 rounded-full shadow-xs">
            {novosPosts} novos
          </span>
        )}
      </div>

      {/* Corpo do Card */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <h3 className="text-slate-900 font-semibold text-sm mb-2 leading-snug">
          {titulo}
        </h3>

        <div className="flex items-center justify-between gap-2 pt-1">
          <span className="text-xs text-slate-500">{membros} membros</span>
          <span
            className={`text-[11px] font-medium px-2.5 py-0.5 rounded border ${CATEGORIA_STYLES[categoria]}`}
          >
            {categoria}
          </span>
        </div>
      </div>
    </div>
  );
}
