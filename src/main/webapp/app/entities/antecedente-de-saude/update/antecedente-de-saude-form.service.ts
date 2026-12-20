import { Service } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import { IAntecedenteDeSaude, NewAntecedenteDeSaude } from '../antecedente-de-saude.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IAntecedenteDeSaude for edit and NewAntecedenteDeSaudeFormGroupInput for create.
 */
type AntecedenteDeSaudeFormGroupInput = IAntecedenteDeSaude | PartialWithRequiredKeyOf<NewAntecedenteDeSaude>;

type AntecedenteDeSaudeFormDefaults = Pick<NewAntecedenteDeSaude, 'id' | 'avaliacaoDaGestacaos'>;

type AntecedenteDeSaudeFormGroupContent = {
  id: FormControl<IAntecedenteDeSaude['id'] | NewAntecedenteDeSaude['id']>;
  nome: FormControl<IAntecedenteDeSaude['nome']>;
  descricao: FormControl<IAntecedenteDeSaude['descricao']>;
  grauDeParentesco: FormControl<IAntecedenteDeSaude['grauDeParentesco']>;
  avaliacaoDaGestacaos: FormControl<IAntecedenteDeSaude['avaliacaoDaGestacaos']>;
};

export type AntecedenteDeSaudeFormGroup = FormGroup<AntecedenteDeSaudeFormGroupContent>;

@Service()
export class AntecedenteDeSaudeFormService {
  createAntecedenteDeSaudeFormGroup(antecedenteDeSaude?: AntecedenteDeSaudeFormGroupInput): AntecedenteDeSaudeFormGroup {
    const antecedenteDeSaudeRawValue = {
      ...this.getFormDefaults(),
      ...(antecedenteDeSaude ?? { id: null }),
    };

    return new FormGroup<AntecedenteDeSaudeFormGroupContent>({
      id: new FormControl(
        { value: antecedenteDeSaudeRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      nome: new FormControl(antecedenteDeSaudeRawValue.nome),
      descricao: new FormControl(antecedenteDeSaudeRawValue.descricao),
      grauDeParentesco: new FormControl(antecedenteDeSaudeRawValue.grauDeParentesco, {
        validators: [Validators.required],
      }),
      avaliacaoDaGestacaos: new FormControl(antecedenteDeSaudeRawValue.avaliacaoDaGestacaos ?? []),
    });
  }

  getAntecedenteDeSaude(form: AntecedenteDeSaudeFormGroup): IAntecedenteDeSaude | NewAntecedenteDeSaude {
    return form.getRawValue();
  }

  resetForm(form: AntecedenteDeSaudeFormGroup, antecedenteDeSaude: AntecedenteDeSaudeFormGroupInput): void {
    const antecedenteDeSaudeRawValue = { ...this.getFormDefaults(), ...antecedenteDeSaude };
    form.reset({
      ...antecedenteDeSaudeRawValue,
      id: { value: antecedenteDeSaudeRawValue.id, disabled: true },
    });
  }

  private getFormDefaults(): AntecedenteDeSaudeFormDefaults {
    return {
      id: null,
      avaliacaoDaGestacaos: [],
    };
  }
}
