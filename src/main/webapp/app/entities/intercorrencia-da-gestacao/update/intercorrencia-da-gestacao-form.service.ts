import { Service } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import { IIntercorrenciaDaGestacao, NewIntercorrenciaDaGestacao } from '../intercorrencia-da-gestacao.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IIntercorrenciaDaGestacao for edit and NewIntercorrenciaDaGestacaoFormGroupInput for create.
 */
type IntercorrenciaDaGestacaoFormGroupInput = IIntercorrenciaDaGestacao | PartialWithRequiredKeyOf<NewIntercorrenciaDaGestacao>;

type IntercorrenciaDaGestacaoFormDefaults = Pick<NewIntercorrenciaDaGestacao, 'id'>;

type IntercorrenciaDaGestacaoFormGroupContent = {
  id: FormControl<IIntercorrenciaDaGestacao['id'] | NewIntercorrenciaDaGestacao['id']>;
  nome: FormControl<IIntercorrenciaDaGestacao['nome']>;
  descricao: FormControl<IIntercorrenciaDaGestacao['descricao']>;
};

export type IntercorrenciaDaGestacaoFormGroup = FormGroup<IntercorrenciaDaGestacaoFormGroupContent>;

@Service()
export class IntercorrenciaDaGestacaoFormService {
  createIntercorrenciaDaGestacaoFormGroup(
    intercorrenciaDaGestacao?: IntercorrenciaDaGestacaoFormGroupInput,
  ): IntercorrenciaDaGestacaoFormGroup {
    const intercorrenciaDaGestacaoRawValue = {
      ...this.getFormDefaults(),
      ...(intercorrenciaDaGestacao ?? { id: null }),
    };

    return new FormGroup<IntercorrenciaDaGestacaoFormGroupContent>({
      id: new FormControl(
        { value: intercorrenciaDaGestacaoRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      nome: new FormControl(intercorrenciaDaGestacaoRawValue.nome),
      descricao: new FormControl(intercorrenciaDaGestacaoRawValue.descricao),
    });
  }

  getIntercorrenciaDaGestacao(form: IntercorrenciaDaGestacaoFormGroup): IIntercorrenciaDaGestacao | NewIntercorrenciaDaGestacao {
    return form.getRawValue();
  }

  resetForm(form: IntercorrenciaDaGestacaoFormGroup, intercorrenciaDaGestacao: IntercorrenciaDaGestacaoFormGroupInput): void {
    const intercorrenciaDaGestacaoRawValue = { ...this.getFormDefaults(), ...intercorrenciaDaGestacao };
    form.reset({
      ...intercorrenciaDaGestacaoRawValue,
      id: { value: intercorrenciaDaGestacaoRawValue.id, disabled: true },
    });
  }

  private getFormDefaults(): IntercorrenciaDaGestacaoFormDefaults {
    return {
      id: null,
    };
  }
}
