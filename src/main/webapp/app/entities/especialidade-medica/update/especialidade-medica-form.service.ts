import { Service } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import { IEspecialidadeMedica, NewEspecialidadeMedica } from '../especialidade-medica.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IEspecialidadeMedica for edit and NewEspecialidadeMedicaFormGroupInput for create.
 */
type EspecialidadeMedicaFormGroupInput = IEspecialidadeMedica | PartialWithRequiredKeyOf<NewEspecialidadeMedica>;

type EspecialidadeMedicaFormDefaults = Pick<NewEspecialidadeMedica, 'id'>;

type EspecialidadeMedicaFormGroupContent = {
  id: FormControl<IEspecialidadeMedica['id'] | NewEspecialidadeMedica['id']>;
  nome: FormControl<IEspecialidadeMedica['nome']>;
  descricao: FormControl<IEspecialidadeMedica['descricao']>;
};

export type EspecialidadeMedicaFormGroup = FormGroup<EspecialidadeMedicaFormGroupContent>;

@Service()
export class EspecialidadeMedicaFormService {
  createEspecialidadeMedicaFormGroup(especialidadeMedica?: EspecialidadeMedicaFormGroupInput): EspecialidadeMedicaFormGroup {
    const especialidadeMedicaRawValue = {
      ...this.getFormDefaults(),
      ...(especialidadeMedica ?? { id: null }),
    };

    return new FormGroup<EspecialidadeMedicaFormGroupContent>({
      id: new FormControl(
        { value: especialidadeMedicaRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      nome: new FormControl(especialidadeMedicaRawValue.nome),
      descricao: new FormControl(especialidadeMedicaRawValue.descricao),
    });
  }

  getEspecialidadeMedica(form: EspecialidadeMedicaFormGroup): IEspecialidadeMedica | NewEspecialidadeMedica {
    return form.getRawValue();
  }

  resetForm(form: EspecialidadeMedicaFormGroup, especialidadeMedica: EspecialidadeMedicaFormGroupInput): void {
    const especialidadeMedicaRawValue = { ...this.getFormDefaults(), ...especialidadeMedica };
    form.reset({
      ...especialidadeMedicaRawValue,
      id: { value: especialidadeMedicaRawValue.id, disabled: true },
    });
  }

  private getFormDefaults(): EspecialidadeMedicaFormDefaults {
    return {
      id: null,
    };
  }
}
