import { Users } from "lucide-react";

export default function ComunidadesPage() {
  return (
    <div className="h-full overflow-y-auto pb-10">
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-brand-soft text-brand flex items-center justify-center">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-slate-900">Hub de Comunidades</h1>
            <p className="text-xs text-slate-500">
              Explore turmas, disciplinas e grupos de estudo do CEPI.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
