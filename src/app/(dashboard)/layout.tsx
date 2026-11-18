"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { TopNavbar } from "@/components/TopNavbar";
import { SidebarEsquerda } from "@/components/SidebarEsquerda";
import { useRole } from "@/context/RoleContext";
import { FeedProvider } from "@/context/FeedContext";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { role, isAuthenticated } = useRole();
  const router = useRouter();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isMounted && !isAuthenticated) {
      router.push("/selecionar-perfil");
    }
  }, [isMounted, isAuthenticated, router]);

  if (!isMounted || !isAuthenticated || !role) {
    return null;
  }

  return (
    <FeedProvider>
      <TopNavbar />
      <div className="max-w-7xl mx-auto px-4 pt-6 flex gap-6 h-[calc(100vh-4rem)] overflow-hidden">
        <SidebarEsquerda />
        <main className="flex-1 h-full overflow-hidden flex flex-col">
          {children}
        </main>
      </div>
    </FeedProvider>
  );
}
