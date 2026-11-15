"use client";

import { useState } from "react"; // Importei o useState
import { SidebarEsquerda } from "../components/SidebarEsquerda";
import { Feed } from "../components/Feed";
import { SidebarDireita } from "../components/SidebarDireita";
import { useRole } from "../context/RoleContext";
import { Perfil } from "../components/Perfil"; // Importei o novo componente

export default function Home() {
  const { role } = useRole();

  const [activeTab, setActiveTab] = useState("feed");
  return (
<<<<<<< HEAD
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Grid com 3 Colunas (Sidebar Esquerda + Feed + Sidebar Direita) */}
      <div className="flex gap-6 items-start">

        <SidebarEsquerda activeTab={activeTab} onTabChange={setActiveTab} />
        {activeTab === "feed" && <Feed />}
        {activeTab === "perfil" && <Perfil />}
        {activeTab !== "feed" && activeTab !== "perfil" && (
        <div className="flex-1 max-w-2xl mx-auto w-full text-center py-10 text-content-secondary">
          Em construção...
          </div>
        )}
    <SidebarDireita />
    </div>  
=======
    <main className="h-[calc(100vh-4rem)] overflow-hidden max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Grid com 3 Colunas (Sidebar Esquerda + Feed + Sidebar Direita) */}
      <div className="flex gap-6 items-start h-full">
        <div className="hidden lg:block w-64 h-full overflow-y-auto">
        <SidebarEsquerda />
        </div>
        <div className="flex-1 h-full overflow-y-auto pr-2 space-y-6">
          <Feed />
        </div>
        <SidebarDireita />
      </div>  
>>>>>>> develop
    </main>
  );
}
