import { Service } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import { INivelDeEscolaridade, NewNivelDeEscolaridade } from '../nivel-de-escolaridade.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts INivelDeEscolaridade for edit and NewNivelDeEscolaridadeFormGroupInput for create.
 */
type NivelDeEscolaridadeFormGroupInput = INivelDeEscolaridade | PartialWithRequiredKeyOf<NewNivelDeEscolaridade>;

type NivelDeEscolaridadeFormDefaults = Pick<NewNivelDeEscolaridade, 'id'>;

type NivelDeEscolaridadeFormGroupContent = {
  id: FormControl<INivelDeEscolaridade['id'] | NewNivelDeEscolaridade['id']>;
  nome: FormControl<INivelDeEscolaridade['nome']>;
  descricao: FormControl<INivelDeEscolaridade['descricao']>;
};

export type NivelDeEscolaridadeFormGroup = FormGroup<NivelDeEscolaridadeFormGroupContent>;

@Service()
export class NivelDeEscolaridadeFormService {
  createNivelDeEscolaridadeFormGroup(nivelDeEscolaridade?: NivelDeEscolaridadeFormGroupInput): NivelDeEscolaridadeFormGroup {
    const nivelDeEscolaridadeRawValue = {
      ...this.getFormDefaults(),
      ...(nivelDeEscolaridade ?? { id: null }),
    };

    return new FormGroup<NivelDeEscolaridadeFormGroupContent>({
      id: new FormControl(
        { value: nivelDeEscolaridadeRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      nome: new FormControl(nivelDeEscolaridadeRawValue.nome),
      descricao: new FormControl(nivelDeEscolaridadeRawValue.descricao),
    });
  }

  getNivelDeEscolaridade(form: NivelDeEscolaridadeFormGroup): INivelDeEscolaridade | NewNivelDeEscolaridade {
    return form.getRawValue();
  }

  resetForm(form: NivelDeEscolaridadeFormGroup, nivelDeEscolaridade: NivelDeEscolaridadeFormGroupInput): void {
    const nivelDeEscolaridadeRawValue = { ...this.getFormDefaults(), ...nivelDeEscolaridade };
    form.reset({
      ...nivelDeEscolaridadeRawValue,
      id: { value: nivelDeEscolaridadeRawValue.id, disabled: true },
    });
  }

  private getFormDefaults(): NivelDeEscolaridadeFormDefaults {
    return {
      id: null,
    };
  }
}
