import { Service } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import { IDoula, NewDoula } from '../doula.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IDoula for edit and NewDoulaFormGroupInput for create.
 */
type DoulaFormGroupInput = IDoula | PartialWithRequiredKeyOf<NewDoula>;

type DoulaFormDefaults = Pick<NewDoula, 'id'>;

type DoulaFormGroupContent = {
  id: FormControl<IDoula['id'] | NewDoula['id']>;
  nome: FormControl<IDoula['nome']>;
  descricao: FormControl<IDoula['descricao']>;
};

export type DoulaFormGroup = FormGroup<DoulaFormGroupContent>;

@Service()
export class DoulaFormService {
  createDoulaFormGroup(doula?: DoulaFormGroupInput): DoulaFormGroup {
    const doulaRawValue = {
      ...this.getFormDefaults(),
      ...(doula ?? { id: null }),
    };

    return new FormGroup<DoulaFormGroupContent>({
      id: new FormControl(
        { value: doulaRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      nome: new FormControl(doulaRawValue.nome),
      descricao: new FormControl(doulaRawValue.descricao),
    });
  }

  getDoula(form: DoulaFormGroup): IDoula | NewDoula {
    return form.getRawValue();
  }

  resetForm(form: DoulaFormGroup, doula: DoulaFormGroupInput): void {
    const doulaRawValue = { ...this.getFormDefaults(), ...doula };
    form.reset({
      ...doulaRawValue,
      id: { value: doulaRawValue.id, disabled: true },
    });
  }

  private getFormDefaults(): DoulaFormDefaults {
    return {
      id: null,
    };
  }
}
