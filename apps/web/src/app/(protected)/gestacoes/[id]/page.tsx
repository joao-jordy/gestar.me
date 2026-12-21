import { eq } from "drizzle-orm";
import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import {
  antecedentesSaude,
  avaliacoesGestacao,
  bebês,
  gestacoes,
  gestantes,
  grausParentesco,
  registrosParto,
} from "@/lib/db/schema";
import { createAssessment, createBebe, createRegistroParto } from "../actions";

export default async function GestacaoDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id: idParam } = await params;
  const gestacaoId = Number(idParam);
  if (!Number.isInteger(gestacaoId)) notFound();

  const [gestacao] = await db.select().from(gestacoes).where(eq(gestacoes.id, gestacaoId)).limit(1);
  if (!gestacao) notFound();
  const [gestante] = await db.select().from(gestantes).where(eq(gestantes.id, gestacao.gestanteId)).limit(1);
  const babies = await db.select().from(bebês).where(eq(bebês.gestacaoId, gestacaoId));
  const births = await db.select().from(registrosParto).where(eq(registrosParto.gestacaoId, gestacaoId));
  const assessments = await db
    .select()
    .from(avaliacoesGestacao)
    .where(eq(avaliacoesGestacao.gestacaoId, gestacaoId));
  const antecedents = await db.select().from(antecedentesSaude).orderBy(antecedentesSaude.name);
  const kinshipDegrees = await db.select().from(grausParentesco).orderBy(grausParentesco.id);
  const createBaby = createBebe.bind(null, gestacaoId);
  const createBirth = createRegistroParto.bind(null, gestacaoId);
  const createPregnancyAssessment = createAssessment.bind(null, gestacaoId);

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold">Gestação #{gestacao.id}</h1>
        {gestante ? (
          <Link href={`/gestantes/${gestante.id}`} className="mt-1 block text-sm text-rose-700">
            {gestante.fullName}
          </Link>
        ) : null}
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <section className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-2">
          <h2 className="text-lg font-semibold">Avaliação da gestação</h2>
          <form action={createPregnancyAssessment} className="mt-4 grid gap-4 md:grid-cols-3">
            <label className="text-sm font-medium">
              Data
              <input name="assessmentDate" type="date" required className="mt-2 w-full rounded-lg border px-3 py-2" />
            </label>
            <label className="text-sm font-medium">
              Antecedente
              <select name="antecedentId" required className="mt-2 w-full rounded-lg border px-3 py-2">
                {antecedents.map((item) => (
                  <option key={item.id} value={item.id}>{item.name}</option>
                ))}
              </select>
            </label>
            <label className="text-sm font-medium">
              Grau de parentesco
              <select name="kinshipDegreeId" required className="mt-2 w-full rounded-lg border px-3 py-2">
                {kinshipDegrees.map((item) => (
                  <option key={item.id} value={item.id}>{item.name}</option>
                ))}
              </select>
            </label>
            <label className="text-sm font-medium md:col-span-3">
              Observação
              <textarea name="notes" rows={3} className="mt-2 w-full rounded-lg border px-3 py-2" />
            </label>
            <button type="submit" className="rounded-lg bg-rose-600 px-4 py-2 font-semibold text-white md:col-span-3">
              Registrar avaliação
            </button>
          </form>
          {assessments.length > 0 ? (
            <div className="mt-6 grid gap-3">
              {assessments.map((assessment) => (
                <div key={assessment.id} className="rounded-lg border border-slate-200 p-4">
                  <div className="font-medium">
                    {assessment.assessmentDate.toISOString().slice(0, 10)}
                  </div>
                  {assessment.notes ? (
                    <p className="mt-1 text-sm text-slate-600">{assessment.notes}</p>
                  ) : null}
                </div>
              ))}
            </div>
          ) : null}
        </section>
        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-semibold">Cadastrar bebê</h2>
          <form action={createBaby} className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-medium sm:col-span-2">
              Nome
              <input name="name" className="mt-2 w-full rounded-lg border px-3 py-2" />
            </label>
            <label className="text-sm font-medium">
              Idade gestacional (semanas)
              <input name="gestationalAgeWeeks" type="number" min="20" max="45" className="mt-2 w-full rounded-lg border px-3 py-2" />
            </label>
            <label className="text-sm font-medium">
              Peso (gramas)
              <input name="weightGrams" type="number" min="1" className="mt-2 w-full rounded-lg border px-3 py-2" />
            </label>
            <label className="text-sm font-medium">
              Altura (cm)
              <input name="heightCm" type="number" min="1" className="mt-2 w-full rounded-lg border px-3 py-2" />
            </label>
            <label className="text-sm font-medium">
              Sexo
              <input name="sex" className="mt-2 w-full rounded-lg border px-3 py-2" />
            </label>
            <label className="text-sm font-medium">
              Tipo sanguíneo
              <input name="bloodType" className="mt-2 w-full rounded-lg border px-3 py-2" />
            </label>
            <label className="text-sm font-medium">
              Apgar
              <input name="apgar" className="mt-2 w-full rounded-lg border px-3 py-2" />
            </label>
            <label className="text-sm font-medium">
              Capurro (semanas)
              <input name="capurroWeeks" type="number" min="20" max="45" className="mt-2 w-full rounded-lg border px-3 py-2" />
            </label>
            <label className="text-sm font-medium">
              Clampeamento (minutos)
              <input name="cordClampingMinutes" type="number" min="0" className="mt-2 w-full rounded-lg border px-3 py-2" />
            </label>
            <label className="text-sm font-medium sm:col-span-2">
              Observação
              <textarea name="observation" rows={3} className="mt-2 w-full rounded-lg border px-3 py-2" />
            </label>
            <button type="submit" className="rounded-lg bg-rose-600 px-4 py-2 font-semibold text-white sm:col-span-2">
              Cadastrar bebê
            </button>
          </form>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-semibold">Registrar parto</h2>
          {babies.length > 0 ? (
            <form action={createBirth} className="mt-4 grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-medium sm:col-span-2">
                Bebê
                <select name="bebeId" required className="mt-2 w-full rounded-lg border px-3 py-2">
                  {babies.map((baby) => (
                    <option key={baby.id} value={baby.id}>{baby.name || `Bebê #${baby.id}`}</option>
                  ))}
                </select>
              </label>
              <label className="text-sm font-medium">
                Data do parto
                <input name="birthDate" type="date" className="mt-2 w-full rounded-lg border px-3 py-2" />
              </label>
              <label className="text-sm font-medium">
                Duração (horas)
                <input name="durationHours" type="number" min="0" className="mt-2 w-full rounded-lg border px-3 py-2" />
              </label>
              <label className="text-sm font-medium">
                Via desejada
                <input name="desiredRoute" className="mt-2 w-full rounded-lg border px-3 py-2" />
              </label>
              <label className="text-sm font-medium">
                Via realizada
                <input name="performedRoute" className="mt-2 w-full rounded-lg border px-3 py-2" />
              </label>
              <label className="text-sm font-medium">
                Posição
                <input name="position" className="mt-2 w-full rounded-lg border px-3 py-2" />
              </label>
              <label className="text-sm font-medium">
                Local
                <input name="birthLocation" className="mt-2 w-full rounded-lg border px-3 py-2" />
              </label>
              <label className="text-sm font-medium">
                Hospital
                <input name="hospitalName" className="mt-2 w-full rounded-lg border px-3 py-2" />
              </label>
              <label className="text-sm font-medium">
                Doula
                <input name="doulaName" className="mt-2 w-full rounded-lg border px-3 py-2" />
              </label>
              <label className="text-sm font-medium">
                Obstetra
                <input name="obstetricianName" className="mt-2 w-full rounded-lg border px-3 py-2" />
              </label>
              <label className="text-sm font-medium">
                Pediatra
                <input name="pediatricianName" className="mt-2 w-full rounded-lg border px-3 py-2" />
              </label>
              <label className="text-sm font-medium sm:col-span-2">
                Observação
                <textarea name="observation" rows={3} className="mt-2 w-full rounded-lg border px-3 py-2" />
              </label>
              <button type="submit" className="rounded-lg bg-rose-600 px-4 py-2 font-semibold text-white sm:col-span-2">
                Registrar parto
              </button>
            </form>
          ) : (
            <p className="mt-4 text-sm text-slate-500">Cadastre um bebê antes de registrar o parto.</p>
          )}
        </section>
      </div>

      <section className="mt-8 grid gap-6 lg:grid-cols-2">
        <div>
          <h2 className="text-lg font-semibold">Bebês</h2>
          {babies.map((baby) => (
            <div key={baby.id} className="mt-3 rounded-lg border border-slate-200 bg-white p-4">
              <div className="font-medium">{baby.name || `Bebê #${baby.id}`}</div>
              {baby.weightGrams ? <div className="text-sm text-slate-600">{baby.weightGrams} g</div> : null}
            </div>
          ))}
        </div>
        <div>
          <h2 className="text-lg font-semibold">Partos registrados</h2>
          {births.map((birth) => (
            <div key={birth.id} className="mt-3 rounded-lg border border-slate-200 bg-white p-4">
              <div className="font-medium">Parto #{birth.id}</div>
              {birth.performedRoute ? <div className="text-sm text-slate-600">Via: {birth.performedRoute}</div> : null}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
