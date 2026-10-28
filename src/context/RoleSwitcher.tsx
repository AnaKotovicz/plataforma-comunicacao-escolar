"use client";

import { useRole, UserRole } from "../context/RoleContext";

const roles: { id: UserRole; label: string }[] = [
  { id: "ALUNO", label: "Aluno" },
  { id: "PROFESSOR", label: "Professor" },
  { id: "PAI", label: "Pai / Responsável" },
];

export function RoleSwitcher() {
  const { role, setRole } = useRole();

  return (
    <div className="inline-flex items-center gap-1 bg-slate-100 p-1 rounded-lg border border-slate-200">
      {roles.map((r) => {
        const isActive = role === r.id;
        return (
          <button
            key={r.id}
            onClick={() => setRole(r.id)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${
              isActive
                ? "bg-[#00B74A] text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/70"
            }`}
          >
            {r.label}
          </button>
        );
      })}
    </div>
  );
}