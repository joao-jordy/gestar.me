import { Service } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import { IMedico, NewMedico } from '../medico.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IMedico for edit and NewMedicoFormGroupInput for create.
 */
type MedicoFormGroupInput = IMedico | PartialWithRequiredKeyOf<NewMedico>;

type MedicoFormDefaults = Pick<NewMedico, 'id'>;

type MedicoFormGroupContent = {
  id: FormControl<IMedico['id'] | NewMedico['id']>;
  nome: FormControl<IMedico['nome']>;
  descricao: FormControl<IMedico['descricao']>;
  especialidadeMedica: FormControl<IMedico['especialidadeMedica']>;
};

export type MedicoFormGroup = FormGroup<MedicoFormGroupContent>;

@Service()
export class MedicoFormService {
  createMedicoFormGroup(medico?: MedicoFormGroupInput): MedicoFormGroup {
    const medicoRawValue = {
      ...this.getFormDefaults(),
      ...(medico ?? { id: null }),
    };

    return new FormGroup<MedicoFormGroupContent>({
      id: new FormControl(
        { value: medicoRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      nome: new FormControl(medicoRawValue.nome),
      descricao: new FormControl(medicoRawValue.descricao),
      especialidadeMedica: new FormControl(medicoRawValue.especialidadeMedica, {
        validators: [Validators.required],
      }),
    });
  }

  getMedico(form: MedicoFormGroup): IMedico | NewMedico {
    return form.getRawValue();
  }

  resetForm(form: MedicoFormGroup, medico: MedicoFormGroupInput): void {
    const medicoRawValue = { ...this.getFormDefaults(), ...medico };
    form.reset({
      ...medicoRawValue,
      id: { value: medicoRawValue.id, disabled: true },
    });
  }

  private getFormDefaults(): MedicoFormDefaults {
    return {
      id: null,
    };
  }
}
