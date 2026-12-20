import { Service } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import { IIndicacaoDeCesarea, NewIndicacaoDeCesarea } from '../indicacao-de-cesarea.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IIndicacaoDeCesarea for edit and NewIndicacaoDeCesareaFormGroupInput for create.
 */
type IndicacaoDeCesareaFormGroupInput = IIndicacaoDeCesarea | PartialWithRequiredKeyOf<NewIndicacaoDeCesarea>;

type IndicacaoDeCesareaFormDefaults = Pick<NewIndicacaoDeCesarea, 'id' | 'registroDePartos'>;

type IndicacaoDeCesareaFormGroupContent = {
  id: FormControl<IIndicacaoDeCesarea['id'] | NewIndicacaoDeCesarea['id']>;
  nome: FormControl<IIndicacaoDeCesarea['nome']>;
  descricao: FormControl<IIndicacaoDeCesarea['descricao']>;
  registroDePartos: FormControl<IIndicacaoDeCesarea['registroDePartos']>;
};

export type IndicacaoDeCesareaFormGroup = FormGroup<IndicacaoDeCesareaFormGroupContent>;

@Service()
export class IndicacaoDeCesareaFormService {
  createIndicacaoDeCesareaFormGroup(indicacaoDeCesarea?: IndicacaoDeCesareaFormGroupInput): IndicacaoDeCesareaFormGroup {
    const indicacaoDeCesareaRawValue = {
      ...this.getFormDefaults(),
      ...(indicacaoDeCesarea ?? { id: null }),
    };

    return new FormGroup<IndicacaoDeCesareaFormGroupContent>({
      id: new FormControl(
        { value: indicacaoDeCesareaRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      nome: new FormControl(indicacaoDeCesareaRawValue.nome),
      descricao: new FormControl(indicacaoDeCesareaRawValue.descricao),
      registroDePartos: new FormControl(indicacaoDeCesareaRawValue.registroDePartos ?? []),
    });
  }

  getIndicacaoDeCesarea(form: IndicacaoDeCesareaFormGroup): IIndicacaoDeCesarea | NewIndicacaoDeCesarea {
    return form.getRawValue();
  }

  resetForm(form: IndicacaoDeCesareaFormGroup, indicacaoDeCesarea: IndicacaoDeCesareaFormGroupInput): void {
    const indicacaoDeCesareaRawValue = { ...this.getFormDefaults(), ...indicacaoDeCesarea };
    form.reset({
      ...indicacaoDeCesareaRawValue,
      id: { value: indicacaoDeCesareaRawValue.id, disabled: true },
    });
  }

  private getFormDefaults(): IndicacaoDeCesareaFormDefaults {
    return {
      id: null,
      registroDePartos: [],
    };
  }
}
