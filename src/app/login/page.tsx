"use client";

import React, { useState, useEffect, Suspense } from "react";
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
// MOCK DE CREDENCIAIS (USUÁRIOS OFICIAIS DO SISTEMA)
// =========================================================================
interface DemoCredential {
  role: Role;
  label: string;
  email: string;
  altEmails: string[];
  pass: string;
}

const DEMO_CREDENTIALS: Record<Role, DemoCredential> = {
  ALUNO: {
    role: "ALUNO",
    label: "Aluno (Pedro Marques)",
    email: "pedro.marques@cepi.edu.br",
    altEmails: ["aluno@riseup.com", "pedro.marques@cepidit.edu.br"],
    pass: "123456",
  },
  PROFESSOR: {
    role: "PROFESSOR",
    label: "Professor (Carlos Mendes)",
    email: "carlos.mendes@cepidit.edu.br",
    altEmails: ["prof@riseup.com", "carlos.mendes@cepi.edu.br"],
    pass: "123456",
  },
  PAI: {
    role: "PAI",
    label: "Pai / Responsável (Roberto Marques)",
    email: "roberto.marques@cepi.edu.br",
    altEmails: ["pai@riseup.com", "roberto.marques@cepidit.edu.br"],
    pass: "123456",
  },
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
    inputPlaceholder: "Seu email",
  },
  PROFESSOR: {
    role: "PROFESSOR",
    badgeLabel: "Acesso como professor",
    icon: BookOpen,
    inputLabel: "E-mail Institucional",
    inputPlaceholder: "Seu email",
  },
  PAI: {
    role: "PAI",
    badgeLabel: "Acesso como Pai / Responsável",
    icon: ShieldCheck,
    inputLabel: "E-mail ou CPF",
    inputPlaceholder: "Seu email",
  },
};

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login } = useRole();

  const roleParam = searchParams.get("role")?.toUpperCase();
  const initialRole: Role =
    roleParam === "PROFESSOR" || roleParam === "PAI" || roleParam === "ALUNO"
      ? roleParam
      : "ALUNO";

  const [activeRole, setActiveRole] = useState<Role>(initialRole);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (
      roleParam === "PROFESSOR" ||
      roleParam === "PAI" ||
      roleParam === "ALUNO"
    ) {
      setActiveRole(roleParam);
      setEmail("");
      setPassword("");
      setErrorMessage("");
    }
  }, [roleParam]);

  const config = ROLE_CONFIGS[activeRole];
  const Icon = config.icon;
  const activeCred = DEMO_CREDENTIALS[activeRole];

  const handleFillCredential = () => {
    setEmail(activeCred.email);
    setPassword(activeCred.pass);
    setErrorMessage("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    const inputEmail = email.trim().toLowerCase();

    // Valida estritamente a credencial do perfil selecionado (activeRole)
    const isValidForSelectedRole =
      (activeCred.email.toLowerCase() === inputEmail ||
        activeCred.altEmails.some((alt) => alt.toLowerCase() === inputEmail)) &&
      password === activeCred.pass;

    if (isValidForSelectedRole) {
      login(activeRole);
      router.push("/");
    } else {
      setErrorMessage(
        `Credenciais inválidas para ${config.badgeLabel}. Utilize a credencial de demonstração abaixo.`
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
            onClick={() => {
              setEmail("");
              setPassword("");
              setErrorMessage("");
            }}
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

          {/* Card de Credenciais de Acesso (Exclusivo do Perfil Selecionado) */}
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-xs text-slate-700 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 font-bold text-slate-800">
                <KeyRound className="w-4 h-4 text-brand shrink-0" />
                <span>Credenciais de Acesso (Modo Demonstração)</span>
              </div>
              <button
                type="button"
                onClick={handleFillCredential}
                className="text-[11px] font-bold text-brand hover:underline shrink-0 cursor-pointer"
              >
                Preencher
              </button>
            </div>

            <div
              role="button"
              tabIndex={0}
              onClick={handleFillCredential}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleFillCredential();
                }
              }}
              className="rounded-lg bg-white/90 border border-emerald-200/80 hover:border-emerald-400 hover:bg-white p-2.5 transition-colors cursor-pointer space-y-1"
            >
              <p className="font-bold text-slate-800">{activeCred.label}</p>
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[11px] text-slate-600">
                <span className="font-mono break-all">{activeCred.email}</span>
                <span className="font-sans shrink-0">
                  Senha: <strong className="text-slate-800">{activeCred.pass}</strong>
                </span>
              </div>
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
