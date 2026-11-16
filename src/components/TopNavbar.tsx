"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import {
  Search,
  Bell,
  ChevronDown,
  TrendingUp,
  Menu,
  X,
  User,
  Settings,
  BookOpen,
  HelpCircle,
  LogOut,
  CheckCheck,
} from "lucide-react";
import { useRole } from "../context/RoleContext";

interface NotificationItem {
  id: string;
  sender: string;
  content: string;
  time: string;
  unread: boolean;
  tag: string;
}

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "1",
    sender: "Prof. Ricardo Mendes",
    content: "Publicou um novo material de apoio no fórum de Física Geral.",
    time: "há 15 min",
    unread: true,
    tag: "Física",
  },
  {
    id: "2",
    sender: "Coordenação Pedagógica",
    content: "O cronograma das avaliações do 3º bimestre já está disponível para consulta.",
    time: "há 2h",
    unread: true,
    tag: "Comunicado",
  },
  {
    id: "3",
    sender: "Turma 3º B",
    content: "Nova discussão iniciada: 'Resolução comentada da lista de Química Orgânica'.",
    time: "ontem",
    unread: false,
    tag: "Comunidade",
  },
];

export function TopNavbar() {
  const router = useRouter();
  const pathname = usePathname();
  const { role, isAuthenticated, logout } = useRole();

  // Estados de controle
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);

  // Referências para detecção de clique externo
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const notificationsRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => n.unread).length;

  // Atalhos para o teclado (Escape e Cmd+K / Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsNotificationsOpen(false);
        setIsProfileOpen(false);
        setIsSearchFocused(false);
        setIsMobileMenuOpen(false);
        setIsMobileSearchOpen(false);
      }

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
        setIsSearchFocused(true);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Função para fechar popovers ao clicar fora
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;

      if (
        notificationsRef.current &&
        !notificationsRef.current.contains(target)
      ) {
        setIsNotificationsOpen(false);
      }

      if (profileRef.current && !profileRef.current.contains(target)) {
        setIsProfileOpen(false);
      }

      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(target)
      ) {
        setIsSearchFocused(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const markAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, unread: false } : n))
    );
  };

  // Rótulo amigável para o cargo
  const roleDisplayLabel =
    role === "ALUNO"
      ? "Aluno"
      : role === "PROFESSOR"
      ? "Professor"
      : role === "PAI"
      ? "Responsável"
      : "Visitante";

  // Oculta a TopNavbar se o usuário não estiver autenticado ou estiver nas rotas de login/seleção
  if (!isAuthenticated || pathname === "/selecionar-perfil" || pathname === "/login") {
    return null;
  }

  return (
    <header className="sticky top-0 z-50 w-full bg-surface-card/95 backdrop-blur-md border-b border-surface-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-3 sm:gap-4">
          
          {/* ============================================================== */}
          {/* LADO ESQUERDO: Logótipo + Identificação Institucional          */}
          {/* ============================================================== */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Botão Menu Hambúrguer (Mobile) */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={isMobileMenuOpen}
              className="md:hidden p-2 text-content-secondary hover:text-content-primary hover:bg-surface-subtle rounded-xl border border-surface-border transition-colors"
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>

            {/* Logótipo RiseUp */}
            <Link
              href="/"
              className="group flex items-center gap-2.5 transition-transform active:scale-[0.98]"
            >
              <div className="w-9 h-9 rounded-xl bg-brand text-white flex items-center justify-center shadow-card group-hover:bg-brand-hover transition-colors">
                <TrendingUp className="w-5 h-5 stroke-[2.4]" />
              </div>
              <div className="flex items-center">
                <span className="text-lg font-bold tracking-tight text-content-primary">
                  Cepi<span className="text-brand">dit</span>
                </span>
                
                {/* Separador e Instituição */}
                <div className="hidden lg:flex items-center gap-2 border-l border-surface-border pl-3 ml-3">
                  <span className="text-[11px] font-medium text-content-secondary tracking-wide">
                    CEPI Expansão Rede Social
                  </span>
                </div>
              </div>
            </Link>
          </div>

          {/* ============================================================== */}
          {/* LADO DIREITO: Busca, Notificações e Perfil                     */}
          {/* ============================================================== */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            
            {/* Campo de Busca (Desktop) */}
            <div ref={searchContainerRef} className="relative hidden lg:block w-64 xl:w-72">
              <div
                className={`relative flex items-center bg-surface-subtle border rounded-xl transition-all duration-150 ${
                  isSearchFocused
                    ? "bg-surface-card border-brand ring-1 ring-brand"
                    : "border-surface-border hover:border-content-disabled"
                }`}
              >
                <Search className="w-4 h-4 text-content-disabled ml-3 shrink-0" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setIsSearchFocused(true)}
                  placeholder="Buscar fóruns, aulas, pessoas..."
                  className="w-full pl-2.5 pr-12 py-2 text-xs bg-transparent border-0 focus:outline-none text-content-primary placeholder:text-content-disabled"
                />

                {searchQuery ? (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      searchInputRef.current?.focus();
                    }}
                    className="mr-2 p-0.5 text-content-disabled hover:text-content-secondary transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <kbd className="mr-2.5 text-[10px] font-medium text-content-disabled bg-surface-card border border-surface-border px-1.5 py-0.5 rounded shadow-card pointer-events-none">
                    P
                  </kbd>
                )}
              </div>

              {/* Popover de Sugestões de Busca */}
              {isSearchFocused && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-surface-card rounded-xl shadow-floating border border-surface-border p-2 z-50">
                  <div className="text-[10px] font-semibold text-content-disabled uppercase tracking-wider px-2 py-1">
                    Atalhos de Busca
                  </div>
                  <div className="space-y-0.5">
                    {[
                      { label: "Física Geral • 3º Ano", cat: "Disciplina" },
                      { label: "Prof. Ricardo Mendes", cat: "Docente" },
                      { label: "Avisos da Coordenação", cat: "Mural" },
                    ].map((item, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onMouseDown={() => {
                          setSearchQuery(item.label);
                          setIsSearchFocused(false);
                        }}
                        className="w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs text-content-primary hover:bg-surface-subtle transition-colors text-left"
                      >
                        <span className="font-medium truncate">{item.label}</span>
                        <span className="text-[10px] text-content-disabled shrink-0 ml-2">
                          {item.cat}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Botão de Busca (Mobile / Tablet) */}
            <button
              type="button"
              onClick={() => setIsMobileSearchOpen(!isMobileSearchOpen)}
              aria-label="Abrir pesquisa"
              className="lg:hidden p-2 text-content-secondary hover:text-content-primary hover:bg-surface-subtle rounded-xl border border-transparent hover:border-surface-border transition-colors"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Central de Notificações */}
            <div ref={notificationsRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  setIsNotificationsOpen(!isNotificationsOpen);
                  setIsProfileOpen(false);
                }}
                aria-label={`Notificações: ${unreadCount} não lidas`}
                className={`relative p-2 text-content-secondary hover:text-content-primary hover:bg-surface-subtle rounded-xl border transition-colors ${
                  isNotificationsOpen
                    ? "bg-surface-subtle border-surface-border text-content-primary"
                    : "border-transparent hover:border-surface-border"
                }`}
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-brand rounded-full ring-2 ring-surface-card" />
                )}
              </button>

              {/* Dropdown de Notificações */}
              {isNotificationsOpen && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-surface-card border border-surface-border shadow-floating rounded-xl overflow-hidden z-50">
                  <div className="px-4 py-3 border-b border-surface-border flex items-center justify-between bg-surface-subtle/50">
                    <div className="flex items-center gap-2">
                      <h3 className="text-xs font-bold text-content-primary uppercase tracking-wider">
                        Notificações
                      </h3>
                      {unreadCount > 0 && (
                        <span className="text-[10px] font-semibold bg-brand-soft text-brand-dark px-1.5 py-0.5 rounded-full">
                          {unreadCount} novas
                        </span>
                      )}
                    </div>
                    {unreadCount > 0 && (
                      <button
                        type="button"
                        onClick={markAllAsRead}
                        className="flex items-center gap-1 text-[11px] font-semibold text-brand hover:text-brand-dark transition-colors"
                      >
                        <CheckCheck className="w-3.5 h-3.5" />
                        Marcar lidas
                      </button>
                    )}
                  </div>

                  <div className="max-h-80 overflow-y-auto divide-y divide-surface-border">
                    {notifications.length === 0 ? (
                      <div className="p-6 text-center text-content-disabled text-xs">
                        Nenhuma notificação recente.
                      </div>
                    ) : (
                      notifications.map((n) => (
                        <div
                          key={n.id}
                          onClick={() => markAsRead(n.id)}
                          className={`px-4 py-3 hover:bg-surface-subtle transition-colors cursor-pointer ${
                            n.unread ? "bg-brand-soft/20" : ""
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="text-xs font-semibold text-content-primary">
                              {n.sender}
                            </span>
                            <span className="text-[10px] text-content-disabled shrink-0">
                              {n.time}
                            </span>
                          </div>
                          <p className="text-xs text-content-secondary mt-1 leading-relaxed">
                            {n.content}
                          </p>
                          <div className="mt-2 flex items-center justify-between">
                            <span className="text-[10px] font-medium text-content-secondary bg-surface-subtle border border-surface-border px-1.5 py-0.5 rounded">
                              {n.tag}
                            </span>
                            {n.unread && (
                              <span className="w-1.5 h-1.5 rounded-full bg-brand" />
                            )}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Divisor Visual */}
            <div className="hidden sm:block h-5 w-px bg-surface-border my-auto mx-0.5" />

            {/* Menu do Perfil de Usuário */}
            <div ref={profileRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  setIsProfileOpen(!isProfileOpen);
                  setIsNotificationsOpen(false);
                }}
                className={`flex items-center gap-2 p-1.5 rounded-xl border transition-all ${
                  isProfileOpen
                    ? "bg-surface-subtle border-surface-border"
                    : "border-transparent hover:border-surface-border hover:bg-surface-subtle"
                }`}
              >
                <div className="w-8 h-8 rounded-lg bg-brand-soft text-brand-dark font-bold text-xs flex items-center justify-center border border-brand/20">
                  PM
                </div>
                <div className="hidden sm:flex flex-col text-left">
                  <span className="text-xs font-semibold text-content-primary leading-tight">
                    Pedro Marques
                  </span>
                  <span className="text-[10px] font-medium text-content-secondary leading-none mt-0.5">
                    {roleDisplayLabel}
                  </span>
                </div>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-content-secondary transition-transform duration-150 ${
                    isProfileOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Dropdown do Perfil */}
              {isProfileOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-surface-card border border-surface-border shadow-floating rounded-xl p-1.5 z-50">
                  {/* Cabeçalho do Usuário */}
                  <div className="px-3 py-2.5 bg-surface-subtle rounded-lg border border-surface-border/60 mb-1">
                    <p className="text-xs font-semibold text-content-primary">
                      Pedro Marques
                    </p>
                    <p className="text-[11px] text-content-secondary truncate mt-0.5">
                      pedro.marques@cepi.edu.br
                    </p>
                    <div className="mt-2">
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold bg-brand-soft text-brand-dark">
                        Perfil Ativo: {roleDisplayLabel}
                      </span>
                    </div>
                  </div>

                  {/* Links do Menu */}
                  <div className="space-y-0.5">
                    <Link
                      href="#perfil"
                      onClick={() => setIsProfileOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-content-primary hover:bg-surface-subtle rounded-lg transition-colors"
                    >
                      <User className="w-4 h-4 text-content-secondary" />
                      <span>Meu Perfil</span>
                    </Link>

                    <Link
                      href="#turmas"
                      onClick={() => setIsProfileOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-content-primary hover:bg-surface-subtle rounded-lg transition-colors"
                    >
                      <BookOpen className="w-4 h-4 text-content-secondary" />
                      <span>
                        {role === "PROFESSOR" ? "Minhas Turmas" : "Minhas Disciplinas"}
                      </span>
                    </Link>

                    <Link
                      href="#configuracoes"
                      onClick={() => setIsProfileOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-content-primary hover:bg-surface-subtle rounded-lg transition-colors"
                    >
                      <Settings className="w-4 h-4 text-content-secondary" />
                      <span>Configurações</span>
                    </Link>
                  </div>

                  <div className="my-1 border-t border-surface-border" />

                  <div className="space-y-0.5">
                    <Link
                      href="#ajuda"
                      onClick={() => setIsProfileOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-content-secondary hover:text-content-primary hover:bg-surface-subtle rounded-lg transition-colors"
                    >
                      <HelpCircle className="w-4 h-4 text-content-secondary" />
                      <span>Central de Ajuda</span>
                    </Link>

                    <button
                      type="button"
                      onClick={() => {
                        setIsProfileOpen(false);
                        logout();
                        router.push("/selecionar-perfil");
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-status-error hover:bg-red-50 rounded-lg transition-colors text-left cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sair da Conta</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>

        {/* ============================================================== */}
        {/* BARRA DE PESQUISA MOBILE (EXPANSÍVEL)                          */}
        {/* ============================================================== */}
        {isMobileSearchOpen && (
          <div className="lg:hidden py-2.5 border-t border-surface-border">
            <div className="relative flex items-center bg-surface-subtle border border-surface-border rounded-xl px-3 py-1.5 focus-within:border-brand focus-within:ring-1 focus-within:ring-brand">
              <Search className="w-4 h-4 text-content-disabled mr-2 shrink-0" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar no CEPI..."
                className="w-full text-xs bg-transparent border-0 focus:outline-none text-content-primary placeholder:text-content-disabled"
              />
              <button
                type="button"
                onClick={() => setIsMobileSearchOpen(false)}
                className="p-1 text-content-disabled hover:text-content-primary"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ================================================================ */}
      {/* DRAWER MOBILE (Telas < MD)                                       */}
      {/* ================================================================ */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-surface-border bg-surface-card px-4 py-4 space-y-4 shadow-card">
          <div className="pt-2">
            <div className="flex items-center justify-between text-xs text-content-secondary px-1">
              <span>Conectado como <strong>Pedro Marques</strong> ({roleDisplayLabel})</span>
              <button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  logout();
                  router.push("/selecionar-perfil");
                }}
                className="text-status-error font-semibold flex items-center gap-1 hover:underline cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sair
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
