"use client";

import React from "react";
import { useRouter } from "next/navigation";
import {
  GraduationCap,
  BookOpen,
  ShieldCheck,
  TrendingUp,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { Role } from "@/context/RoleContext";

interface ProfileOption {
  role: Role;
  title: string;
  badge: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  accentColor: string;
  iconBg: string;
  hoverBorder: string;
}

const PROFILE_OPTIONS: ProfileOption[] = [
  {
    role: "ALUNO",
    title: "Aluno",
    badge: "Visão do Estudante",
    description: "Acesse seus materiais, notas e atividades",
    icon: GraduationCap,
    accentColor: "text-[#00B74A]",
    iconBg: "bg-emerald-50 text-[#00B74A] border-emerald-200/60",
    hoverBorder: "hover:border-[#00B74A]/80 hover:shadow-emerald-500/10",
  },
  {
    role: "PROFESSOR",
    title: "Professor",
    badge: "Painel Docente",
    description: "Carlos Mendes (Professor de Física) • Gerencie turmas, diários e lançamentos",
    icon: BookOpen,
    accentColor: "text-blue-600",
    iconBg: "bg-blue-50 text-blue-600 border-blue-200/60",
    hoverBorder: "hover:border-blue-500/80 hover:shadow-blue-500/10",
  },
  {
    role: "PAI",
    title: "Pai / Responsável",
    badge: "Canal da Família",
    description: "Acompanhe o rendimento e comunicados",
    icon: ShieldCheck,
    accentColor: "text-indigo-600",
    iconBg: "bg-indigo-50 text-indigo-600 border-indigo-200/60",
    hoverBorder: "hover:border-indigo-500/80 hover:shadow-indigo-500/10",
  },
];

export default function SelecionarPerfilPage() {
  const router = useRouter();

  const handleSelectProfile = (role: Role) => {
    router.push(`/login?role=${role}`);
  };

  return (
    <div className="bg-slate-50 min-h-screen flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-5xl mx-auto space-y-10 py-8">
        
        {/* Cabeçalho da Página */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          {/* Logo RiseUp */}
          <div className="inline-flex items-center gap-2.5 px-4 py-2 bg-white rounded-2xl border border-slate-200/80 shadow-sm mb-2">
            <div className="w-8 h-8 rounded-xl bg-brand text-white flex items-center justify-center shadow-xs">
              <TrendingUp className="w-4 h-4 stroke-[2.4]" />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-base font-bold tracking-tight text-slate-900">
                Cepi<span className="text-brand">dit</span>
              </span>
              <span className="text-xs text-slate-400 font-medium">•</span>
              <span className="text-xs font-semibold text-slate-500">CEPI Expansão</span>
            </div>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            Selecione seu perfil de acesso
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Escolha como você deseja entrar na plataforma educacional para ter acesso à sua experiência personalizada.
          </p>
        </div>

        {/* Grade com os 3 Cards de Perfis */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {PROFILE_OPTIONS.map((option) => {
            const Icon = option.icon;

            return (
              <div
                key={option.role}
                onClick={() => handleSelectProfile(option.role)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleSelectProfile(option.role);
                  }
                }}
                className={`group relative bg-white p-7 sm:p-8 rounded-2xl border border-slate-200/80 shadow-sm transition-all duration-200 cursor-pointer flex flex-col justify-between hover:shadow-lg hover:-translate-y-1 ${option.hoverBorder}`}
              >
                <div className="space-y-5">
                  {/* Topo do Card: Ícone e Badge */}
                  <div className="flex items-center justify-between">
                    <div
                      className={`w-14 h-14 rounded-2xl border flex items-center justify-center transition-transform group-hover:scale-105 duration-200 ${option.iconBg}`}
                    >
                      <Icon className="w-7 h-7 stroke-[2.2]" />
                    </div>

                    <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 border border-slate-200/60">
                      {option.badge}
                    </span>
                  </div>

                  {/* Título e Descrição */}
                  <div className="space-y-2">
                    <h2 className="text-xl font-bold text-slate-900 group-hover:text-slate-950 transition-colors">
                      {option.title}
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {option.description}
                    </p>
                  </div>
                </div>

                {/* Botão de Ação no Rodapé do Card */}
                <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-700 group-hover:text-brand transition-colors">
                  <span>Acessar como {option.title}</span>
                  <div className="w-8 h-8 rounded-xl bg-slate-100 group-hover:bg-[#E6F8ED] group-hover:text-brand flex items-center justify-center transition-all duration-200">
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Rodapé Informativo */}
        <div className="text-center text-xs text-slate-400 pt-4 flex items-center justify-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-brand" />
          <span>Plataforma integrada de aprendizado CEPI Expansão • 2026</span>
        </div>

      </div>
    </div>
  );
}
