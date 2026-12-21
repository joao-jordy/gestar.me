import { GestanteForm } from "@/components/gestante-form";
import { createGestante } from "../actions";

export default function NewGestantePage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="text-2xl font-bold">Nova gestante</h1>
      <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6">
        <GestanteForm action={createGestante} submitLabel="Cadastrar" />
      </div>
    </main>
  );
}
