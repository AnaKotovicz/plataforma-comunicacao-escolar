"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRole } from "../context/RoleContext";
import {
  Star,
  Check,
  MessageSquare,
  Users,
  Zap,
  Handshake,
  Trophy,
  Flame,
  X,
  Mail,
  Phone,
  Award,
  CheckCircle2,
  Megaphone,
} from "lucide-react";

function PerfilPai() {
  const [nome, setNome] = useState("Roberto Marques");
  const [email, setEmail] = useState("roberto.marques@cepi.edu.br");
  const [telefone, setTelefone] = useState("(79) 9 9812-3456");
  const [bio, setBio] = useState(
    "Acompanhando de perto a jornada escolar do Pedro e do Joaquim no CEPI."
  );
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [formNome, setFormNome] = useState(nome);
  const [formEmail, setFormEmail] = useState(email);
  const [formTelefone, setFormTelefone] = useState(telefone);
  const [formBio, setFormBio] = useState(bio);

  const iniciais =
    nome
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((p) => p[0].toUpperCase())
      .join("") || "RM";

  const abrirModal = () => {
    setFormNome(nome);
    setFormEmail(email);
    setFormTelefone(telefone);
    setFormBio(bio);
    setIsModalOpen(true);
  };

  const salvarModal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formNome.trim()) return;
    setNome(formNome.trim());
    setEmail(formEmail.trim() || "roberto.marques@cepi.edu.br");
    setTelefone(formTelefone.trim() || "(79) 9 9812-3456");
    setBio(formBio.trim());
    setIsModalOpen(false);
  };

  const dependentes = [
    {
      id: "pedro",
      iniciais: "PM",
      nome: "Pedro Marques",
      subtitulo: "2º Ano B • Ensino Médio",
      avatarClass: "bg-blue-600 text-white",
      metricas: { reputacao: 342, contribuicoes: 58, conquistas: 3 },
      badges: ["Colaborador Física", "Top Respostas", "Presença 100%"],
    },
    {
      id: "joaquim",
      iniciais: "JM",
      nome: "Joaquim Marques",
      subtitulo: "7º Ano A • Ensino Fundamental",
      avatarClass: "bg-pink-600 text-white",
      metricas: { reputacao: 128, contribuicoes: 21, conquistas: 2 },
      badges: ["Leitor Assíduo", "Xadrez CEPI"],
    },
  ];

  return (
    <div className="flex-1 w-full max-w-full space-y-6">
      {/* Card Superior do Responsável */}
      <div className="bg-surface-card rounded-2xl shadow-card border border-surface-border p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 min-w-0 flex-1">
            <div className="w-20 h-20 rounded-full bg-brand text-white font-bold text-2xl flex items-center justify-center shrink-0 shadow-xs">
              {iniciais}
            </div>

            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-xl sm:text-2xl font-bold text-slate-900 break-words">
                  {nome}
                </h1>
                <span className="px-3 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700">
                  Responsável
                </span>
              </div>

              <p className="text-xs sm:text-sm font-medium text-slate-500">
                Pai de Pedro e Joaquim
              </p>
              <p className="text-xs text-slate-400">
                Responsável • Entrou em fev. 2024
              </p>

              {bio && (
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-1 max-w-2xl">
                  {bio}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 pt-2 text-xs text-slate-600">
                <span className="inline-flex items-center gap-1.5 break-all">
                  <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>{email}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>{telefone}</span>
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={abrirModal}
            className="self-start px-4 py-1.5 border border-surface-border rounded-xl text-xs font-semibold text-content-secondary hover:bg-surface-subtle hover:text-content-primary transition-colors shrink-0 cursor-pointer"
          >
            Editar Perfil
          </button>
        </div>
      </div>

      {/* Seção MEUS FILHOS / DEPENDENTES */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="border-l-4 border-brand pl-2.5 text-xs font-bold tracking-wider text-slate-900 uppercase">
            MEUS FILHOS / DEPENDENTES
          </h2>
          <span className="text-xs text-slate-400 font-medium">
            2 vinculados
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {dependentes.map((dep) => (
            <div
              key={dep.id}
              className="bg-surface-card rounded-2xl border border-surface-border shadow-card p-5 sm:p-6 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-4">
                {/* Topo do Card do Dependente */}
                <div className="flex items-center gap-3.5 min-w-0">
                  <div
                    className={`w-12 h-12 rounded-full font-bold text-sm flex items-center justify-center shrink-0 shadow-xs ${dep.avatarClass}`}
                  >
                    {dep.iniciais}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base font-bold text-slate-900 truncate">
                      {dep.nome}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {dep.subtitulo}
                    </p>
                  </div>
                </div>

                {/* Métricas em 3 Colunas */}
                <div className="grid grid-cols-3 divide-x divide-slate-100 border-y border-dashed border-slate-200 py-3.5 text-center">
                  <div className="px-1">
                    <span className="block text-lg font-bold text-brand">
                      {dep.metricas.reputacao}
                    </span>
                    <span className="text-[11px] text-slate-500">
                      Reputação
                    </span>
                  </div>
                  <div className="px-1">
                    <span className="block text-lg font-bold text-brand">
                      {dep.metricas.contribuicoes}
                    </span>
                    <span className="text-[11px] text-slate-500">
                      Contribuições
                    </span>
                  </div>
                  <div className="px-1">
                    <span className="block text-lg font-bold text-brand">
                      {dep.metricas.conquistas}
                    </span>
                    <span className="text-[11px] text-slate-500">
                      Conquistas
                    </span>
                  </div>
                </div>

                {/* Badges com Ícone de Medalha */}
                <div className="flex flex-wrap gap-2">
                  {dep.badges.map((badge) => (
                    <span
                      key={badge}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border border-emerald-400 bg-emerald-50/60 text-emerald-700"
                    >
                      <Award className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                      <span>{badge}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Rodapé do Card do Dependente */}
              <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 pt-1">
                <Link
                  href="/academico/notas"
                  className="flex-1 text-center py-2 px-3 rounded-xl border border-brand text-brand hover:bg-brand-soft text-xs font-bold transition-colors"
                >
                  Ver perfil acadêmico
                </Link>
                <Link
                  href="/comunidades"
                  className="py-2 px-4 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900 text-xs font-semibold transition-colors text-center"
                >
                  Comunidades
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Modal Editar Perfil do Responsável */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-surface-card border border-surface-border rounded-2xl shadow-xl max-w-md w-full p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-surface-border pb-3">
              <h3 className="text-base font-bold text-content-primary">
                Editar Perfil do Responsável
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="text-content-secondary hover:text-content-primary p-1 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={salvarModal} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-content-secondary mb-1">
                  Nome Completo
                </label>
                <input
                  type="text"
                  required
                  value={formNome}
                  onChange={(e) => setFormNome(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-surface-border bg-surface-subtle/50 text-sm text-content-primary focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-content-secondary mb-1">
                  E-mail de Contato
                </label>
                <input
                  type="email"
                  required
                  value={formEmail}
                  onChange={(e) => setFormEmail(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-surface-border bg-surface-subtle/50 text-sm text-content-primary focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-content-secondary mb-1">
                  Telefone / WhatsApp
                </label>
                <input
                  type="text"
                  required
                  value={formTelefone}
                  onChange={(e) => setFormTelefone(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-surface-border bg-surface-subtle/50 text-sm text-content-primary focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-semibold text-content-secondary">
                    Bio / Observação (opcional)
                  </label>
                  <span className="text-[11px] text-content-secondary">
                    {formBio.length}/160
                  </span>
                </div>
                <textarea
                  rows={3}
                  maxLength={160}
                  value={formBio}
                  onChange={(e) => setFormBio(e.target.value)}
                  placeholder="Adicione uma breve apresentação ou observação de contato..."
                  className="w-full px-3 py-2 rounded-xl border border-surface-border bg-surface-subtle/50 text-sm text-content-primary focus:outline-none focus:border-emerald-500 resize-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-surface-border text-xs font-semibold text-content-secondary hover:bg-surface-subtle transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-semibold transition-colors"
                >
                  Salvar Alterações
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function PerfilProfessor() {
  const [nome, setNome] = useState("Prof. Carlos Mendes");
  const [bio, setBio] = useState(
    "Docente de Física do Ensino Médio no CEPI. Coordenador de laboratório e preparatório para Olimpíada Brasileira de Física (OBF) e ENEM."
  );
  const [status, setStatus] = useState("Online");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [formNome, setFormNome] = useState(nome);
  const [formBio, setFormBio] = useState(bio);
  const [formStatus, setFormStatus] = useState(status);

  const turmasVinculadas = [
    "Física 1º A",
    "Física 1º B",
    "Física 2º A",
    "Física 2º B",
    "Física 3º A",
    "Física 3º B",
  ];

  const metricasDocentes = [
    { valor: 48, label: "Respostas Validadas" },
    { valor: 3, label: "Comunidades Criadas" },
    { valor: 6, label: "Turmas Ativas" },
    { valor: 127, label: "Publicações" },
  ];

  const contribuicoesRecentes = [
    {
      id: "cr-1",
      icone: Check,
      texto: "Validou resposta de Pedro Marques",
      tempo: "há 3h",
      textClass: "text-emerald-600 font-semibold",
      iconClass: "text-slate-700",
    },
    {
      id: "cr-2",
      icone: Megaphone,
      texto: "Publicou desafio de Cinemática para todas as turmas",
      tempo: "há 45min",
      textClass: "text-slate-600 font-medium",
      iconClass: "text-slate-400",
    },
    {
      id: "cr-3",
      icone: Check,
      texto: "Validou resposta sobre MRU e MRUV",
      tempo: "há 1d",
      textClass: "text-emerald-600 font-semibold",
      iconClass: "text-slate-700",
    },
    {
      id: "cr-4",
      icone: Users,
      texto: "Criou comunidade 'Olimpíada de Física 2026'",
      tempo: "há 3d",
      textClass: "text-blue-600 font-semibold",
      iconClass: "text-amber-600",
    },
  ];

  const abrirModal = () => {
    setFormNome(nome);
    setFormBio(bio);
    setFormStatus(status);
    setIsModalOpen(true);
  };

  const salvarModal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formNome.trim()) return;
    setNome(formNome.trim());
    setBio(formBio.trim());
    setStatus(formStatus);
    setIsModalOpen(false);
  };

  return (
    <div className="flex-1 w-full max-w-full space-y-6">
      {/* Card Superior do Docente */}
      <div className="bg-surface-card rounded-2xl shadow-card border border-surface-border p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-start gap-5 min-w-0 flex-1 w-full">
            {/* Avatar Circular CM com Selo Verificado */}
            <div className="relative shrink-0">
              <div className="w-24 h-24 rounded-full bg-brand text-white font-bold text-3xl flex items-center justify-center border-4 border-emerald-100 shadow-xs">
                CM
              </div>
              <div
                className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-brand text-white border-2 border-white flex items-center justify-center shadow-xs"
                title="Professor Verificado"
              >
                <CheckCircle2 className="w-4 h-4" />
              </div>
            </div>

            {/* Bloco de Informações do Docente */}
            <div className="min-w-0 flex-1 w-full space-y-3">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="text-xl sm:text-2xl font-bold text-slate-900 break-words">
                    {nome}
                  </h1>
                  <span className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700">
                    ✓ Professor Verificado
                  </span>
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-600">
                    {status}
                  </span>
                </div>

                <p className="text-sm font-medium text-slate-500 mt-1">
                  Física — Ensino Médio
                </p>
                <p className="text-xs text-slate-400 mt-0.5 break-all">
                  carlos.mendes@cepidit.edu.br
                </p>

                {bio && (
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl mt-2">
                    {bio}
                  </p>
                )}
              </div>

              {/* Seção TURMAS VINCULADAS */}
              <div className="pt-1 space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  TURMAS VINCULADAS
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {turmasVinculadas.map((turma) => (
                    <span
                      key={turma}
                      className="px-2.5 py-1 rounded-md text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/60"
                    >
                      {turma}
                    </span>
                  ))}
                </div>
              </div>

              {/* Cards de Métricas Docentes */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                {metricasDocentes.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl bg-slate-50/90 border border-slate-100 p-3.5 text-center"
                  >
                    <span className="block text-xl font-bold text-slate-900">
                      {m.valor}
                    </span>
                    <span className="text-[11px] text-slate-500 font-medium">
                      {m.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={abrirModal}
            className="self-start px-4 py-1.5 border border-surface-border rounded-xl text-xs font-semibold text-content-secondary hover:bg-surface-subtle hover:text-content-primary transition-colors shrink-0 cursor-pointer"
          >
            Editar Perfil
          </button>
        </div>
      </div>

      {/* Seção Contribuições Recentes */}
      <section className="space-y-4">
        <div className="pb-2.5 border-b border-slate-200">
          <h2 className="text-base font-bold text-slate-900">
            Contribuições Recentes
          </h2>
        </div>

        <div className="space-y-2.5">
          {contribuicoesRecentes.map((item) => {
            const Icon = item.icone;
            return (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-white px-4 py-3.5 shadow-2xs"
              >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <Icon className={`w-4 h-4 shrink-0 ${item.iconClass}`} />
                  <span className={`text-xs sm:text-sm break-words ${item.textClass}`}>
                    {item.texto}
                  </span>
                </div>
                <span className="text-xs text-slate-400 shrink-0">
                  {item.tempo}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Modal Editar Perfil do Professor */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-surface-card border border-surface-border rounded-2xl shadow-xl max-w-md w-full p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-surface-border pb-3">
              <h3 className="text-base font-bold text-content-primary">
                Editar Perfil Docente
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="text-content-secondary hover:text-content-primary p-1 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={salvarModal} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-content-secondary mb-1">
                  Nome de Exibição
                </label>
                <input
                  type="text"
                  required
                  value={formNome}
                  onChange={(e) => setFormNome(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-surface-border bg-surface-subtle/50 text-sm text-content-primary focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-content-secondary mb-1">
                  Disciplina (Cadastro Escolar)
                </label>
                <input
                  type="text"
                  value="Física — Ensino Médio"
                  disabled
                  className="w-full px-3 py-2 rounded-xl border border-surface-border bg-slate-50 text-sm text-slate-500 cursor-not-allowed select-none"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-semibold text-content-secondary">
                    Bio Docente
                  </label>
                  <span className="text-[11px] text-content-secondary">
                    {formBio.length}/160
                  </span>
                </div>
                <textarea
                  rows={3}
                  maxLength={160}
                  value={formBio}
                  onChange={(e) => setFormBio(e.target.value)}
                  placeholder="Escreva uma breve apresentação sobre sua área de docência..."
                  className="w-full px-3 py-2 rounded-xl border border-surface-border bg-surface-subtle/50 text-sm text-content-primary focus:outline-none focus:border-emerald-500 resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-content-secondary mb-1">
                  Status Atual
                </label>
                <select
                  value={formStatus}
                  onChange={(e) => setFormStatus(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-surface-border bg-surface-card text-sm text-content-primary focus:outline-none focus:border-emerald-500"
                >
                  <option value="Online">Online</option>
                  <option value="Em aula">Em aula</option>
                  <option value="Plantão de dúvidas">Plantão de dúvidas</option>
                  <option value="Ocupado">Ocupado</option>
                </select>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-surface-border text-xs font-semibold text-content-secondary hover:bg-surface-subtle transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-semibold transition-colors"
                >
                  Salvar Alterações
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export function Perfil() {
  const { role } = useRole();
  const tipoUsuario = role || "ALUNO"; // Fallback caso acesse direto sem logar
  const perfil = {
    iniciais: "PM",
    nome: "Pedro Marques",
    subtitulo: "2º Ano B — Ensino Médio",
    abaPrincipal: "Minhas Comunidades",
    grupos: [
      { id: 1, nome: "Física 2º B", membros: 32, tipo: "Turma", cor: "bg-blue-50/70 border-blue-200/80" },
      { id: 2, nome: "Matemática 2º B", membros: 32, tipo: "Turma", cor: "bg-emerald-50/70 border-emerald-200/80" },
      { id: 3, nome: "Clube de Xadrez", membros: 23, tipo: "Temática", cor: "bg-purple-50/70 border-purple-200/80" },
      { id: 4, nome: "Grêmio Estudantil", membros: 48, tipo: "Temática", cor: "bg-orange-50/70 border-orange-200/80" },
    ],
  };
  const defaultBio =
    "Apaixonado por Exatas, programação e resolução de desafios. Sempre disponível para ajudar no fórum! 🚀";

  const [abaPerfil, setAbaPerfil] = useState("comunidades");
  // Estados do Modal e dos dados editáveis
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [nomeEditado, setNomeEditado] = useState(perfil.nome);
  const [bio, setBio] = useState(defaultBio);
  const [statusEditado, setStatusEditado] = useState("Online");

  // Estados temporários enquanto digita no formulário
  const [formNome, setFormNome] = useState(perfil.nome);
  const [formBio, setFormBio] = useState(defaultBio);
  const [formStatus, setFormStatus] = useState("Online");

  // Sincroniza se você trocar entre Aluno / Professor / Pai na barra do topo
  useEffect(() => {
    setNomeEditado(perfil.nome);
    setFormNome(perfil.nome);
  }, [tipoUsuario]);

  // Gera as iniciais automaticamente (ex: "Pedro Marques" -> "PM")
  const iniciaisGeradas = nomeEditado
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((parte) => parte[0].toUpperCase())
    .join("");

  const abrirModalEdicao = () => {
    setFormNome(nomeEditado);
    setFormBio(bio);
    setFormStatus(statusEditado);
    setIsModalOpen(true);
  };

  const salvarEdicao = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formNome.trim()) return;
    setNomeEditado(formNome);
    setBio(formBio.trim());
    setStatusEditado(formStatus);
    setIsModalOpen(false);
  };

  const conquistas = [
    {
      id: 1,
      titulo: "Mestre em Matemática",
      subtitulo: "5+ respostas aceitas",
      icone: Check,
      estilo: "bg-emerald-50 border-emerald-200 text-emerald-700",
      corIcone: "text-emerald-600",
    },
    {
      id: 2,
      titulo: "Primeira Resposta",
      subtitulo: "Engajamento inicial",
      icone: Zap,
      estilo: "bg-amber-50 border-amber-200 text-amber-700",
      corIcone: "text-amber-500",
    },
    {
      id: 3,
      titulo: "Colega Solidário",
      subtitulo: "Ajudou na semana de provas",
      icone: Handshake,
      estilo: "bg-blue-50 border-blue-200 text-blue-700",
      corIcone: "text-blue-600",
    },
    {
      id: 4,
      titulo: "Top Colaborador",
      subtitulo: "10+ votos positivos",
      icone: Trophy,
      estilo: "bg-purple-50 border-purple-200 text-purple-700",
      corIcone: "text-purple-600",
    },
    {
      id: 5,
      titulo: "Sequência de 7 dias",
      subtitulo: "7 dias consecutivos",
      icone: Flame,
      estilo: "bg-orange-50 border-orange-200 text-orange-700",
      corIcone: "text-orange-500",
    },
    ];

  const minhasDuvidas = [
    {
      id: 1,
      titulo: "Como resolver equações de 2º grau com discriminante negativo?",
      tags: ["Matemática", "2º Ano"],
      status: "Resolvida",
      tempo: "há 2 dias",
      visualizacoes: 34,
    },
    {
      id: 2,
      titulo: "Qual a diferença entre fotossíntese e respiração celular?",
      tags: ["Biologia", "1º Ano"],
      status: "Resolvida",
      tempo: "há 5 dias",
      visualizacoes: 21,
    },
    {
      id: 3,
      titulo: "Quais foram as principais causas da Revolução Industrial na Inglaterra?",
      tags: ["História", "2º Ano"],
      status: "Resolvida",
      tempo: "há 1 semana",
      visualizacoes: 42,
    },
  ];

  const minhasContribuicoes = [
    {
      id: 1,
      pergunta: "Como calcular a área de um trapézio?",
      resposta: "A fórmula é A = ((B+b) × h) / 2, onde B é a base maior, b a base menor e h a altura.",
      votos: 8,
      aceita: true,
    },
    {
      id: 2,
      pergunta: "Qual a diferença entre MRU e MRUV?",
      resposta: "No MRU a velocidade é constante e a aceleração é zero. No MRUV há aceleração constante.",
      votos: 5,
      aceita: true,
    },
    {
      id: 3,
      pergunta: "O que foi a Política do Café com Leite na República Velha?",
      resposta: "Foi um acordo entre as oligarquias de São Paulo e Minas Gerais para alternar a presidência do Brasil.",
      votos: 11,
      aceita: true,
    },
  ];

  // Renderização específica por perfil para Professor e Pai/Responsável
  if (tipoUsuario === "PROFESSOR") {
    return <PerfilProfessor />;
  }

  if (tipoUsuario === "PAI") {
    return <PerfilPai />;
  }

  return (
    <div className="flex-1 space-y-6 w-full">   
    {/* CARD DO CABEÇALHO */}
      <div className="bg-surface-card rounded-2xl shadow-card border border-surface-border overflow-hidden">
      {/* Usei h-32 para dar altura e um bg-gradient para ficar mais bonito que um verde chapado */}
        <div className="h-32 bg-gradient-to-r from-brand to-brand-hover relative">
        {/* No futuro vou colocar os círculos de fundo aqui */}
        </div>
          {/*Área de Informações (Abaixo da capa)*/}
          <div className="px-6 pb-6">
            {/* Container Flex: Coluna no Mobile (< sm) e Linha no Desktop (sm:) */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:-mt-11 relative z-10">
              {/* Avatar com Margem Negativa no Mobile (-mt-12) e alinhado pelo container no Desktop (sm:mt-0) */}
              <div className="-mt-12 sm:mt-0 w-24 h-24 rounded-full bg-brand text-white font-bold text-3xl flex items-center justify-center border-4 border-surface-card shadow-sm shrink-0">
                {iniciaisGeradas || perfil.iniciais}
              </div>

              {/* Textos (Nome, Série Fixa e Status) */}
              <div className="w-full sm:flex-1 min-w-0 sm:pb-2">
                <h1 className="text-xl sm:text-2xl font-bold text-slate-900 sm:text-white sm:mb-2 whitespace-nowrap truncate">
                  {nomeEditado}
                </h1>
                <p className="text-xs text-content-secondary font-medium mt-0.5">
                  {perfil.subtitulo}
                </p>
                <span className="inline-block mt-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-600">
                  {statusEditado}
                </span>
              </div>

              {/* Botão de Editar Perfil */}
              <div className="sm:pb-2 shrink-0">
                <button
                  type="button"
                  onClick={abrirModalEdicao}
                  className="px-4 py-1.5 border border-surface-border rounded-lg text-xs font-semibold text-content-secondary hover:bg-surface-subtle hover:text-content-primary transition-colors"
                >
                  Editar Perfil
                </button>
              </div> {/* Fim do botão Editar Perfil */}
            </div> {/* Fim do Container Flex */}

            {/* Bio / Descrição estilo Instagram */}
            {bio && (
              <p className="text-sm text-slate-600 leading-relaxed max-w-2xl mt-2.5">
                {bio}
              </p>
            )}
          </div> {/* Fim da Área de Informações */}
            </div>  {/*Fim dessa parte de card do perfil*/}                
            {/* CARD DE NÍVEL E XP */}
            <div className="bg-surface-card rounded-2xl shadow-card border border-surface-border p-5 space-y-4">
              {/* Informações do Nível */}
              <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
              {/* Ícone de Estrela */}
              <Star className="w-7 h-7 fill-yellow-400 text-yellow-400 drop-shadow-sm" />
              <div>
              {/* Textos */}
              <h3 className="text-sm font-bold text-content-primary">
                Nível 4 — Colaborador Acadêmico
              </h3>
              <p className="text-[11px] text-content-secondary mt-0.5">
                720 / 1000 XP para o próximo nível
              </p>
              </div>
              </div>
                {/* Badge "Nv. 4" (Selo verde à direita) */}
                <span className="bg-brand text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                  Nv. 4
                </span>
                </div>
                {/* Barra de Progresso */}
                <div className="h-2.5 w-full bg-surface-subtle rounded-full overflow-hidden border border-surface-border/50">
                <div 
                className="h-full bg-brand rounded-full transition-all duration-500" 
                style={{ width: "72%" }}
                ></div>
                </div>    
</div> {/* Fim do Card de Nível */}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">       
        {/* Respostas Aceitas */}
        <div className="bg-surface-card rounded-2xl shadow-card border border-surface-border p-4 flex flex-col items-center text-center">
          <div className="w-10 h-10 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center mb-2">
            <Check className="w-5 h-5 stroke-[2.5]" />
          </div>
          <span className="text-2xl font-bold text-content-primary">12</span>
          <span className="text-xs text-content-secondary font-medium mt-0.5">
            Respostas Aceitas
          </span>
        </div>

        {/* Dúvidas Resolvidas */}
        <div className="bg-surface-card rounded-2xl shadow-card border border-surface-border p-4 flex flex-col items-center text-center">
          <div className="w-10 h-10 rounded-full bg-blue-500/10 text-blue-600 flex items-center justify-center mb-2">
            <MessageSquare className="w-5 h-5 stroke-[2.2]" />
          </div>
          <span className="text-2xl font-bold text-content-primary">18</span>
          <span className="text-xs text-content-secondary font-medium mt-0.5">
            Dúvidas Resolvidas
          </span>
        </div>

        {/* Comunidades Ativas */}
        <div className="bg-surface-card rounded-2xl shadow-card border border-surface-border p-4 flex flex-col items-center text-center">
          <div className="w-10 h-10 rounded-full bg-purple-500/10 text-purple-600 flex items-center justify-center mb-2">
            <Users className="w-5 h-5 stroke-[2.2]" />
          </div>
          <span className="text-2xl font-bold text-content-primary">5</span>
          <span className="text-xs text-content-secondary font-medium mt-0.5">
            Comunidades Ativas
          </span>
        </div>

</div> {/* Fim do Grid de Estatísticas */}
{/* CONQUISTAS E BADGES */}
      <div className="space-y-3">
      <h3 className="text-sm font-bold text-content-primary">
        Conquistas e Badges
      </h3>

      <div className="flex flex-wrap gap-2.5">
        {conquistas.map((badge) => {
        const Icone = badge.icone;
      return (
              <div
                key={badge.id}
                className={`flex items-center gap-2.5 px-3.5 py-2 rounded-xl border ${badge.estilo}`}>
                <Icone className={`w-4 h-4 shrink-0 ${badge.corIcone}`}/>
                <div>
                  <p className="text-xs font-bold leading-tight">{badge.titulo}</p>
                  <p className="text-[10px] opacity-80 leading-tight mt-0.5">{badge.subtitulo}</p>
                </div>
              </div>
          );
          })}
        </div>
</div> {/* FIM DA CONQUISTAS E BADGES */}

      {/*MINHAS COMUNIDADES e etc...*/}
      <div className="space-y-4 pt-2">
        {/* Navegação das Abas */}
        <div className="flex items-center gap-6 border-b border-surface-border">
          <button
            type="button"
            onClick={() => setAbaPerfil("duvidas")}
            className={`pb-2.5 text-xs font-bold transition-colors border-b-2 -mb-px ${
              abaPerfil === "duvidas"
                ? "border-brand text-brand"
                : "border-transparent text-content-secondary hover:text-content-primary"
            }`}>
          Minhas Dúvidas
          </button>

          <button
            type="button"
            onClick={() => setAbaPerfil("contribuicoes")}
            className={`pb-2.5 text-xs font-bold transition-colors border-b-2 -mb-px ${
              abaPerfil === "contribuicoes"
                ? "border-brand text-brand"
                : "border-transparent text-content-secondary hover:text-content-primary"
            }`}
          >
            Minhas Contribuições
          </button>

          <button
            type="button"
            onClick={() => setAbaPerfil("comunidades")}
            className={`pb-2.5 text-xs font-bold transition-colors border-b-2 -mb-px ${
              abaPerfil === "comunidades"
                ? "border-brand text-brand"
                : "border-transparent text-content-secondary hover:text-content-primary"
            }`}
          >
            {perfil.abaPrincipal}
          </button>
        </div>

        {/* Cards das Comunidades */}
        {abaPerfil === "comunidades" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {perfil.grupos.map((grupo) => (
              <div
                key={grupo.id}
                className={`p-4 rounded-2xl border ${grupo.cor} space-y-2.5 hover:shadow-sm transition-all`}
              >
                <div>
                  <h4 className="text-sm font-bold text-content-primary">
                    {grupo.nome}
                  </h4>
                  <p className="text-xs text-content-secondary mt-0.5">
                    {grupo.membros} membros
                  </p>
                </div>

                <span className="inline-block px-2.5 py-0.5 bg-white/80 border border-slate-200 rounded-md text-[11px] font-medium text-content-secondary">
                  {grupo.tipo}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Placeholder das outras abas */}
        {/* ABA: MINHAS DÚVIDAS                       */}
        {abaPerfil === "duvidas" && (
          <div className="space-y-3">
            {minhasDuvidas.map((duvida) => (
              <div
                key={duvida.id}
                className="bg-surface-card rounded-2xl border border-surface-border p-4 flex items-start justify-between gap-4 hover:shadow-sm transition-all"
              >
                <div className="space-y-2.5">
                  <h4 className="text-sm font-bold text-content-primary leading-snug">
                    {duvida.titulo}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {duvida.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="px-2.5 py-0.5 bg-surface-subtle border border-surface-border rounded-md text-[11px] font-medium text-content-secondary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col items-end shrink-0 space-y-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-600">
                    {duvida.status}
                  </span>
                  <span className="text-[11px] text-content-secondary">
                    {duvida.tempo} • {duvida.visualizacoes} visualizações
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ABA: MINHAS CONTRIBUIÇÕES                 */}
        {abaPerfil === "contribuicoes" && (
          <div className="space-y-3">
            {minhasContribuicoes.map((item) => (
              <div
                key={item.id}
                className="bg-surface-card rounded-2xl border border-surface-border p-4 space-y-2 hover:shadow-sm transition-all"
              >
                <p className="text-[11px] text-content-secondary">
                  Em resposta a:
                </p>
                <h4 className="text-sm font-bold text-content-primary leading-snug">
                  {item.pergunta}
                </h4>
                <p className="text-xs text-content-secondary leading-relaxed">
                  {item.resposta}
                </p>

                <div className="flex items-center gap-3 pt-1">
                  <span className="text-[11px] font-medium text-content-secondary">
                    ▲ {item.votos} votos
                  </span>
                  {item.aceita && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-600">
                      <Check className="w-3 h-3 stroke-[2.5]" />
                      Aceita
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
</div> {/*Fim do Grid*/}

      {/* MODAL DE EDITAR PERFIL*/}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-surface-card border border-surface-border rounded-2xl shadow-xl max-w-md w-full p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-surface-border pb-3">
              <h3 className="text-base font-bold text-content-primary">
                Editar Perfil
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="text-content-secondary hover:text-content-primary p-1 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={salvarEdicao} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-content-secondary mb-1">
                  Nome de Exibição
                </label>
                <input
                  type="text"
                  value={formNome}
                  onChange={(e) => setFormNome(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-surface-border bg-surface-subtle/50 text-sm text-content-primary focus:outline-none focus:border-emerald-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-content-secondary mb-1">
                  Turma (Cadastro Escolar)
                </label>
                <input
                  type="text"
                  value={perfil.subtitulo}
                  disabled
                  className="w-full px-3 py-2 rounded-xl border border-surface-border bg-slate-50 text-sm text-slate-500 cursor-not-allowed select-none"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-semibold text-content-secondary">
                    Bio / Descrição
                  </label>
                  <span className="text-[11px] text-content-secondary">
                    {formBio.length}/160
                  </span>
                </div>
                <textarea
                  rows={3}
                  maxLength={160}
                  value={formBio}
                  onChange={(e) => setFormBio(e.target.value)}
                  placeholder="Escreva uma breve apresentação sobre você, seus interesses ou matérias favoritas..."
                  className="w-full px-3 py-2 rounded-xl border border-surface-border bg-surface-subtle/50 text-sm text-content-primary focus:outline-none focus:border-emerald-500 resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-content-secondary mb-1">
                  Status Atual
                </label>
                <select
                  value={formStatus}
                  onChange={(e) => setFormStatus(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-surface-border bg-surface-card text-sm text-content-primary focus:outline-none focus:border-emerald-500"
                >
                  <option value="Online">Online</option>
                  <option value="Estudando">Estudando</option>
                  <option value="Em semana de provas">Em semana de provas</option>
                  <option value="Ocupado">Ocupado</option>
                </select>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-surface-border text-xs font-semibold text-content-secondary hover:bg-surface-subtle transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-semibold transition-colors"
                >
                  Salvar Alterações
                </button>
              </div>
            </form>
          </div>
</div>)} {/* Fim editar Perfil*/}
</div> /* Fim da div principal */        
  );
}