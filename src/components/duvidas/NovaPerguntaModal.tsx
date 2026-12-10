"use client";

import React, { useState, useRef } from "react";
import { X, Paperclip, FileText, ChevronDown } from "lucide-react";
import { Duvida, DuvidaAnexo } from "@/mocks/duvidasMock";

interface NovaPerguntaModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (novaDuvida: Duvida) => void;
  autorNome?: string;
}

const MATERIAS = [
  "Matemática",
  "Física",
  "Química",
  "Biologia",
  "História",
  "Geografia",
  "Português",
  "Filosofia",
  "Sociologia",
];

export function NovaPerguntaModal({
  isOpen,
  onClose,
  onCreate,
  autorNome = "Pedro Marques",
}: NovaPerguntaModalProps) {
  const [textoDuvida, setTextoDuvida] = useState("");
  const [materia, setMateria] = useState(MATERIAS[0]);
  const [anexo, setAnexo] = useState<DuvidaAnexo | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const processarArquivo = (file: File) => {
    const sizeInKB = file.size / 1024;
    const formattedSize =
      sizeInKB > 1024
        ? `${(sizeInKB / 1024).toFixed(1)} MB`
        : `${Math.max(1, Math.round(sizeInKB))} KB`;

    const ext = file.name.split(".").pop() || "file";

    setAnexo({
      name: file.name,
      size: formattedSize,
      type: ext.toLowerCase(),
      url: URL.createObjectURL(file),
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    processarArquivo(file);
    e.target.value = "";
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processarArquivo(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const textoLimpo = textoDuvida.trim();
    if (!textoLimpo) return;

    const tituloFormatado =
      textoLimpo.length > 90
        ? `${textoLimpo.slice(0, 87).trim()}...`
        : textoLimpo;

    const slug = tituloFormatado
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    const tags = materia ? [materia, "2º Ano"] : ["2º Ano"];

    const novaDuvida: Duvida = {
      id: `${slug || "duvida"}-${Date.now()}`,
      titulo: tituloFormatado,
      descricao: textoLimpo,
      votos: 0,
      hasVoted: false,
      respostasCount: 0,
      temRespostaAceita: false,
      tags,
      disciplina: materia || "Geral",
      autor: autorNome,
      isMinhaPergunta: true,
      tempo: "agora",
      visualizacoes: 1,
      anexo: anexo || undefined,
      respostas: [],
    };

    onCreate(novaDuvida);
    setTextoDuvida("");
    setMateria(MATERIAS[0]);
    setAnexo(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="rounded-2xl bg-white shadow-xl max-w-lg w-full overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cabeçalho */}
        <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-900">
            Fazer uma nova pergunta
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
            aria-label="Fechar modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Campos do Formulário */}
          <div className="p-6 space-y-5">
            {/* Sua Dúvida */}
            <div>
              <label className="text-xs font-bold text-slate-800 mb-1.5 block">
                Sua Dúvida
              </label>
              <textarea
                rows={4}
                required
                value={textoDuvida}
                onChange={(e) => setTextoDuvida(e.target.value)}
                placeholder="Digite sua dúvida detalhadamente aqui... (ex: Qual a fórmula usada na questão 3?)"
                className="w-full border border-slate-200 rounded-xl p-3.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-brand focus:outline-none resize-none transition-colors"
              />
            </div>

            {/* Matéria (opcional) */}
            <div>
              <label className="text-xs mb-1.5 block">
                <span className="font-bold text-slate-800">Matéria </span>
                <span className="font-normal text-slate-400">(opcional)</span>
              </label>
              <div className="relative">
                <select
                  value={materia}
                  onChange={(e) => setMateria(e.target.value)}
                  className="w-full appearance-none rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 pr-10 text-sm text-slate-700 focus:border-brand focus:outline-none transition-colors cursor-pointer"
                >
                  {MATERIAS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-slate-400 pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            {/* Dropzone de Anexo */}
            <div>
              <div
                role="button"
                tabIndex={0}
                onClick={() => fileInputRef.current?.click()}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    fileInputRef.current?.click();
                  }
                }}
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-xl p-6 flex flex-col items-center justify-center text-center cursor-pointer transition ${
                  isDragging
                    ? "border-brand bg-emerald-50/40"
                    : "border-slate-200 hover:border-brand/50"
                }`}
              >
                <div className="w-10 h-10 rounded-full bg-emerald-50 text-brand flex items-center justify-center mb-2.5">
                  <Paperclip className="w-4 h-4" />
                </div>

                <p className="text-xs sm:text-sm text-slate-700">
                  Arraste e solte arquivos aqui ou{" "}
                  <span className="text-brand font-medium">
                    clique para selecionar
                  </span>
                </p>

                <span className="text-xs text-slate-400 mt-1">
                  PNG, JPG ou PDF
                </span>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".png,.jpg,.jpeg,.pdf"
                  className="hidden"
                  onChange={handleFileChange}
                />
              </div>

              {/* Pílula discreta do arquivo selecionado */}
              {anexo && (
                <div className="mt-2.5 flex items-center justify-between px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <FileText className="w-3.5 h-3.5 text-brand shrink-0" />
                    <span className="font-semibold text-slate-700 truncate">
                      {anexo.name}
                    </span>
                    <span className="text-slate-400 shrink-0">
                      ({anexo.size})
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setAnexo(null)}
                    className="p-0.5 text-slate-400 hover:text-red-500 transition-colors shrink-0 cursor-pointer"
                    title="Remover arquivo"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Rodapé */}
          <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-brand hover:bg-emerald-600 text-white text-sm font-semibold transition cursor-pointer"
            >
              Publicar Pergunta
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
