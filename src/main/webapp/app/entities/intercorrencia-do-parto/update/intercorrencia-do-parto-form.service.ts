import { Service } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import { IIntercorrenciaDoParto, NewIntercorrenciaDoParto } from '../intercorrencia-do-parto.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IIntercorrenciaDoParto for edit and NewIntercorrenciaDoPartoFormGroupInput for create.
 */
type IntercorrenciaDoPartoFormGroupInput = IIntercorrenciaDoParto | PartialWithRequiredKeyOf<NewIntercorrenciaDoParto>;

type IntercorrenciaDoPartoFormDefaults = Pick<NewIntercorrenciaDoParto, 'id' | 'registroDePartos'>;

type IntercorrenciaDoPartoFormGroupContent = {
  id: FormControl<IIntercorrenciaDoParto['id'] | NewIntercorrenciaDoParto['id']>;
  nome: FormControl<IIntercorrenciaDoParto['nome']>;
  descricao: FormControl<IIntercorrenciaDoParto['descricao']>;
  registroDePartos: FormControl<IIntercorrenciaDoParto['registroDePartos']>;
};

export type IntercorrenciaDoPartoFormGroup = FormGroup<IntercorrenciaDoPartoFormGroupContent>;

@Service()
export class IntercorrenciaDoPartoFormService {
  createIntercorrenciaDoPartoFormGroup(intercorrenciaDoParto?: IntercorrenciaDoPartoFormGroupInput): IntercorrenciaDoPartoFormGroup {
    const intercorrenciaDoPartoRawValue = {
      ...this.getFormDefaults(),
      ...(intercorrenciaDoParto ?? { id: null }),
    };

    return new FormGroup<IntercorrenciaDoPartoFormGroupContent>({
      id: new FormControl(
        { value: intercorrenciaDoPartoRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      nome: new FormControl(intercorrenciaDoPartoRawValue.nome),
      descricao: new FormControl(intercorrenciaDoPartoRawValue.descricao),
      registroDePartos: new FormControl(intercorrenciaDoPartoRawValue.registroDePartos ?? []),
    });
  }

  getIntercorrenciaDoParto(form: IntercorrenciaDoPartoFormGroup): IIntercorrenciaDoParto | NewIntercorrenciaDoParto {
    return form.getRawValue();
  }

  resetForm(form: IntercorrenciaDoPartoFormGroup, intercorrenciaDoParto: IntercorrenciaDoPartoFormGroupInput): void {
    const intercorrenciaDoPartoRawValue = { ...this.getFormDefaults(), ...intercorrenciaDoParto };
    form.reset({
      ...intercorrenciaDoPartoRawValue,
      id: { value: intercorrenciaDoPartoRawValue.id, disabled: true },
    });
  }

  private getFormDefaults(): IntercorrenciaDoPartoFormDefaults {
    return {
      id: null,
      registroDePartos: [],
    };
  }
}
