"use client";

import { SidebarEsquerda } from "../components/SidebarEsquerda";
import { Feed } from "../components/Feed";
import { SidebarDireita } from "../components/SidebarDireita";
import { useRole } from "../context/RoleContext";


export default function Home() {
  const { role } = useRole();

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">

      {/* Grid com 3 Colunas (Sidebar Esquerda + Feed + Sidebar Direita) */}
      <div className="flex gap-6 items-start">
        <SidebarEsquerda />
        <Feed />
        <SidebarDireita />
      </div>  
    </main>
  );
}