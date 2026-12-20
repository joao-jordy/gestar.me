import { Service } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import { IOcupacao, NewOcupacao } from '../ocupacao.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IOcupacao for edit and NewOcupacaoFormGroupInput for create.
 */
type OcupacaoFormGroupInput = IOcupacao | PartialWithRequiredKeyOf<NewOcupacao>;

type OcupacaoFormDefaults = Pick<NewOcupacao, 'id'>;

type OcupacaoFormGroupContent = {
  id: FormControl<IOcupacao['id'] | NewOcupacao['id']>;
  nome: FormControl<IOcupacao['nome']>;
  descricao: FormControl<IOcupacao['descricao']>;
};

export type OcupacaoFormGroup = FormGroup<OcupacaoFormGroupContent>;

@Service()
export class OcupacaoFormService {
  createOcupacaoFormGroup(ocupacao?: OcupacaoFormGroupInput): OcupacaoFormGroup {
    const ocupacaoRawValue = {
      ...this.getFormDefaults(),
      ...(ocupacao ?? { id: null }),
    };

    return new FormGroup<OcupacaoFormGroupContent>({
      id: new FormControl(
        { value: ocupacaoRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      nome: new FormControl(ocupacaoRawValue.nome),
      descricao: new FormControl(ocupacaoRawValue.descricao),
    });
  }

  getOcupacao(form: OcupacaoFormGroup): IOcupacao | NewOcupacao {
    return form.getRawValue();
  }

  resetForm(form: OcupacaoFormGroup, ocupacao: OcupacaoFormGroupInput): void {
    const ocupacaoRawValue = { ...this.getFormDefaults(), ...ocupacao };
    form.reset({
      ...ocupacaoRawValue,
      id: { value: ocupacaoRawValue.id, disabled: true },
    });
  }

  private getFormDefaults(): OcupacaoFormDefaults {
    return {
      id: null,
    };
  }
}
