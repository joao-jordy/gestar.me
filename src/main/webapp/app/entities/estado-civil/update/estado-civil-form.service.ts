import { Service } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import { IEstadoCivil, NewEstadoCivil } from '../estado-civil.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IEstadoCivil for edit and NewEstadoCivilFormGroupInput for create.
 */
type EstadoCivilFormGroupInput = IEstadoCivil | PartialWithRequiredKeyOf<NewEstadoCivil>;

type EstadoCivilFormDefaults = Pick<NewEstadoCivil, 'id'>;

type EstadoCivilFormGroupContent = {
  id: FormControl<IEstadoCivil['id'] | NewEstadoCivil['id']>;
  nome: FormControl<IEstadoCivil['nome']>;
  descricao: FormControl<IEstadoCivil['descricao']>;
};

export type EstadoCivilFormGroup = FormGroup<EstadoCivilFormGroupContent>;

@Service()
export class EstadoCivilFormService {
  createEstadoCivilFormGroup(estadoCivil?: EstadoCivilFormGroupInput): EstadoCivilFormGroup {
    const estadoCivilRawValue = {
      ...this.getFormDefaults(),
      ...(estadoCivil ?? { id: null }),
    };

    return new FormGroup<EstadoCivilFormGroupContent>({
      id: new FormControl(
        { value: estadoCivilRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      nome: new FormControl(estadoCivilRawValue.nome),
      descricao: new FormControl(estadoCivilRawValue.descricao),
    });
  }

  getEstadoCivil(form: EstadoCivilFormGroup): IEstadoCivil | NewEstadoCivil {
    return form.getRawValue();
  }

  resetForm(form: EstadoCivilFormGroup, estadoCivil: EstadoCivilFormGroupInput): void {
    const estadoCivilRawValue = { ...this.getFormDefaults(), ...estadoCivil };
    form.reset({
      ...estadoCivilRawValue,
      id: { value: estadoCivilRawValue.id, disabled: true },
    });
  }

  private getFormDefaults(): EstadoCivilFormDefaults {
    return {
      id: null,
    };
  }
}
