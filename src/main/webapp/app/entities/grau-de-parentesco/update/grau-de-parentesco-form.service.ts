import { Service } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import { IGrauDeParentesco, NewGrauDeParentesco } from '../grau-de-parentesco.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IGrauDeParentesco for edit and NewGrauDeParentescoFormGroupInput for create.
 */
type GrauDeParentescoFormGroupInput = IGrauDeParentesco | PartialWithRequiredKeyOf<NewGrauDeParentesco>;

type GrauDeParentescoFormDefaults = Pick<NewGrauDeParentesco, 'id'>;

type GrauDeParentescoFormGroupContent = {
  id: FormControl<IGrauDeParentesco['id'] | NewGrauDeParentesco['id']>;
  nome: FormControl<IGrauDeParentesco['nome']>;
  descricao: FormControl<IGrauDeParentesco['descricao']>;
};

export type GrauDeParentescoFormGroup = FormGroup<GrauDeParentescoFormGroupContent>;

@Service()
export class GrauDeParentescoFormService {
  createGrauDeParentescoFormGroup(grauDeParentesco?: GrauDeParentescoFormGroupInput): GrauDeParentescoFormGroup {
    const grauDeParentescoRawValue = {
      ...this.getFormDefaults(),
      ...(grauDeParentesco ?? { id: null }),
    };

    return new FormGroup<GrauDeParentescoFormGroupContent>({
      id: new FormControl(
        { value: grauDeParentescoRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      nome: new FormControl(grauDeParentescoRawValue.nome),
      descricao: new FormControl(grauDeParentescoRawValue.descricao),
    });
  }

  getGrauDeParentesco(form: GrauDeParentescoFormGroup): IGrauDeParentesco | NewGrauDeParentesco {
    return form.getRawValue();
  }

  resetForm(form: GrauDeParentescoFormGroup, grauDeParentesco: GrauDeParentescoFormGroupInput): void {
    const grauDeParentescoRawValue = { ...this.getFormDefaults(), ...grauDeParentesco };
    form.reset({
      ...grauDeParentescoRawValue,
      id: { value: grauDeParentescoRawValue.id, disabled: true },
    });
  }

  private getFormDefaults(): GrauDeParentescoFormDefaults {
    return {
      id: null,
    };
  }
}
