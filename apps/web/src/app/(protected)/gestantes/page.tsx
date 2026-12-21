import { count, desc, ilike, or } from "drizzle-orm";
import Link from "next/link";
import { db } from "@/lib/db";
import { gestantes } from "@/lib/db/schema";
import { deleteGestante } from "./actions";
import { getSession } from "@/lib/auth/session";

export default async function GestantesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; page?: string }>;
}) {
  const params = await searchParams;
  const query = params.q?.trim() ?? "";
  const page = Math.max(1, Number(params.page ?? "1") || 1);
  const pageSize = 20;
  const session = await getSession();

  const filter = query
    ? or(ilike(gestantes.fullName, `%${query}%`), ilike(gestantes.cpf, `%${query}%`))
    : undefined;

  const [items, totalRows] = await Promise.all([
    db
      .select()
      .from(gestantes)
      .where(filter)
      .orderBy(desc(gestantes.updatedAt))
      .limit(pageSize)
      .offset((page - 1) * pageSize),
    db
      .select({ value: count() })
      .from(gestantes)
      .where(filter),
  ]);

  const total = Number(totalRows[0]?.value ?? 0);
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Gestantes</h1>
          <p className="text-sm text-slate-600">Cadastro e consulta operacional</p>
        </div>
        <Link
          href="/gestantes/new"
          className="rounded-lg bg-rose-600 px-4 py-2 font-semibold text-white"
        >
          Nova gestante
        </Link>
      </div>

      <form className="mt-6 flex gap-2" method="get">
        <input
          name="q"
          defaultValue={query}
          placeholder="Buscar por nome ou CPF"
          className="w-full max-w-md rounded-lg border border-slate-300 px-3 py-2"
        />
        <button className="rounded-lg border border-slate-300 px-4 py-2">Buscar</button>
      </form>

      <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50">
            <tr>
              <th className="px-4 py-3">Nome</th>
              <th className="px-4 py-3">CPF</th>
              <th className="px-4 py-3">Celular</th>
              <th className="px-4 py-3">Ações</th>
            </tr>
          </thead>
          <tbody>
            {items.map((gestante) => (
              <tr key={gestante.id} className="border-b border-slate-100 last:border-0">
                <td className="px-4 py-3 font-medium">
                  <Link href={`/gestantes/${gestante.id}`} className="text-rose-700">
                    {gestante.fullName}
                  </Link>
                </td>
                <td className="px-4 py-3">{gestante.cpf}</td>
                <td className="px-4 py-3">{gestante.mobile}</td>
                <td className="px-4 py-3">
                  <div className="flex gap-3">
                    <Link href={`/gestantes/${gestante.id}/edit`} className="text-rose-700">
                      Editar
                    </Link>
                    {session?.role === "ROLE_ADMIN" ? (
                      <form action={deleteGestante.bind(null, gestante.id)}>
                        <button type="submit" className="text-slate-600">Excluir</button>
                      </form>
                    ) : null}
                  </div>
                </td>
              </tr>
            ))}
            {items.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-4 py-10 text-center text-slate-500">
                  Nenhum cadastro encontrado.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>

      {totalPages > 1 ? (
        <div className="mt-4 flex gap-2">
          {Array.from({ length: totalPages }, (_, index) => index + 1).map((itemPage) => (
            <Link
              key={itemPage}
              href={`/gestantes?q=${encodeURIComponent(query)}&page=${itemPage}`}
              className={`rounded px-3 py-1 ${itemPage === page ? "bg-slate-900 text-white" : "border"}`}
            >
              {itemPage}
            </Link>
          ))}
        </div>
      ) : null}
    </main>
  );
}
