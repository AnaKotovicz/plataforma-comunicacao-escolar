"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Plus, X, Compass } from "lucide-react";
import { useRole } from "@/context/RoleContext";
import { ComunidadeCard } from "@/components/comunidades/ComunidadeCard";
import {
  CategoriaComunidade,
  ComunidadeItem,
  VISAO_ALUNO_SECOES,
  VISAO_PROFESSOR_SECOES,
  VISAO_PAIS_DEPENDENTES,
  getCustomComunidades,
  saveCustomComunidade,
  getJoinedExplorarComunidades,
  getLeftComunidadeIds,
} from "@/mocks/comunidadesMock";

const BANNER_OPTIONS = [
  {
    label: "Esmeralda",
    value: "bg-gradient-to-br from-emerald-100 via-teal-100 to-emerald-200",
  },
  {
    label: "Azul",
    value: "bg-gradient-to-br from-blue-100 via-sky-100 to-indigo-200",
  },
  {
    label: "Âmbar",
    value: "bg-gradient-to-br from-amber-100 via-orange-100 to-amber-200",
  },
  {
    label: "Violeta",
    value: "bg-gradient-to-br from-violet-100 via-purple-100 to-indigo-200",
  },
  {
    label: "Ardósia",
    value: "bg-gradient-to-br from-slate-200 via-slate-300 to-slate-400",
  },
];

