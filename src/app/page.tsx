import { RoleSwitcher } from "../context/RoleSwitcher";

export default function Home() {
  return (
    <main className="min-h-screen p-8 flex flex-col items-center justify-center gap-6 bg-slate-50">
      <h1 className="text-xl font-bold text-slate-800">RiseUp - Seletor de Perfis</h1>
      <RoleSwitcher />
    </main>
  );
}