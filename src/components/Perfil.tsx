"use client";

import React from "react";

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
                {/* 4. Textos (Nome e Série) que ficarão ao lado do Avatar */}
                <div className="flex-1 pb-2">
                <h1 className="text-xl font-bold text-content-primary">
                Pedro Marques
                </h1>
                <p className="text-xs text-content-secondary font-medium mt-0.5">
                2º Ano B — Ensino Médio
                </p>
                </div>
                  {/* 5. Botão de Editar Perfil (Alinhado à direita) */}
                  <div className="pb-2">
                  <button type="button" className="px-4 py-1.5 border border-surface-border rounded-lg text-xs font-semibold text-content-secondary hover:bg-surface-subtle hover:text-content-primary transition-colors">
                  Editar Perfil
                  </button>
                  </div>

          </div>        
  );
}