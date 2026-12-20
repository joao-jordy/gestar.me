import { Service } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import { ISexo, NewSexo } from '../sexo.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts ISexo for edit and NewSexoFormGroupInput for create.
 */
type SexoFormGroupInput = ISexo | PartialWithRequiredKeyOf<NewSexo>;

type SexoFormDefaults = Pick<NewSexo, 'id'>;

type SexoFormGroupContent = {
  id: FormControl<ISexo['id'] | NewSexo['id']>;
  nome: FormControl<ISexo['nome']>;
  descricao: FormControl<ISexo['descricao']>;
};

export type SexoFormGroup = FormGroup<SexoFormGroupContent>;

@Service()
export class SexoFormService {
  createSexoFormGroup(sexo?: SexoFormGroupInput): SexoFormGroup {
    const sexoRawValue = {
      ...this.getFormDefaults(),
      ...(sexo ?? { id: null }),
    };

    return new FormGroup<SexoFormGroupContent>({
      id: new FormControl(
        { value: sexoRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      nome: new FormControl(sexoRawValue.nome),
      descricao: new FormControl(sexoRawValue.descricao),
    });
  }

  getSexo(form: SexoFormGroup): ISexo | NewSexo {
    return form.getRawValue();
  }

  resetForm(form: SexoFormGroup, sexo: SexoFormGroupInput): void {
    const sexoRawValue = { ...this.getFormDefaults(), ...sexo };
    form.reset({
      ...sexoRawValue,
      id: { value: sexoRawValue.id, disabled: true },
    });
  }

  private getFormDefaults(): SexoFormDefaults {
    return {
      id: null,
    };
  }
}
