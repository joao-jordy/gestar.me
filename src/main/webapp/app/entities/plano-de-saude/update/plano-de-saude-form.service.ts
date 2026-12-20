import { Service } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import { IPlanoDeSaude, NewPlanoDeSaude } from '../plano-de-saude.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IPlanoDeSaude for edit and NewPlanoDeSaudeFormGroupInput for create.
 */
type PlanoDeSaudeFormGroupInput = IPlanoDeSaude | PartialWithRequiredKeyOf<NewPlanoDeSaude>;

type PlanoDeSaudeFormDefaults = Pick<NewPlanoDeSaude, 'id'>;

type PlanoDeSaudeFormGroupContent = {
  id: FormControl<IPlanoDeSaude['id'] | NewPlanoDeSaude['id']>;
  nome: FormControl<IPlanoDeSaude['nome']>;
  codigo: FormControl<IPlanoDeSaude['codigo']>;
  descricao: FormControl<IPlanoDeSaude['descricao']>;
};

export type PlanoDeSaudeFormGroup = FormGroup<PlanoDeSaudeFormGroupContent>;

@Service()
export class PlanoDeSaudeFormService {
  createPlanoDeSaudeFormGroup(planoDeSaude?: PlanoDeSaudeFormGroupInput): PlanoDeSaudeFormGroup {
    const planoDeSaudeRawValue = {
      ...this.getFormDefaults(),
      ...(planoDeSaude ?? { id: null }),
    };

    return new FormGroup<PlanoDeSaudeFormGroupContent>({
      id: new FormControl(
        { value: planoDeSaudeRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      nome: new FormControl(planoDeSaudeRawValue.nome),
      codigo: new FormControl(planoDeSaudeRawValue.codigo),
      descricao: new FormControl(planoDeSaudeRawValue.descricao),
    });
  }

  getPlanoDeSaude(form: PlanoDeSaudeFormGroup): IPlanoDeSaude | NewPlanoDeSaude {
    return form.getRawValue();
  }

  resetForm(form: PlanoDeSaudeFormGroup, planoDeSaude: PlanoDeSaudeFormGroupInput): void {
    const planoDeSaudeRawValue = { ...this.getFormDefaults(), ...planoDeSaude };
    form.reset({
      ...planoDeSaudeRawValue,
      id: { value: planoDeSaudeRawValue.id, disabled: true },
    });
  }

  private getFormDefaults(): PlanoDeSaudeFormDefaults {
    return {
      id: null,
    };
  }
}
