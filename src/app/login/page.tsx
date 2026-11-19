"use client";

import React, { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  GraduationCap,
  BookOpen,
  ShieldCheck,
  TrendingUp,
  ArrowLeft,
  ArrowRight,
  Lock,
  Mail,
  Eye,
  EyeOff,
  AlertCircle,
  KeyRound,
} from "lucide-react";
import { useRole, Role } from "@/context/RoleContext";

// =========================================================================
// MOCK DE CREDENCIAIS (EDITAR AQUI PARA ALTERAR LOGIN E SENHA)
// =========================================================================
const MOCK_CREDENTIALS: Record<string, { email: string; pass: string }> = {
  ALUNO: { email: "aluno@riseup.com", pass: "123456" },
  PROFESSOR: { email: "prof@riseup.com", pass: "123456" },
  PAI: { email: "pai@riseup.com", pass: "123456" },
};

interface RoleConfig {
  role: Role;
  badgeLabel: string;
  icon: React.ComponentType<{ className?: string }>;
  inputLabel: string;
  inputPlaceholder: string;
}

const ROLE_CONFIGS: Record<Role, RoleConfig> = {
  ALUNO: {
    role: "ALUNO",
    badgeLabel: "Acesso como Aluno",
    icon: GraduationCap,
    inputLabel: "E-mail ou Matrícula",
    inputPlaceholder: "aluno@riseup.com ou matrícula",
  },
  PROFESSOR: {
    role: "PROFESSOR",
    badgeLabel: "Carlos Mendes • Professor de Física",
    icon: BookOpen,
    inputLabel: "E-mail Institucional",
    inputPlaceholder: "prof@riseup.com ou matrícula",
  },
  PAI: {
    role: "PAI",
    badgeLabel: "Acesso como Pai / Responsável",
    icon: ShieldCheck,
    inputLabel: "E-mail ou CPF",
    inputPlaceholder: "pai@riseup.com ou CPF",
  },
};

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login } = useRole();

  const roleParam = searchParams.get("role")?.toUpperCase();
  const activeRole: Role =
    roleParam === "PROFESSOR" || roleParam === "PAI" || roleParam === "ALUNO"
      ? roleParam
      : "ALUNO";

  const config = ROLE_CONFIGS[activeRole];
  const Icon = config.icon;
  const mockCred = MOCK_CREDENTIALS[activeRole] || { email: "", pass: "" };

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleFillMock = () => {
    setEmail(mockCred.email);
    setPassword(mockCred.pass);
    setErrorMessage("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    const isValid =
      email.trim().toLowerCase() === mockCred.email.toLowerCase() &&
      password === mockCred.pass;

    if (isValid) {
      login(activeRole);
      router.push("/");
    } else {
      setErrorMessage(
        "E-mail ou senha inválidos. Tente utilizar as credenciais de teste"
      );
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-md mx-auto space-y-6 py-8">
        
        {/* Topo: Botão de Trocar Perfil */}
        <div className="flex items-center justify-between">
          <Link
            href="/selecionar-perfil"
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors py-1.5 px-3 rounded-xl bg-white border border-slate-200 shadow-xs hover:bg-slate-50"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Trocar perfil</span>
          </Link>

          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 bg-white px-3 py-1.5 rounded-xl border border-slate-200 shadow-xs">
            <Icon className="w-4 h-4 text-brand" />
            <span>{config.badgeLabel}</span>
          </span>
        </div>

        {/* Card do Formulário de Login */}
        <div className="bg-white p-7 sm:p-9 rounded-3xl border border-slate-200/80 shadow-md space-y-6">
          
          {/* Logo e Título */}
          <div className="space-y-3 text-center sm:text-left">
            <div className="inline-flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-brand text-white flex items-center justify-center shadow-xs">
                <TrendingUp className="w-4 h-4 stroke-[2.4]" />
              </div>
              <span className="text-base font-bold tracking-tight text-slate-900">
                Cepi<span className="text-brand">dit</span>
              </span>
            </div>

            <div>
              <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                Entrar na Conta
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Acesse o ambiente educacional com suas credenciais
              </p>
            </div>
          </div>

          {/* Formulário */}
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Campo E-mail / Matrícula */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700">
                {config.inputLabel}
              </label>
              <div className="relative flex items-center">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
                <input
                  type="text"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errorMessage) setErrorMessage("");
                  }}
                  placeholder={config.inputPlaceholder}
                  className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-brand focus:ring-2 focus:ring-brand/20 focus:outline-none transition-all text-slate-900 placeholder:text-slate-400 font-medium"
                />
              </div>
            </div>

            {/* Campo Senha */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700">
                Senha
              </label>
              <div className="relative flex items-center">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errorMessage) setErrorMessage("");
                  }}
                  placeholder="Sua senha"
                  className="w-full pl-10 pr-10 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-brand focus:ring-2 focus:ring-brand/20 focus:outline-none transition-all text-slate-900 placeholder:text-slate-400 font-medium"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 p-1 text-slate-400 hover:text-slate-600 transition-colors"
                  aria-label={showPassword ? "Ocultar senha" : "Ver senha"}
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Mensagem de Erro Estilizada */}
            {errorMessage && (
              <div className="p-3 bg-red-50 border border-red-200/80 rounded-xl text-xs text-red-700 flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <span className="leading-relaxed">{errorMessage}</span>
              </div>
            )}

            {/* Botão Submit */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-brand text-white font-bold text-sm shadow-sm hover:bg-brand active:scale-[0.99] transition-all cursor-pointer"
              >
                <span>Acessar Plataforma</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>

          {/* Caixa de Ajuda / Preenchimento Rápido com Credenciais Mock */}
          <div className="p-3.5 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-700 flex items-center gap-1.5">
                <KeyRound className="w-3.5 h-3.5 text-brand" />
                Credenciais de Teste ({config.badgeLabel}):
              </span>
              <button
                type="button"
                onClick={handleFillMock}
                className="text-[11px] font-semibold text-brand hover:underline cursor-pointer"
              >
                Preencher
              </button>
            </div>
            <div className="text-[11px] text-slate-600 font-mono bg-white p-2 rounded-xl border border-slate-200/60 flex items-center justify-between">
              <span>{mockCred.email}</span>
              <span className="text-slate-400 font-sans">senha: <strong>{mockCred.pass}</strong></span>
            </div>
          </div>

        </div>

        {/* Rodapé */}
        <div className="text-center text-xs text-slate-400">
          CEPI Expansão • Ambiente Seguro de Aprendizagem
        </div>

      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="bg-slate-50 min-h-screen flex items-center justify-center">
          <div className="w-8 h-8 border-3 border-brand border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
