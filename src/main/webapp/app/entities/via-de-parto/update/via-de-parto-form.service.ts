import { Service } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import { IViaDeParto, NewViaDeParto } from '../via-de-parto.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IViaDeParto for edit and NewViaDePartoFormGroupInput for create.
 */
type ViaDePartoFormGroupInput = IViaDeParto | PartialWithRequiredKeyOf<NewViaDeParto>;

type ViaDePartoFormDefaults = Pick<NewViaDeParto, 'id'>;

type ViaDePartoFormGroupContent = {
  id: FormControl<IViaDeParto['id'] | NewViaDeParto['id']>;
  nome: FormControl<IViaDeParto['nome']>;
  descricao: FormControl<IViaDeParto['descricao']>;
};

export type ViaDePartoFormGroup = FormGroup<ViaDePartoFormGroupContent>;

@Service()
export class ViaDePartoFormService {
  createViaDePartoFormGroup(viaDeParto?: ViaDePartoFormGroupInput): ViaDePartoFormGroup {
    const viaDePartoRawValue = {
      ...this.getFormDefaults(),
      ...(viaDeParto ?? { id: null }),
    };

    return new FormGroup<ViaDePartoFormGroupContent>({
      id: new FormControl(
        { value: viaDePartoRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      nome: new FormControl(viaDePartoRawValue.nome),
      descricao: new FormControl(viaDePartoRawValue.descricao),
    });
  }

  getViaDeParto(form: ViaDePartoFormGroup): IViaDeParto | NewViaDeParto {
    return form.getRawValue();
  }

  resetForm(form: ViaDePartoFormGroup, viaDeParto: ViaDePartoFormGroupInput): void {
    const viaDePartoRawValue = { ...this.getFormDefaults(), ...viaDeParto };
    form.reset({
      ...viaDePartoRawValue,
      id: { value: viaDePartoRawValue.id, disabled: true },
    });
  }

  private getFormDefaults(): ViaDePartoFormDefaults {
    return {
      id: null,
    };
  }
}
