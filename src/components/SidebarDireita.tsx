"use client";

import { useRole } from "../context/RoleContext";
import { Calendar, Users } from "lucide-react";

export function SidebarDireita() {
  const { role } = useRole();

  const dataByRole = {
    ALUNO: {
      eventosTitulo: "Próximas Provas & Entregas",
      eventos: [
        { titulo: "Prova de Matemática", data: "10 out" },
        { titulo: "Entrega Projeto de Artes", data: "15 out" },
        { titulo: "Simulado Geral ENEM", data: "20 out" },
      ],
      comunidadesTitulo: "Minhas Disciplinas & Fóruns",
      comunidades: [
        "Física Geral - 3º B",
        "Matemática & Raciocínio",
        "Redação Nota 1000",
      ],
    },
    PROFESSOR: {
      eventosTitulo: "Prazos & Agenda Docente",
      eventos: [
        { titulo: "Fechamento de Notas Bimestrais", data: "05 nov" },
        { titulo: "Conselho de Classe do 3º Ano", data: "12 nov" },
        { titulo: "Reunião de Área (Exatas)", data: "18 nov" },
      ],
      comunidadesTitulo: "Turmas Sob Minha Gestão",
      comunidades: [
        "3º Ano B - Física Teórica",
        "3º Ano A - Laboratório",
        "Coordenação Pedagógica CEPI",
      ],
    },
    PAI: {
      eventosTitulo: "Calendário Escolar da Família",
      eventos: [
        { titulo: "3ª Reunião de Pais e Mestres", data: "08 nov" },
        { titulo: "Publicação do Boletim Escolar", data: "14 nov" },
        { titulo: "Feira de Ciências & Cultura", data: "25 nov" },
      ],
      comunidadesTitulo: "Canais de Comunicação",
      comunidades: [
        "Portal da Coordenação Pedagógica",
        "Comunidade de Pais - 3º Ano B",
        "Secretaria & Atendimento",
      ],
    },
  }[role || "ALUNO"];

  return (
    <aside className="w-72 shrink-0 hidden lg:block space-y-6">
      {/* Widget 1: Próximos Eventos */}
      <div className="bg-surface-card p-5 rounded-2xl border border-surface-border shadow-card space-y-4">
        <h3 className="text-xs font-bold text-content-secondary uppercase tracking-wider flex items-center gap-2">
          <Calendar className="w-3.5 h-3.5 text-brand" />
          <span>{dataByRole.eventosTitulo}</span>
        </h3>
        <div className="space-y-3">
          {dataByRole.eventos.map((evento, idx) => (
            <div
              key={idx}
              className="flex justify-between items-center text-xs pb-2 border-b border-dashed border-surface-border last:border-0 last:pb-0"
            >
              <span className="font-semibold text-content-primary">{evento.titulo}</span>
              <span className="text-content-secondary font-medium shrink-0 ml-2">{evento.data}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Widget 2: Comunidades / Turmas (favoritadas) */}
      <div className="bg-surface-card p-5 rounded-2xl border border-surface-border shadow-card space-y-4">
        <h3 className="text-xs font-bold text-content-secondary uppercase tracking-wider flex items-center gap-2">
          <Users className="w-3.5 h-3.5 text-brand" />
          <span>{dataByRole.comunidadesTitulo}</span>
        </h3>
        <div className="space-y-3">
          {dataByRole.comunidades.map((item, idx) => (
            <div
              key={idx}
              className="text-xs font-semibold text-content-secondary hover:text-brand cursor-pointer pb-2 border-b border-dashed border-surface-border last:border-0 last:pb-0 transition-colors"
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
