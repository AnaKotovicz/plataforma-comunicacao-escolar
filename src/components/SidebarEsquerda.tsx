"use client";

import {
  Home,
  Users,
  HelpCircle,
  User,
  Sparkles,
  ShieldCheck,
  Bot,
} from "lucide-react";
import { useRole } from "../context/RoleContext";

// Criei a interface para receber os dados da página pq o usestate tava preso aq e a pagina n sabe oq foi clicado
interface SidebarEsquerdaI {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

// Chama activeTab e onTabChange aqui
export function SidebarEsquerda({activeTab, onTabChange}: SidebarEsquerdaI) {
  const { role } = useRole();

  // Itens comuns da navegação (Todos as "visões" tem acesso a esses itens)
  const baseMenuItems = [
    { id: "feed", label: "Início (Feed)", icon: Home },
    { id: "comunidades", label: "Hub de Comunidades", icon: Users },
  ];

  // Regra 3: Na visão dos pais RETIRAR o card/item de "Tirar-Dúvidas" (apenas Aluno e Professor acessam)
  const canAccessDuvidas = role !== "PAI";

  // Regra 2: Na visão do professor ADICIONAR "Moderação com IA" APENAS PARA OS PROFESSORES
  const canAccessModeracaoIA = role === "PROFESSOR";

  const menuItems = [
    ...baseMenuItems,
    ...(canAccessDuvidas
      ? [{ id: "duvidas", label: "Tirar-Dúvidas", icon: HelpCircle }]
      : []),
    ...(canAccessModeracaoIA
      ? [
          {
            id: "moderacao",
            label: "Moderação com IA",
            icon: Sparkles,
            badge: "IA",
          },
        ]
      : []),
    { id: "perfil", label: "Perfil", icon: User },
  ];

  return (
    <aside className="w-60 shrink-0 hidden md:block space-y-4">
      {/* Navegação Principal */}
      <nav className="space-y-1.5">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          const badge = "badge" in item ? item.badge : undefined;

          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs font-semibold transition-all select-none ${
                isActive
                  ? "bg-brand-soft text-brand-dark border border-brand/30 shadow-card"
                  : "text-content-secondary hover:bg-surface-subtle hover:text-content-primary"
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon
                  className={`w-4 h-4 ${
                    isActive
                      ? "text-brand stroke-[2.2]"
                      : "text-content-secondary stroke-[1.8]"
                  }`}
                />
                <span>{item.label}</span>
              </div>

              {badge && (
                <span className="text-[10px] font-bold bg-brand text-white px-1.5 py-0.2 rounded-md">
                  {badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Card Exclusivo Informativo: "Moderação com IA" (Apenas para a Visão dos Professores) (Uma breve descrição do que se trata a moderação com IA) */}
      {role === "PROFESSOR" && (
        <div className="p-4 rounded-2xl bg-gradient-to-br from-brand-soft/40 via-surface-card to-surface-card border border-brand/30 shadow-card space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-brand text-white flex items-center justify-center shadow-xs">
                <Sparkles className="w-3.5 h-3.5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-content-primary">
                  Moderação com IA
                </h4>
                <span className="text-[10px] text-content-secondary">
                  Painel do Docente
                </span>
              </div>
            </div>
            <span className="w-2 h-2 rounded-full bg-brand animate-pulse" />
          </div>

          <p className="text-[11px] text-content-secondary leading-relaxed">
            A IA do CEPI monitora postagens e comentários em tempo real, alertando sobre dúvidas prioritárias e conformidade.
          </p>

          <div className="pt-2 border-t border-surface-border flex items-center justify-between text-[11px] font-semibold text-brand-dark">
            <span>Status da Rede</span>
            <span className="text-brand-dark bg-brand-soft border border-brand/20 px-2 py-0.5 rounded-full text-[10px]">
              100% Conforme
            </span>
          </div>
        </div>
      )}
    </aside>
  );
}
