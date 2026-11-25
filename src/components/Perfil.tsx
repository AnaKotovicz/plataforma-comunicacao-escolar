"use client";

import React, { useState, useEffect } from "react";
import { useRole } from "../context/RoleContext";
import { Star, Check, MessageSquare, Users, Zap, Handshake, Trophy, Flame, X, Construction } from "lucide-react";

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

  // Tela provisória para Professor e Responsável enquanto o layout não é definido
  if (tipoUsuario !== "ALUNO") {
    const tituloRole =
      tipoUsuario === "PROFESSOR" ? "Perfil do Professor" : "Perfil do Responsável";

    return (
      <div className="flex-1 w-full">
        <div className="bg-surface-card rounded-2xl shadow-card border border-surface-border p-10 flex flex-col items-center text-center space-y-3 w-full">
          <div className="w-14 h-14 rounded-full bg-amber-500/15 text-amber-600 flex items-center justify-center mb-1">
            <Construction className="w-7 h-7" />
          </div>

          <h2 className="text-lg font-bold text-content-primary">
            {tituloRole} em construção
          </h2>

          <p className="text-xs text-content-secondary max-w-md leading-relaxed">
            Estamos preparando uma área exclusiva com informações e funcionalidades personalizadas para este perfil. Em breve estará disponível!
          </p>

          <span className="inline-block px-3 py-1 rounded-full text-[11px] font-semibold bg-surface-subtle border border-surface-border text-content-secondary">
            Em desenvolvimento • Cepidit
          </span>
        </div>
      </div>
    );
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