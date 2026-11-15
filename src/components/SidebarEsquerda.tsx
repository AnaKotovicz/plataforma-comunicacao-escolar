"use client";

import { useState } from "react";
import {
  Home,
  Users,
  HelpCircle,
  User,
  ChevronDown,
  NotebookText,
  Megaphone,
  Calendar,
  ClipboardList,
  Clock,
  BookOpen,
  FileCheck,
  NotebookPen,
  AlertCircle,
  Settings,
  LogOut,
} from "lucide-react";
<<<<<<< HEAD
import { useRole } from "../context/RoleContext";
=======
import { useRole } from "@/context/RoleContext";
>>>>>>> develop

// Criei a interface para receber os dados da página pq o usestate tava preso aq e a pagina n sabe oq foi clicado
interface SidebarEsquerdaI {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

// Chama activeTab e onTabChange aqui
export function SidebarEsquerda({activeTab, onTabChange}: SidebarEsquerdaI) {
  const { role } = useRole();
<<<<<<< HEAD
=======
  const [activeTab, setActiveTab] = useState("feed");
  const [isAcademicoOpen, setIsAcademicoOpen] = useState(true);
>>>>>>> develop

  // Itens comuns da navegação principal
  const canAccessDuvidas = role !== "PAI";

  const mainMenuItems = [
    { id: "feed", label: "Início (Feed)", icon: Home },
    { id: "comunidades", label: "Hub de Comunidades", icon: Users },
    ...(canAccessDuvidas
      ? [{ id: "duvidas", label: "Tirar-Dúvidas", icon: HelpCircle }]
      : []),
    { id: "perfil", label: "Perfil", icon: User },
  ];

  // Itens do módulo Acadêmico para Aluno
  const alunoAcademicoItems = [
    { id: "agenda", label: "Agenda", icon: NotebookText },
    { id: "comunicados", label: "Comunicados", icon: Megaphone },
    { id: "calendario", label: "Calendário", icon: Calendar },
    { id: "notas", label: "Notas", icon: ClipboardList },
    { id: "horarios", label: "Horários", icon: Clock },
  ];

  // Itens do módulo Acadêmico para Professor
  const professorAcademicoItems = [
    { id: "turmas", label: "Turmas", icon: BookOpen },
    { id: "lancamento-notas", label: "Lançamento de Notas", icon: FileCheck },
    { id: "diario-classe", label: "Diário de Classe", icon: NotebookPen },
    { id: "horarios", label: "Horários", icon: Clock },
  ];

  const academicoItems =
    role === "PROFESSOR"
      ? professorAcademicoItems
      : role === "ALUNO"
      ? alunoAcademicoItems
      : [];

  // Itens do módulo Sistema & Conta (Aluno e Professor)
  const sistemaItems = [
    { id: "ocorrencia", label: "Ocorrência", icon: AlertCircle },
    { id: "configuracoes", label: "Configurações", icon: Settings },
    { id: "sair", label: "Sair", icon: LogOut },
  ];

  return (
    <aside className="w-60 shrink-0 hidden md:flex flex-col gap-4">
      {/* Card 1 - Navegação Principal */}
      <nav className="bg-white p-3 rounded-2xl border border-slate-200/80 shadow-sm space-y-1">
        {mainMenuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
<<<<<<< HEAD
              onClick={() => onTabChange(item.id)}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs font-semibold transition-all select-none ${
=======
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-semibold text-sm transition-all select-none whitespace-nowrap ${
>>>>>>> develop
                isActive
                  ? "bg-brand-soft text-brand border border-brand/20"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900 border border-transparent"
              }`}
            >
              <Icon
                className={`w-5 h-5 shrink-0 ${
                  isActive
                    ? "text-brand stroke-[2.2]"
                    : "text-slate-500 stroke-[1.8]"
                }`}
              />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Card 2 - Dropdown Acadêmico (Visão de ALUNO e PROFESSOR) */}
      {(role === "ALUNO" || role === "PROFESSOR") && (
        <div className="bg-white p-3 rounded-2xl border border-slate-200/80 shadow-sm">
          <button
            type="button"
            onClick={() => setIsAcademicoOpen(!isAcademicoOpen)}
            className="w-full font-bold text-slate-700 flex items-center justify-between px-2 py-1.5 transition-colors select-none"
          >
            <span className="text-sm">Acadêmico</span>
            <ChevronDown
              className={`w-4 h-4 text-slate-500 transition-transform duration-200 ${
                isAcademicoOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {isAcademicoOpen && (
            <div className="mt-1 space-y-1">
              {academicoItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-semibold text-sm transition-all select-none whitespace-nowrap ${
                      isActive
                        ? "bg-brand-soft text-brand border border-brand/20"
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900 border border-transparent"
                    }`}
                  >
                    <Icon
                      className={`w-5 h-5 shrink-0 ${
                        isActive
                          ? "text-brand stroke-[2.2]"
                          : "text-slate-500 stroke-[1.8]"
                      }`}
                    />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Card 3 - Sistema & Conta (Fluido - ALUNO e PROFESSOR) */}
      {(role === "ALUNO" || role === "PROFESSOR") && (
        <div className="bg-white p-3 rounded-2xl border border-slate-200/80 shadow-sm space-y-1">
          {sistemaItems.map((item) => {
            const Icon = item.icon;
            const isLogout = item.id === "sair";
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-semibold text-sm transition-all select-none whitespace-nowrap ${
                  isLogout
                    ? "text-red-600 hover:bg-red-50 hover:text-red-700 border border-transparent"
                    : isActive
                    ? "bg-brand-soft text-brand border border-brand/20"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900 border border-transparent"
                }`}
              >
                <Icon
                  className={`w-5 h-5 shrink-0 ${
                    isLogout
                      ? "text-red-600 stroke-2"
                      : isActive
                      ? "text-brand stroke-[2.2]"
                      : "text-slate-500 stroke-[1.8]"
                  }`}
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </aside>
  );
}
