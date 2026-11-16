"use client";

import React from "react";
import { Star, Check, MessageSquare, Users } from "lucide-react";

export function Perfil() {
  return (
    <div className="flex-1 space-y-6 max-w-2xl mx-auto w-full">   
    {/* CARD DO CABEÇALHO */}
      <div className="bg-surface-card rounded-2xl shadow-card border border-surface-border overflow-hidden"></div>
      {/* Usei h-32 para dar altura e um bg-gradient para ficar mais bonito que um verde chapado */}
        <div className="h-32 bg-gradient-to-r from-brand to-brand-hover relative">
        {/* No futuro vou colocar os círculos de fundo aqui */}
        </div>
          {/*Área de Informações (Abaixo da capa)*/}
          <div className="px-6 pb-6"></div>
            {/* Container Flex para alinhar o Avatar e os Textos lado a lado */}
            <div className="flex items-end gap-4 -mt-12 relative z-10"></div>
              {/* Avatar com Margem Negativa (-mt-12 puxa ele para cima da capa verde) */}
              <div className="w-24 h-24 rounded-full bg-brand text-white font-bold text-3xl flex items-center justify-center border-4 border-surface-card shadow-sm shrink-0">
              PM
              </div>
                {/* Textos (Nome e Série) que ficarão ao lado do Avatar */}
                <div className="flex-1 pb-2">
                <h1 className="text-xl font-bold text-content-primary">
                Pedro Marques
                </h1>
                <p className="text-xs text-content-secondary font-medium mt-0.5">
                2º Ano B — Ensino Médio
                </p>
                </div>
                  {/* Botão de Editar Perfil (Alinhado à direita) */}
                  <div className="pb-2">
                  <button type="button" className="px-4 py-1.5 border border-surface-border rounded-lg text-xs font-semibold text-content-secondary hover:bg-surface-subtle hover:text-content-primary transition-colors">
                  Editar Perfil
                  </button>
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
</div> /* Fim da div principal */        
  );
}