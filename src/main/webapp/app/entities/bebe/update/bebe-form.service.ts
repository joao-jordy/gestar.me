import { Service } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import { IBebe, NewBebe } from '../bebe.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IBebe for edit and NewBebeFormGroupInput for create.
 */
type BebeFormGroupInput = IBebe | PartialWithRequiredKeyOf<NewBebe>;

type BebeFormDefaults = Pick<NewBebe, 'id' | 'aspectoDoRecemNascidos'>;

type BebeFormGroupContent = {
  id: FormControl<IBebe['id'] | NewBebe['id']>;
  nome: FormControl<IBebe['nome']>;
  idadeGestacionalEmSemanas: FormControl<IBebe['idadeGestacionalEmSemanas']>;
  pesoEmGramas: FormControl<IBebe['pesoEmGramas']>;
  alturaEmCentimetros: FormControl<IBebe['alturaEmCentimetros']>;
  intervaloClampeamentoEmMinutos: FormControl<IBebe['intervaloClampeamentoEmMinutos']>;
  apgar: FormControl<IBebe['apgar']>;
  capurroEmSemanas: FormControl<IBebe['capurroEmSemanas']>;
  observacao: FormControl<IBebe['observacao']>;
  gestante: FormControl<IBebe['gestante']>;
  gestacao: FormControl<IBebe['gestacao']>;
  tipoSanguineo: FormControl<IBebe['tipoSanguineo']>;
  sexo: FormControl<IBebe['sexo']>;
  aspectoDoRecemNascidos: FormControl<IBebe['aspectoDoRecemNascidos']>;
};

export type BebeFormGroup = FormGroup<BebeFormGroupContent>;

@Service()
export class BebeFormService {
  createBebeFormGroup(bebe?: BebeFormGroupInput): BebeFormGroup {
    const bebeRawValue = {
      ...this.getFormDefaults(),
      ...(bebe ?? { id: null }),
    };

    return new FormGroup<BebeFormGroupContent>({
      id: new FormControl(
        { value: bebeRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      nome: new FormControl(bebeRawValue.nome),
      idadeGestacionalEmSemanas: new FormControl(bebeRawValue.idadeGestacionalEmSemanas),
      pesoEmGramas: new FormControl(bebeRawValue.pesoEmGramas),
      alturaEmCentimetros: new FormControl(bebeRawValue.alturaEmCentimetros),
      intervaloClampeamentoEmMinutos: new FormControl(bebeRawValue.intervaloClampeamentoEmMinutos),
      apgar: new FormControl(bebeRawValue.apgar),
      capurroEmSemanas: new FormControl(bebeRawValue.capurroEmSemanas),
      observacao: new FormControl(bebeRawValue.observacao),
      gestante: new FormControl(bebeRawValue.gestante, {
        validators: [Validators.required],
      }),
      gestacao: new FormControl(bebeRawValue.gestacao, {
        validators: [Validators.required],
      }),
      tipoSanguineo: new FormControl(bebeRawValue.tipoSanguineo),
      sexo: new FormControl(bebeRawValue.sexo),
      aspectoDoRecemNascidos: new FormControl(bebeRawValue.aspectoDoRecemNascidos ?? []),
    });
  }

  getBebe(form: BebeFormGroup): IBebe | NewBebe {
    return form.getRawValue();
  }

  resetForm(form: BebeFormGroup, bebe: BebeFormGroupInput): void {
    const bebeRawValue = { ...this.getFormDefaults(), ...bebe };
    form.reset({
      ...bebeRawValue,
      id: { value: bebeRawValue.id, disabled: true },
    });
  }

  private getFormDefaults(): BebeFormDefaults {
    return {
      id: null,
      aspectoDoRecemNascidos: [],
    };
  }
}
