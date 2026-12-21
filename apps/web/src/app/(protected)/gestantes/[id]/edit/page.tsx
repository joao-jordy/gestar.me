import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { gestantes } from "@/lib/db/schema";
import { GestanteForm } from "@/components/gestante-form";
import { updateGestante } from "../../actions";

export default async function EditGestantePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id: idParam } = await params;
  const id = Number(idParam);
  if (!Number.isInteger(id)) notFound();

  const [gestante] = await db.select().from(gestantes).where(eq(gestantes.id, id)).limit(1);
  if (!gestante) notFound();

  const action = updateGestante.bind(null, id);
  return (
    <main className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="text-2xl font-bold">Editar gestante</h1>
      <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6">
        <GestanteForm
          action={action}
          submitLabel="Salvar"
          initial={{
            fullName: gestante.fullName,
            cpf: gestante.cpf,
            rg: gestante.rg,
            birthDate: gestante.birthDate.toISOString().slice(0, 10),
            email: gestante.email,
            mobile: gestante.mobile,
            landline: gestante.landline ?? "",
            street: gestante.street ?? "",
            number: gestante.number ?? "",
            complement: gestante.complement ?? "",
            neighborhood: gestante.neighborhood ?? "",
            postalCode: gestante.postalCode,
            city: gestante.city,
            profession: gestante.profession,
            occupation: gestante.occupation,
            educationLevel: gestante.educationLevel ?? "",
            maritalStatus: gestante.maritalStatus ?? "",
            bloodType: gestante.bloodType ?? "",
            state: gestante.state ?? "",
            healthPlan: gestante.healthPlan ?? "",
          }}
        />
      </div>
    </main>
  );
}
