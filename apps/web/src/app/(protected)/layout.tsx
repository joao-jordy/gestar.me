import { redirect } from "next/navigation";
import Link from "next/link";
import { getSession } from "@/lib/auth/session";
import { LogoutButton } from "@/components/logout-button";

export default async function ProtectedLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  if (!session) redirect("/login");

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <Link href="/gestantes" className="font-bold text-slate-950">
            Gestar.me
          </Link>
          <div className="flex items-center gap-4 text-sm">
            <Link href="/gestantes" className="text-slate-700 hover:text-slate-950">
              Gestantes
            </Link>
            {session.role === "ROLE_ADMIN" ? (
              <Link href="/configuracao" className="text-slate-700 hover:text-slate-950">
                Configuração
              </Link>
            ) : null}
            <span>{session.name}</span>
            <LogoutButton />
          </div>
        </nav>
      </header>
      {children}
    </div>
  );
}
