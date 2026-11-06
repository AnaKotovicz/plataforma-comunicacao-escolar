"use client";

import React from "react";
import { useRole, UserRole } from "../context/RoleContext";
import { GraduationCap, BookOpen, ShieldCheck, Check } from "lucide-react";

export interface RoleConfig {
  id: UserRole;
  label: string;
  shortLabel: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

  // Lista de papéis disponíveis na aplicação, com suas informações de exibição

export const ROLES: RoleConfig[] = [
  {
    id: "ALUNO",
    label: "Aluno",
    shortLabel: "Aluno",
    description: "Cursos, atividades e comunidade escolar",
    icon: GraduationCap,
  },
  {
    id: "PROFESSOR",
    label: "Professor",
    shortLabel: "Professor",
    description: "Gestão de turmas, aulas e conteúdos",
    icon: BookOpen,
  },
  {
    id: "PAI",
    label: "Pai / Responsável",
    shortLabel: "Responsável",
    description: "Acompanhamento acadêmico e comunicados",
    icon: ShieldCheck,
  },
];

interface RoleSwitcherProps {
  variant?: "segmented" | "cards";
  className?: string;
  onRoleChange?: (role: UserRole) => void;
}

export function RoleSwitcher({
  variant = "segmented",
  className = "",
  onRoleChange,
}: RoleSwitcherProps) {
  const { role, setRole } = useRole();

  const handleSelect = (rId: UserRole) => {
    setRole(rId);
    if (onRoleChange) {
      onRoleChange(rId);
    }
  };

  // Modo em Cards (usado no Drawer Mobile)
  if (variant === "cards") {
    return (
      <div className={`space-y-2 w-full ${className}`}>
        {ROLES.map((r) => {
          const isActive = role === r.id;
          const Icon = r.icon;

          return (
            <button
              key={r.id}
              type="button"
              onClick={() => handleSelect(r.id)}
              className={`w-full flex items-center justify-between p-3 rounded-xl border text-left transition-all ${
                isActive
                  ? "border-brand bg-brand-soft/40 text-content-primary ring-1 ring-brand shadow-card"
                  : "border-surface-border bg-surface-card hover:bg-surface-subtle text-content-secondary"
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                    isActive
                      ? "bg-brand text-white"
                      : "bg-surface-subtle text-content-secondary"
                  }`}
                >
                  <Icon className="w-4 h-4 stroke-2" />
                </div>
                <div>
                  <div className="font-semibold text-xs text-content-primary flex items-center gap-2">
                    {r.label}
                    {isActive && (
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-brand text-white px-1.5 py-0.5 rounded">
                        Ativo
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-content-secondary mt-0.5">
                    {r.description}
                  </p>
                </div>
              </div>
              {isActive && (
                <Check className="w-4 h-4 text-brand shrink-0" />
              )}
            </button>
          );
        })}
      </div>
    );
  }

  // Segmented Control (Padrão para Header Desktop / Tablet)
  return (
    <div
      role="tablist"
      aria-label="Alternar perfil de usuário"
      className={`inline-flex items-center p-1 bg-surface-subtle border border-surface-border rounded-xl gap-1 ${className}`}
    >
      {ROLES.map((r) => {
        const isActive = role === r.id;
        const Icon = r.icon;

        return (
          <button
            key={r.id}
            role="tab"
            aria-selected={isActive}
            type="button"
            onClick={() => handleSelect(r.id)}
            className={`group flex items-center gap-2 px-3.5 py-1.5 text-xs rounded-lg font-medium transition-all duration-150 select-none ${
              isActive
                ? "bg-brand text-white font-semibold shadow-card"
                : "text-content-secondary hover:text-content-primary hover:bg-surface-card"
            }`}
          >
            <Icon
              className={`w-3.5 h-3.5 transition-colors ${
                isActive
                  ? "text-white"
                  : "text-content-secondary group-hover:text-content-primary"
              }`}
            />
            <span className="hidden sm:inline">{r.label}</span>
            <span className="inline sm:hidden">{r.shortLabel}</span>
          </button>
        );
      })}
    </div>
  );
}
