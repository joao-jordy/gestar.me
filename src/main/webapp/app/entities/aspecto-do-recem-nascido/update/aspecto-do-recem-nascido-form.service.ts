import { Service } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import { IAspectoDoRecemNascido, NewAspectoDoRecemNascido } from '../aspecto-do-recem-nascido.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IAspectoDoRecemNascido for edit and NewAspectoDoRecemNascidoFormGroupInput for create.
 */
type AspectoDoRecemNascidoFormGroupInput = IAspectoDoRecemNascido | PartialWithRequiredKeyOf<NewAspectoDoRecemNascido>;

type AspectoDoRecemNascidoFormDefaults = Pick<NewAspectoDoRecemNascido, 'id' | 'bebes'>;

type AspectoDoRecemNascidoFormGroupContent = {
  id: FormControl<IAspectoDoRecemNascido['id'] | NewAspectoDoRecemNascido['id']>;
  nome: FormControl<IAspectoDoRecemNascido['nome']>;
  descricao: FormControl<IAspectoDoRecemNascido['descricao']>;
  bebes: FormControl<IAspectoDoRecemNascido['bebes']>;
};

export type AspectoDoRecemNascidoFormGroup = FormGroup<AspectoDoRecemNascidoFormGroupContent>;

@Service()
export class AspectoDoRecemNascidoFormService {
  createAspectoDoRecemNascidoFormGroup(aspectoDoRecemNascido?: AspectoDoRecemNascidoFormGroupInput): AspectoDoRecemNascidoFormGroup {
    const aspectoDoRecemNascidoRawValue = {
      ...this.getFormDefaults(),
      ...(aspectoDoRecemNascido ?? { id: null }),
    };

    return new FormGroup<AspectoDoRecemNascidoFormGroupContent>({
      id: new FormControl(
        { value: aspectoDoRecemNascidoRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      nome: new FormControl(aspectoDoRecemNascidoRawValue.nome),
      descricao: new FormControl(aspectoDoRecemNascidoRawValue.descricao),
      bebes: new FormControl(aspectoDoRecemNascidoRawValue.bebes ?? []),
    });
  }

  getAspectoDoRecemNascido(form: AspectoDoRecemNascidoFormGroup): IAspectoDoRecemNascido | NewAspectoDoRecemNascido {
    return form.getRawValue();
  }

  resetForm(form: AspectoDoRecemNascidoFormGroup, aspectoDoRecemNascido: AspectoDoRecemNascidoFormGroupInput): void {
    const aspectoDoRecemNascidoRawValue = { ...this.getFormDefaults(), ...aspectoDoRecemNascido };
    form.reset({
      ...aspectoDoRecemNascidoRawValue,
      id: { value: aspectoDoRecemNascidoRawValue.id, disabled: true },
    });
  }

  private getFormDefaults(): AspectoDoRecemNascidoFormDefaults {
    return {
      id: null,
      bebes: [],
    };
  }
}
