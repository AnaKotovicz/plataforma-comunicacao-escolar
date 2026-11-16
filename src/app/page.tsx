"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { SidebarEsquerda } from "../components/SidebarEsquerda";
import { Feed } from "../components/Feed";
import { SidebarDireita } from "../components/SidebarDireita";
import { useRole } from "../context/RoleContext";

export default function Home() {
  const { role, isAuthenticated } = useRole();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/selecionar-perfil");
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated || !role) {
    return null;
  }

  return (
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
    </main>
  );
}
