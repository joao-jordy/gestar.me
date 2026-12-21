import { createGestacao } from "@/app/(protected)/gestacoes/actions";

function Field({
  name,
  label,
  type = "date",
}: {
  name: string;
  label: string;
  type?: string;
}) {
  return (
    <label className="block text-sm font-medium text-slate-700">
      {label}
      <input name={name} type={type} className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2" />
    </label>
  );
}

export default async function NewGestacaoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const gestanteId = Number(id);
  const action = createGestacao.bind(null, gestanteId);

  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="text-2xl font-bold">Nova gestação</h1>
      <form action={action} className="mt-6 grid gap-5 rounded-xl border border-slate-200 bg-white p-6 md:grid-cols-3">
        <Field name="lastMenstrualPeriod" label="Última menstruação" />
        <Field name="probableDeliveryDate" label="Parto provável" />
        <Field name="ultrasoundDeliveryDate" label="Parto por ultrassom" />
        <label className="block text-sm font-medium text-slate-700 md:col-span-3">
          Observação
          <textarea name="observation" rows={4} className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2" />
        </label>
        <button type="submit" className="rounded-lg bg-rose-600 px-5 py-2 font-semibold text-white md:col-span-3">
          Cadastrar gestação
        </button>
      </form>
    </main>
  );
}
