import { Service } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import { IProfissao, NewProfissao } from '../profissao.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IProfissao for edit and NewProfissaoFormGroupInput for create.
 */
type ProfissaoFormGroupInput = IProfissao | PartialWithRequiredKeyOf<NewProfissao>;

type ProfissaoFormDefaults = Pick<NewProfissao, 'id'>;

type ProfissaoFormGroupContent = {
  id: FormControl<IProfissao['id'] | NewProfissao['id']>;
  nome: FormControl<IProfissao['nome']>;
  descricao: FormControl<IProfissao['descricao']>;
};

export type ProfissaoFormGroup = FormGroup<ProfissaoFormGroupContent>;

@Service()
export class ProfissaoFormService {
  createProfissaoFormGroup(profissao?: ProfissaoFormGroupInput): ProfissaoFormGroup {
    const profissaoRawValue = {
      ...this.getFormDefaults(),
      ...(profissao ?? { id: null }),
    };

    return new FormGroup<ProfissaoFormGroupContent>({
      id: new FormControl(
        { value: profissaoRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      nome: new FormControl(profissaoRawValue.nome),
      descricao: new FormControl(profissaoRawValue.descricao),
    });
  }

  getProfissao(form: ProfissaoFormGroup): IProfissao | NewProfissao {
    return form.getRawValue();
  }

  resetForm(form: ProfissaoFormGroup, profissao: ProfissaoFormGroupInput): void {
    const profissaoRawValue = { ...this.getFormDefaults(), ...profissao };
    form.reset({
      ...profissaoRawValue,
      id: { value: profissaoRawValue.id, disabled: true },
    });
  }

  private getFormDefaults(): ProfissaoFormDefaults {
    return {
      id: null,
    };
  }
}
