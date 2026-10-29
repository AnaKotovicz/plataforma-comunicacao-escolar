"use client";

import { useRole } from "../context/RoleContext";
import { GraduationCap, BookOpen, ShieldCheck } from "lucide-react";

export default function Home() {
  const { role } = useRole();

  const roleInfo = {
    ALUNO: {
      badge: "Visão do Aluno",
      title: "Olá, Helena! Pronto para continuar aprendendo?",
      subtitle:
        "Acesse seus materiais de aula, participe dos fóruns de discussão e acompanhe suas atividades escolares.",
      icon: GraduationCap,
    },
    PROFESSOR: {
      badge: "Painel do Docente",
      title: "Bem-vindo de volta, Professor!",
      subtitle:
        "Gerencie suas turmas, publique avisos no mural e responda às dúvidas dos alunos nos tópicos ativos.",
      icon: BookOpen,
    },
    PAI: {
      badge: "Portal do Responsável",
      title: "Acompanhamento Escolar Integrado",
      subtitle:
        "Consulte avisos da coordenação pedagógica, horários de aula e o rendimento escolar dos seus dependentes.",
      icon: ShieldCheck,
    },
  }[role];

  const CurrentIcon = roleInfo.icon;

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Banner de Boas-Vindas Padronizado com Design Tokens */}
      <section className="p-6 sm:p-8 rounded-xl bg-surface-card border border-surface-border shadow-card transition-all">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-lg bg-brand-soft text-brand-dark flex items-center justify-center shrink-0 border border-brand/20">
            <CurrentIcon className="w-6 h-6 stroke-[2]" />
          </div>
          <div>
            <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-surface-subtle text-content-secondary border border-surface-border mb-2.5">
              {roleInfo.badge}
            </span>
            <h1 className="text-xl sm:text-2xl font-bold text-content-primary tracking-tight">
              {roleInfo.title}
            </h1>
            <p className="text-sm text-content-secondary mt-1.5 max-w-2xl leading-relaxed">
              {roleInfo.subtitle}
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
