import { Service } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import { IPosicaoDeParto, NewPosicaoDeParto } from '../posicao-de-parto.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IPosicaoDeParto for edit and NewPosicaoDePartoFormGroupInput for create.
 */
type PosicaoDePartoFormGroupInput = IPosicaoDeParto | PartialWithRequiredKeyOf<NewPosicaoDeParto>;

type PosicaoDePartoFormDefaults = Pick<NewPosicaoDeParto, 'id'>;

type PosicaoDePartoFormGroupContent = {
  id: FormControl<IPosicaoDeParto['id'] | NewPosicaoDeParto['id']>;
  nome: FormControl<IPosicaoDeParto['nome']>;
  descricao: FormControl<IPosicaoDeParto['descricao']>;
};

export type PosicaoDePartoFormGroup = FormGroup<PosicaoDePartoFormGroupContent>;

@Service()
export class PosicaoDePartoFormService {
  createPosicaoDePartoFormGroup(posicaoDeParto?: PosicaoDePartoFormGroupInput): PosicaoDePartoFormGroup {
    const posicaoDePartoRawValue = {
      ...this.getFormDefaults(),
      ...(posicaoDeParto ?? { id: null }),
    };

    return new FormGroup<PosicaoDePartoFormGroupContent>({
      id: new FormControl(
        { value: posicaoDePartoRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      nome: new FormControl(posicaoDePartoRawValue.nome),
      descricao: new FormControl(posicaoDePartoRawValue.descricao),
    });
  }

  getPosicaoDeParto(form: PosicaoDePartoFormGroup): IPosicaoDeParto | NewPosicaoDeParto {
    return form.getRawValue();
  }

  resetForm(form: PosicaoDePartoFormGroup, posicaoDeParto: PosicaoDePartoFormGroupInput): void {
    const posicaoDePartoRawValue = { ...this.getFormDefaults(), ...posicaoDeParto };
    form.reset({
      ...posicaoDePartoRawValue,
      id: { value: posicaoDePartoRawValue.id, disabled: true },
    });
  }

  private getFormDefaults(): PosicaoDePartoFormDefaults {
    return {
      id: null,
    };
  }
}
