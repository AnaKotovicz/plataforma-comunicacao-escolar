"use client";

import React, { use } from "react";
import Link from "next/link";
import { Blocks, ArrowLeft } from "lucide-react";

interface ModuloConfig {
  nome: string;
  badge: string;
  descricao?: string;
}

const MODULOS_CONFIG: Record<string, ModuloConfig> = {
  agenda: {
    nome: "Agenda",
    badge: "Módulo Acadêmico • Agenda",
  },
  comunicados: {
    nome: "Comunicados",
    badge: "Módulo Acadêmico • Comunicados",
  },
  calendario: {
    nome: "Calendário",
    badge: "Módulo Acadêmico • Calendário",
  },
  notas: {
    nome: "Notas",
    badge: "Módulo Acadêmico • Notas",
  },
  horarios: {
    nome: "Horários",
    badge: "Módulo Acadêmico • Horários",
  },
  turmas: {
    nome: "Turmas",
    badge: "Módulo Acadêmico • Turmas",
  },
  "lancamento-notas": {
    nome: "Lançamento de Notas",
    badge: "Módulo Acadêmico • Lançamento de Notas",
  },
  "diario-classe": {
    nome: "Diário de Classe",
    badge: "Módulo Acadêmico • Diário de Classe",
  },
  ocorrencias: {
    nome: "Ocorrências",
    badge: "Módulo • Ocorrências",
    descricao:
      "Os registros disciplinares, acompanhamentos pedagógicos e ocorrências escolares serão sincronizados automaticamente com o sistema de gestão da ZenixCode. Assim que a integração for concluída, os dados de Ocorrências estarão disponíveis em tempo real por aqui.",
  },
  ocorrencia: {
    nome: "Ocorrências",
    badge: "Módulo • Ocorrências",
    descricao:
      "Os registros disciplinares, acompanhamentos pedagógicos e ocorrências escolares serão sincronizados automaticamente com o sistema de gestão da ZenixCode. Assim que a integração for concluída, os dados de Ocorrências estarão disponíveis em tempo real por aqui.",
  },
  configuracoes: {
    nome: "Configurações",
    badge: "Sistema • Configurações",
    descricao:
      "A sincronização de preferências da conta, notificações e permissões será integrada diretamente com a plataforma da ZenixCode. Assim que a integração for concluída, as opções de Configurações estarão disponíveis em tempo real por aqui.",
  },
  "central-ajuda": {
    nome: "Central de Ajuda",
    badge: "Suporte • Central de Ajuda",
    descricao:
      "A base de conhecimento, tutoriais e suporte técnico serão sincronizados com a plataforma de atendimento da ZenixCode. Assim que a integração for concluída, a Central de Ajuda estará disponível por aqui.",
  },
};

export default function ModuloAcademicoPage({
  params,
}: {
  params: Promise<{ modulo: string }>;
}) {
  const { modulo } = use(params);
  const slug = decodeURIComponent(modulo).toLowerCase();
  const config = MODULOS_CONFIG[slug];

  const nomeDoModulo =
    config?.nome ??
    slug
      .split("-")
      .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
      .join(" ");

  const badgeTexto = config?.badge ?? `Módulo Acadêmico • ${nomeDoModulo}`;

  return (
    <div className="flex-1 min-w-0 w-full h-full overflow-y-auto pb-10 pr-2">
      <div className="rounded-2xl border border-slate-100 bg-white p-8 sm:p-12 text-center shadow-sm flex flex-col items-center space-y-4 w-full">
        {/* Badge identificador do módulo acessado */}
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/70">
          {badgeTexto}
        </span>

        {/* Ícone de integração */}
        <div className="w-14 h-14 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center">
          <Blocks className="w-7 h-7" />
        </div>

        {/* Título principal */}
        <h1 className="text-lg sm:text-xl font-bold text-slate-900">
          Aguardando integração com a plataforma da ZenixCode
        </h1>

        {/* Texto explicativo */}
        {config?.descricao ? (
          <p className="text-xs sm:text-sm text-slate-500 max-w-lg leading-relaxed">
            {config.descricao}
          </p>
        ) : (
          <p className="text-xs sm:text-sm text-slate-500 max-w-lg leading-relaxed">
            Este módulo acadêmico será sincronizado automaticamente com o sistema
            de gestão escolar da ZenixCode. Assim que a integração for concluída,
            os dados de <strong className="text-slate-700">{nomeDoModulo}</strong>{" "}
            estarão disponíveis em tempo real por aqui.
          </p>
        )}

        {/* Pílula inferior de status */}
        <span className="inline-block px-3.5 py-1 rounded-full text-[11px] font-semibold bg-slate-50 border border-slate-200 text-slate-600">
          Integração Pendente • ZenixCode
        </span>

        {/* Botão discreto Voltar ao Início */}
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Voltar ao Início</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
