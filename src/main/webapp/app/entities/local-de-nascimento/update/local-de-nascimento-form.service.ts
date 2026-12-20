import { Service } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import { ILocalDeNascimento, NewLocalDeNascimento } from '../local-de-nascimento.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts ILocalDeNascimento for edit and NewLocalDeNascimentoFormGroupInput for create.
 */
type LocalDeNascimentoFormGroupInput = ILocalDeNascimento | PartialWithRequiredKeyOf<NewLocalDeNascimento>;

type LocalDeNascimentoFormDefaults = Pick<NewLocalDeNascimento, 'id'>;

type LocalDeNascimentoFormGroupContent = {
  id: FormControl<ILocalDeNascimento['id'] | NewLocalDeNascimento['id']>;
  nome: FormControl<ILocalDeNascimento['nome']>;
  descricao: FormControl<ILocalDeNascimento['descricao']>;
};

export type LocalDeNascimentoFormGroup = FormGroup<LocalDeNascimentoFormGroupContent>;

@Service()
export class LocalDeNascimentoFormService {
  createLocalDeNascimentoFormGroup(localDeNascimento?: LocalDeNascimentoFormGroupInput): LocalDeNascimentoFormGroup {
    const localDeNascimentoRawValue = {
      ...this.getFormDefaults(),
      ...(localDeNascimento ?? { id: null }),
    };

    return new FormGroup<LocalDeNascimentoFormGroupContent>({
      id: new FormControl(
        { value: localDeNascimentoRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      nome: new FormControl(localDeNascimentoRawValue.nome),
      descricao: new FormControl(localDeNascimentoRawValue.descricao),
    });
  }

  getLocalDeNascimento(form: LocalDeNascimentoFormGroup): ILocalDeNascimento | NewLocalDeNascimento {
    return form.getRawValue();
  }

  resetForm(form: LocalDeNascimentoFormGroup, localDeNascimento: LocalDeNascimentoFormGroupInput): void {
    const localDeNascimentoRawValue = { ...this.getFormDefaults(), ...localDeNascimento };
    form.reset({
      ...localDeNascimentoRawValue,
      id: { value: localDeNascimentoRawValue.id, disabled: true },
    });
  }

  private getFormDefaults(): LocalDeNascimentoFormDefaults {
    return {
      id: null,
    };
  }
}
