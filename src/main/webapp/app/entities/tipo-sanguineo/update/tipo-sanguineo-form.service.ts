import { Service } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import { ITipoSanguineo, NewTipoSanguineo } from '../tipo-sanguineo.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts ITipoSanguineo for edit and NewTipoSanguineoFormGroupInput for create.
 */
type TipoSanguineoFormGroupInput = ITipoSanguineo | PartialWithRequiredKeyOf<NewTipoSanguineo>;

type TipoSanguineoFormDefaults = Pick<NewTipoSanguineo, 'id'>;

type TipoSanguineoFormGroupContent = {
  id: FormControl<ITipoSanguineo['id'] | NewTipoSanguineo['id']>;
  nome: FormControl<ITipoSanguineo['nome']>;
  descricao: FormControl<ITipoSanguineo['descricao']>;
};

export type TipoSanguineoFormGroup = FormGroup<TipoSanguineoFormGroupContent>;

@Service()
export class TipoSanguineoFormService {
  createTipoSanguineoFormGroup(tipoSanguineo?: TipoSanguineoFormGroupInput): TipoSanguineoFormGroup {
    const tipoSanguineoRawValue = {
      ...this.getFormDefaults(),
      ...(tipoSanguineo ?? { id: null }),
    };

    return new FormGroup<TipoSanguineoFormGroupContent>({
      id: new FormControl(
        { value: tipoSanguineoRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      nome: new FormControl(tipoSanguineoRawValue.nome),
      descricao: new FormControl(tipoSanguineoRawValue.descricao),
    });
  }

  getTipoSanguineo(form: TipoSanguineoFormGroup): ITipoSanguineo | NewTipoSanguineo {
    return form.getRawValue();
  }

  resetForm(form: TipoSanguineoFormGroup, tipoSanguineo: TipoSanguineoFormGroupInput): void {
    const tipoSanguineoRawValue = { ...this.getFormDefaults(), ...tipoSanguineo };
    form.reset({
      ...tipoSanguineoRawValue,
      id: { value: tipoSanguineoRawValue.id, disabled: true },
    });
  }

  private getFormDefaults(): TipoSanguineoFormDefaults {
    return {
      id: null,
    };
  }
}
