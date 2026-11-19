"use client";

import { Perfil } from "@/components/Perfil";
import { FeedWidgets } from "@/components/feeds/FeedWidgets";

export default function PerfilPage() {
  return (
    <div className="flex gap-6 h-full overflow-hidden">
      <div className="flex-1 min-w-0 overflow-y-auto pb-10 pr-2 space-y-6">
        <Perfil />
      </div>
      <FeedWidgets />
    </div>
  );
}