export default function ComunidadesPage() {
  const { role } = useRole();

  const [customList, setCustomList] = useState<ComunidadeItem[]>([]);
  const [joinedExplorar, setJoinedExplorar] = useState<ComunidadeItem[]>([]);
  const [leftIds, setLeftIds] = useState<string[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [novoTitulo, setNovoTitulo] = useState("");
  const [novaCategoria, setNovaCategoria] =
    useState<CategoriaComunidade>("Temática");
  const [novaDescricao, setNovaDescricao] = useState("");
  const [novoBanner, setNovoBanner] = useState(BANNER_OPTIONS[0].value);

  useEffect(() => {
    setCustomList(getCustomComunidades());
    setJoinedExplorar(getJoinedExplorarComunidades());
    setLeftIds(getLeftComunidadeIds());
  }, []);

  useEffect(() => {
    if (role !== "PROFESSOR" && novaCategoria === "Turma") {
      setNovaCategoria("Temática");
    }
  }, [role, novaCategoria]);

  const handleCreateComunidade = (e: React.FormEvent) => {
    e.preventDefault();
    const tituloLimpo = novoTitulo.trim();
    if (!tituloLimpo) return;

    const categoriaFinal: CategoriaComunidade =
      role !== "PROFESSOR" && novaCategoria === "Turma"
        ? "Temática"
        : novaCategoria;

    const slug = tituloLimpo
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    const autorAtual =
      role === "PROFESSOR" ? "Carlos Mendes" : "Pedro Marques";

    const novaComunidade: ComunidadeItem = {
      id: `${slug || "comunidade"}-${Date.now()}`,
      titulo: tituloLimpo,
      membros: 1,
      membrosCount: 1,
      categoria: categoriaFinal,
      bannerClass: novoBanner,
      descricao:
        novaDescricao.trim() ||
        `Espaço colaborativo da comunidade ${tituloLimpo} no CEPI.`,
      responsavel: autorAtual,
      criadorNome: autorAtual,
      isCriador: true,
      statusMembro: "MEMBRO",
      isAdmin: true,
      solicitacoesPendentes:
        categoriaFinal === "Panela"
          ? [
              {
                id: `sol-${Date.now()}-1`,
                nome: "Lucas Fernandes",
                iniciais: "LF",
                turma: "2º Ano B • Ensino Médio",
                data: "há 10 min",
              },
              {
                id: `sol-${Date.now()}-2`,
                nome: "Mariana Costa",
                iniciais: "MC",
                turma: "2º Ano B • Ensino Médio",
                data: "há 35 min",
              },
            ]
          : undefined,
      posts: [
        {
          id: `post-${Date.now()}`,
          autor: autorAtual,
          cargo: role === "PROFESSOR" ? "Professor" : "Aluno",
          iniciais: role === "PROFESSOR" ? "CM" : "PM",
          tempo: "agora mesmo",
          conteudo: `Comunidade "${tituloLimpo}" criada! Utilize este mural para compartilhar materiais, avisos e discussões.`,
          curtidas: 1,
          respostas: 0,
          fixado: true,
        },
      ],
    };

    saveCustomComunidade(novaComunidade);
    setCustomList((prev) => [...prev, novaComunidade]);
    setNovoTitulo("");
    setNovaDescricao("");
    setNovaCategoria("Temática");
    setNovoBanner(BANNER_OPTIONS[0].value);
    setIsModalOpen(false);
  };

  // =========================================================================
  // VISÃO PAIS / RESPONSÁVEIS
  // =========================================================================
  if (role === "PAI") {
    return (
      <div className="h-full overflow-y-auto pb-10 pr-2">
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 sm:p-8">
          {/* Cabeçalho Visão Pais */}
          <div className="flex items-center justify-between gap-4 pb-4 mb-8 border-b border-slate-200">
            <div>
              <h1 className="text-xl font-bold text-slate-900">
                Comunidades dos Dependentes
              </h1>
              <div className="h-0.5 w-48 bg-slate-300 mt-1.5 rounded-full" />
            </div>

            <span className="border border-slate-200 text-slate-500 text-xs font-medium px-3 py-1.5 rounded-full shrink-0">
              {VISAO_PAIS_DEPENDENTES.length} dependentes
            </span>
          </div>

          {/* Seções por Dependente */}
          <div className="space-y-8">
            {VISAO_PAIS_DEPENDENTES.map((dep) => (
              <section key={dep.id}>
                <div className="border-l-4 border-slate-900 pl-3 flex items-center gap-3 mb-4">
                  <div
                    className={`w-9 h-9 rounded-full font-bold text-xs flex items-center justify-center shrink-0 shadow-xs ${dep.avatarClass}`}
                  >
                    {dep.iniciais}
                  </div>
                  <div>
                    <h2 className="text-xs font-bold tracking-wider text-slate-900 uppercase">
                      {dep.tituloSecao}
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {dep.subtitulo}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {dep.comunidades.map((com) => (
                    <ComunidadeCard
                      key={`${dep.id}-${com.id}`}
                      id={com.id}
                      titulo={com.titulo}
                      membros={com.membros}
                      categoria={com.categoria}
                      bannerClass={com.bannerClass}
                      novosPosts={com.novosPosts}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // VISÃO PROFESSOR E VISÃO ALUNO
  // =========================================================================
  const isProfessor = role === "PROFESSOR";

  const professorAulas = [
    ...VISAO_PROFESSOR_SECOES.minhasAulas,
    ...customList.filter((c) => c.categoria === "Turma"),
  ];
  const professorTematicas = [
    ...VISAO_PROFESSOR_SECOES.tematicas.filter((c) => !leftIds.includes(c.id)),
    ...joinedExplorar,
    ...customList.filter((c) => c.categoria !== "Turma"),
  ];

  const alunoMinhaTurma = VISAO_ALUNO_SECOES.minhaTurma;
  const alunoTematicas = [
    ...VISAO_ALUNO_SECOES.tematicas.filter((c) => !leftIds.includes(c.id)),
    ...joinedExplorar,
  ];
  const alunoMinhasComunidades = [
    ...VISAO_ALUNO_SECOES.minhasComunidades.filter(
      (c) => !leftIds.includes(c.id)
    ),
    ...customList,
  ];

  return (
    <div className="h-full overflow-y-auto pb-10 pr-2">
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 sm:p-8">
        {/* Cabeçalho Hub de Comunidades */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-8 border-b border-slate-200">
          <div>
            <h1 className="text-xl font-bold text-slate-900">
              Hub de Comunidades
            </h1>
            <div className="h-0.5 w-48 bg-slate-400 mt-1.5 rounded-full" />
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/comunidades/explorar"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:text-slate-900 font-semibold text-xs sm:text-sm transition-colors"
            >
              <Compass className="w-4 h-4 text-brand" />
              <span>Explorar</span>
            </Link>

            <button
              type="button"
              onClick={() => {
                if (role !== "PROFESSOR" && novaCategoria === "Turma") {
                  setNovaCategoria("Temática");
                }
                setIsModalOpen(true);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-emerald-500 text-emerald-600 hover:bg-emerald-50 font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4 stroke-[2.4]" />
              <span>Criar comunidade</span>
            </button>
          </div>
        </div>

        {isProfessor ? (
          <>
            {/* Seção 1 Professor: MINHAS AULAS — FÍSICA (1º AO 3º ANO) */}
            <section>
              <h2 className="border-l-4 border-brand pl-2.5 text-xs font-bold tracking-wider text-slate-800 uppercase mb-4">
                MINHAS AULAS — FÍSICA (1º AO 3º ANO)
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {professorAulas.map((com) => (
                  <ComunidadeCard
                    key={com.id}
                    id={com.id}
                    titulo={com.titulo}
                    membros={com.membros}
                    categoria={com.categoria}
                    bannerClass={com.bannerClass}
                  />
                ))}
              </div>
            </section>

            {/* Seção 2 Professor: COMUNIDADES AFINS */}
            <section>
              <h2 className="border-l-4 border-brand pl-2.5 text-xs font-bold tracking-wider text-slate-800 uppercase mb-4">
                COMUNIDADES AFINS
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {professorTematicas.map((com) => (
                  <ComunidadeCard
                    key={com.id}
                    id={com.id}
                    titulo={com.titulo}
                    membros={com.membros}
                    categoria={com.categoria}
                    bannerClass={com.bannerClass}
                  />
                ))}
              </div>
            </section>
          </>
        ) : (
          <>
            {/* Seção 1 Aluno: COMUNIDADES DA MINHA TURMA */}
            <section>
              <h2 className="border-l-4 border-brand pl-2.5 text-xs font-bold tracking-wider text-slate-800 uppercase mb-4">
                COMUNIDADES DA MINHA TURMA
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {alunoMinhaTurma.map((com) => (
                  <ComunidadeCard
                    key={com.id}
                    id={com.id}
                    titulo={com.titulo}
                    membros={com.membros}
                    categoria={com.categoria}
                    bannerClass={com.bannerClass}
                  />
                ))}
              </div>
            </section>

            {/* Seção 2 Aluno: COMUNIDADES AFINS */}
            <section>
              <h2 className="border-l-4 border-brand pl-2.5 text-xs font-bold tracking-wider text-slate-800 uppercase mb-4">
                COMUNIDADES AFINS
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {alunoTematicas.map((com) => (
                  <ComunidadeCard
                    key={com.id}
                    id={com.id}
                    titulo={com.titulo}
                    membros={com.membros}
                    categoria={com.categoria}
                    bannerClass={com.bannerClass}
                  />
                ))}
              </div>
            </section>

            {/* Seção 3 Aluno: MINHAS COMUNIDADES */}
            <section>
              <h2 className="border-l-4 border-brand pl-2.5 text-xs font-bold tracking-wider text-slate-800 uppercase mb-4">
                MINHAS COMUNIDADES
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {alunoMinhasComunidades.map((com) => (
                  <ComunidadeCard
                    key={com.id}
                    id={com.id}
                    titulo={com.titulo}
                    membros={com.membros}
                    categoria={com.categoria}
                    bannerClass={com.bannerClass}
                  />
                ))}
              </div>
            </section>
          </>
        )}
      </div>

      {/* Modal Funcional: + Criar comunidade */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="bg-white rounded-2xl border border-slate-200 shadow-xl w-full max-w-md p-6 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">
                Criar Nova Comunidade
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
                aria-label="Fechar modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateComunidade} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Nome da Comunidade
                </label>
                <input
                  type="text"
                  required
                  value={novoTitulo}
                  onChange={(e) => setNovoTitulo(e.target.value)}
                  placeholder="Ex: Clube de Astronomia CEPI"
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Categoria
                </label>
                <div
                  className={`grid gap-2 ${
                    isProfessor ? "grid-cols-3" : "grid-cols-2"
                  }`}
                >
                  {(
                    (isProfessor
                      ? ["Turma", "Temática", "Panela"]
                      : ["Temática", "Panela"]) as CategoriaComunidade[]
                  ).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setNovaCategoria(cat)}
                      className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                        novaCategoria === cat
                          ? "border-brand bg-brand-soft text-brand"
                          : "border-slate-200 text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Cor do Banner
                </label>
                <div className="flex items-center gap-2.5">
                  {BANNER_OPTIONS.map((opt) => (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => setNovoBanner(opt.value)}
                      title={opt.label}
                      className={`h-8 flex-1 rounded-lg border transition-all cursor-pointer ${
                        opt.value
                      } ${
                        novoBanner === opt.value
                          ? "ring-2 ring-brand border-brand scale-105"
                          : "border-slate-200 opacity-80 hover:opacity-100"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Descrição (opcional)
                </label>
                <textarea
                  rows={3}
                  value={novaDescricao}
                  onChange={(e) => setNovaDescricao(e.target.value)}
                  placeholder="Descreva o objetivo ou a turma desta comunidade..."
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand text-slate-900 resize-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-brand text-white hover:bg-brand-hover transition-colors shadow-xs cursor-pointer"
                >
                  Criar Comunidade
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
