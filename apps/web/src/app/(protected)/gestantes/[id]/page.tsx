import { desc, eq } from "drizzle-orm";
import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { gestacoes, gestantes } from "@/lib/db/schema";

export default async function GestanteDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id: idParam } = await params;
  const id = Number(idParam);
  if (!Number.isInteger(id)) notFound();

  const [gestante] = await db.select().from(gestantes).where(eq(gestantes.id, id)).limit(1);
  if (!gestante) notFound();
  const pregnancies = await db
    .select()
    .from(gestacoes)
    .where(eq(gestacoes.gestanteId, id))
    .orderBy(desc(gestacoes.createdAt));

  return (
    <main className="mx-auto max-w-5xl px-4 py-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">{gestante.fullName}</h1>
          <p className="text-sm text-slate-600">CPF {gestante.cpf}</p>
        </div>
        <Link href={`/gestantes/${id}/gestacoes/new`} className="rounded-lg bg-rose-600 px-4 py-2 font-semibold text-white">
          Nova gestação
        </Link>
      </div>

      <section className="mt-8">
        <h2 className="text-lg font-semibold">Gestações</h2>
        <div className="mt-3 grid gap-3">
          {pregnancies.map((pregnancy) => (
            <Link
              key={pregnancy.id}
              href={`/gestacoes/${pregnancy.id}`}
              className="rounded-xl border border-slate-200 bg-white p-4 hover:border-rose-300"
            >
              <div className="font-medium">Gestação #{pregnancy.id}</div>
              {pregnancy.observation ? (
                <p className="mt-1 text-sm text-slate-600">{pregnancy.observation}</p>
              ) : null}
            </Link>
          ))}
          {pregnancies.length === 0 ? (
            <p className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-slate-500">
              Nenhuma gestação registrada.
            </p>
          ) : null}
        </div>
      </section>
    </main>
  );
}
