"use client";

import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import {
  Home,
  Users,
  HelpCircle,
  User,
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
import { useRole } from "../context/RoleContext";

export function SidebarEsquerda() {
  const { role, logout, isMobileMenuOpen, closeMobileMenu } = useRole();
  const router = useRouter();
  const pathname = usePathname();

  const canAccessDuvidas = role !== "PAI";

  const mainMenuItems = [
    { id: "feed", label: "Início (Feed)", icon: Home, href: "/" },
    { id: "comunidades", label: "Hub de Comunidades", icon: Users, href: "/comunidades" },
    ...(canAccessDuvidas
      ? [{ id: "duvidas", label: "Tirar-Dúvidas", icon: HelpCircle, href: "/duvidas" }]
      : []),
    { id: "perfil", label: "Perfil", icon: User, href: "/perfil" },
  ];

  const alunoAcademicoItems = [
    { id: "agenda", label: "Agenda", icon: NotebookText, href: "/academico/agenda" },
    { id: "comunicados", label: "Comunicados", icon: Megaphone, href: "/academico/comunicados" },
    { id: "calendario", label: "Calendário", icon: Calendar, href: "/academico/calendario" },
    { id: "notas", label: "Notas", icon: ClipboardList, href: "/academico/notas" },
    { id: "horarios", label: "Horários", icon: Clock, href: "/academico/horarios" },
  ];

  const professorAcademicoItems = [
    { id: "turmas", label: "Turmas", icon: BookOpen, href: "/academico/turmas" },
    { id: "lancamento-notas", label: "Lançamento de Notas", icon: FileCheck, href: "/academico/lancamento-notas" },
    { id: "diario-classe", label: "Diário de Classe", icon: NotebookPen, href: "/academico/diario-classe" },
    { id: "horarios", label: "Horários", icon: Clock, href: "/academico/horarios" },
  ];

  const academicoItems =
    role === "PROFESSOR"
      ? professorAcademicoItems
      : role === "ALUNO"
      ? alunoAcademicoItems
      : [];

  const sistemaItems = [
    { id: "ocorrencia", label: "Ocorrência", icon: AlertCircle, href: "/academico/ocorrencias" },
    { id: "configuracoes", label: "Configurações", icon: Settings, href: "/academico/configuracoes" },
    { id: "sair", label: "Sair", icon: LogOut, href: "/selecionar-perfil" },
  ];

  const sidebarContent = (
    <>
      {/* Card 1 - Navegação Principal */}
      <nav className="bg-white p-3 rounded-2xl border border-slate-200/80 shadow-sm space-y-1">
        {mainMenuItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.id}
              href={item.href}
              onClick={closeMobileMenu}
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
            </Link>
          );
        })}
      </nav>

      {/* Card 2 - Acadêmico */}
      {(role === "ALUNO" || role === "PROFESSOR") && (
        <div className="bg-white p-3 rounded-2xl border border-slate-200/80 shadow-sm">
          <div className="w-full font-bold text-slate-700 px-2 py-1.5 select-none">
            <span className="text-sm">Acadêmico</span>
          </div>

          <div className="mt-1 space-y-1">
            {academicoItems.map((item) => {
              const Icon = item.icon;
              const isActive =
                pathname === item.href || pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={closeMobileMenu}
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
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {/* Card 3 - Sistema & Conta (Visível em Aluno, Professor e Pai) */}
      <div className="bg-white p-3 rounded-2xl border border-slate-200/80 shadow-sm space-y-1">
        {sistemaItems.map((item) => {
          const Icon = item.icon;
          const isLogout = item.id === "sair";
          const isActive =
            !isLogout &&
            (pathname === item.href || pathname.startsWith(`${item.href}/`));

          if (isLogout) {
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  closeMobileMenu();
                  logout();
                  router.push("/selecionar-perfil");
                }}
                className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-semibold text-sm transition-all select-none whitespace-nowrap text-red-600 hover:bg-red-50 hover:text-red-700 border border-transparent cursor-pointer"
              >
                <Icon className="w-5 h-5 shrink-0 text-red-600 stroke-2" />
                <span>{item.label}</span>
              </button>
            );
          }

          return (
            <Link
              key={item.id}
              href={item.href}
              onClick={closeMobileMenu}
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
            </Link>
          );
        })}
      </div>
    </>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-60 shrink-0 flex-col gap-4 h-full overflow-y-auto">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer & Overlay */}
      {isMobileMenuOpen && (
        <>
          <div
            onClick={closeMobileMenu}
            aria-hidden="true"
            className="fixed inset-0 bg-slate-900/40 z-40 md:hidden"
          />
          <aside className="fixed top-16 left-0 bottom-0 w-72 bg-slate-50 p-4 z-50 overflow-y-auto flex flex-col gap-4 shadow-xl md:hidden">
            {sidebarContent}
          </aside>
        </>
      )}
    </>
  );
}
