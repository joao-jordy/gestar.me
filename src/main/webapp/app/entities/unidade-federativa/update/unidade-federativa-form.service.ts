import { Service } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import { IUnidadeFederativa, NewUnidadeFederativa } from '../unidade-federativa.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IUnidadeFederativa for edit and NewUnidadeFederativaFormGroupInput for create.
 */
type UnidadeFederativaFormGroupInput = IUnidadeFederativa | PartialWithRequiredKeyOf<NewUnidadeFederativa>;

type UnidadeFederativaFormDefaults = Pick<NewUnidadeFederativa, 'id'>;

type UnidadeFederativaFormGroupContent = {
  id: FormControl<IUnidadeFederativa['id'] | NewUnidadeFederativa['id']>;
  nome: FormControl<IUnidadeFederativa['nome']>;
  descricao: FormControl<IUnidadeFederativa['descricao']>;
};

export type UnidadeFederativaFormGroup = FormGroup<UnidadeFederativaFormGroupContent>;

@Service()
export class UnidadeFederativaFormService {
  createUnidadeFederativaFormGroup(unidadeFederativa?: UnidadeFederativaFormGroupInput): UnidadeFederativaFormGroup {
    const unidadeFederativaRawValue = {
      ...this.getFormDefaults(),
      ...(unidadeFederativa ?? { id: null }),
    };

    return new FormGroup<UnidadeFederativaFormGroupContent>({
      id: new FormControl(
        { value: unidadeFederativaRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      nome: new FormControl(unidadeFederativaRawValue.nome),
      descricao: new FormControl(unidadeFederativaRawValue.descricao),
    });
  }

  getUnidadeFederativa(form: UnidadeFederativaFormGroup): IUnidadeFederativa | NewUnidadeFederativa {
    return form.getRawValue();
  }

  resetForm(form: UnidadeFederativaFormGroup, unidadeFederativa: UnidadeFederativaFormGroupInput): void {
    const unidadeFederativaRawValue = { ...this.getFormDefaults(), ...unidadeFederativa };
    form.reset({
      ...unidadeFederativaRawValue,
      id: { value: unidadeFederativaRawValue.id, disabled: true },
    });
  }

  private getFormDefaults(): UnidadeFederativaFormDefaults {
    return {
      id: null,
    };
  }
}
