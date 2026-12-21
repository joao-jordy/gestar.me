import { asc, eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth/authorization";
import { db } from "@/lib/db";
import { catalogs } from "@/lib/db/schema";

export default async function ConfiguracaoPage() {
  const session = await requireAdmin().catch(() => null);
  if (!session) redirect("/gestantes");

  const items = await db
    .select()
    .from(catalogs)
    .where(eq(catalogs.active, true))
    .orderBy(asc(catalogs.kind), asc(catalogs.name));

  const groups = items.reduce<Record<string, typeof items>>((result, item) => {
    result[item.kind] ??= [];
    result[item.kind].push(item);
    return result;
  }, {});

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-2xl font-bold">Configuração</h1>
      <p className="mt-1 text-sm text-slate-600">
        Catálogos ativos utilizados pelo cadastro clínico
      </p>
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {Object.entries(groups).map(([kind, values]) => (
          <section key={kind} className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="font-semibold capitalize">{kind.replaceAll("_", " ")}</h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-700">
              {values.map((item) => (
                <li key={item.id} className="border-b border-slate-100 pb-2 last:border-0">
                  {item.name}
                  {item.description ? (
                    <span className="block text-xs text-slate-500">{item.description}</span>
                  ) : null}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
