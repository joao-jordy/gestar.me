type GestanteFormProps = {
  action: (formData: FormData) => void | Promise<void>;
  initial?: {
    fullName?: string;
    cpf?: string;
    rg?: string;
    birthDate?: string;
    email?: string;
    mobile?: string;
    landline?: string;
    street?: string;
    number?: string;
    complement?: string;
    neighborhood?: string;
    postalCode?: string;
    city?: string;
    profession?: string;
    occupation?: string;
    educationLevel?: string;
    maritalStatus?: string;
    bloodType?: string;
    state?: string;
    healthPlan?: string;
  };
  submitLabel: string;
};

function Field({
  name,
  label,
  value,
  type = "text",
  required = false,
  maxLength,
}: {
  name: string;
  label: string;
  value?: string;
  type?: string;
  required?: boolean;
  maxLength?: number;
}) {
  return (
    <label className="block text-sm font-medium text-slate-700">
      {label}
      <input
        name={name}
        type={type}
        defaultValue={value ?? ""}
        required={required}
        maxLength={maxLength}
        className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2"
      />
    </label>
  );
}

export function GestanteForm({ action, initial = {}, submitLabel }: GestanteFormProps) {
  return (
    <form action={action} className="grid gap-5 md:grid-cols-2">
      <Field name="fullName" label="Nome completo" value={initial.fullName} required maxLength={80} />
      <Field name="cpf" label="CPF" value={initial.cpf} required maxLength={14} />
      <Field name="rg" label="RG" value={initial.rg} required maxLength={15} />
      <Field name="birthDate" label="Data de nascimento" value={initial.birthDate} type="date" required />
      <Field name="email" label="E-mail" value={initial.email} type="email" required maxLength={254} />
      <Field name="mobile" label="Celular" value={initial.mobile} required maxLength={20} />
      <Field name="landline" label="Telefone fixo" value={initial.landline} maxLength={20} />
      <Field name="street" label="Logradouro" value={initial.street} maxLength={120} />
      <Field name="number" label="Número" value={initial.number} maxLength={20} />
      <Field name="complement" label="Complemento" value={initial.complement} maxLength={80} />
      <Field name="neighborhood" label="Bairro" value={initial.neighborhood} maxLength={80} />
      <Field name="postalCode" label="CEP" value={initial.postalCode} required maxLength={10} />
      <Field name="city" label="Cidade" value={initial.city} required maxLength={80} />
      <Field name="profession" label="Profissão" value={initial.profession} required maxLength={120} />
      <Field name="occupation" label="Ocupação" value={initial.occupation} required maxLength={120} />
      <Field name="educationLevel" label="Escolaridade" value={initial.educationLevel} maxLength={120} />
      <Field name="maritalStatus" label="Estado civil" value={initial.maritalStatus} maxLength={120} />
      <Field name="bloodType" label="Tipo sanguíneo" value={initial.bloodType} maxLength={30} />
      <Field name="state" label="UF" value={initial.state} maxLength={2} />
      <Field name="healthPlan" label="Plano de saúde" value={initial.healthPlan} maxLength={120} />
      <div className="md:col-span-2">
        <button type="submit" className="rounded-lg bg-rose-600 px-5 py-2 font-semibold text-white">
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
