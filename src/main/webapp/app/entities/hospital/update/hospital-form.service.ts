import { Service } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import { IHospital, NewHospital } from '../hospital.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IHospital for edit and NewHospitalFormGroupInput for create.
 */
type HospitalFormGroupInput = IHospital | PartialWithRequiredKeyOf<NewHospital>;

type HospitalFormDefaults = Pick<NewHospital, 'id'>;

type HospitalFormGroupContent = {
  id: FormControl<IHospital['id'] | NewHospital['id']>;
  nome: FormControl<IHospital['nome']>;
  descricao: FormControl<IHospital['descricao']>;
  logradouro: FormControl<IHospital['logradouro']>;
  numero: FormControl<IHospital['numero']>;
  complemento: FormControl<IHospital['complemento']>;
  bairro: FormControl<IHospital['bairro']>;
  cep: FormControl<IHospital['cep']>;
  cidade: FormControl<IHospital['cidade']>;
  unidadeFederativa: FormControl<IHospital['unidadeFederativa']>;
};

export type HospitalFormGroup = FormGroup<HospitalFormGroupContent>;

@Service()
export class HospitalFormService {
  createHospitalFormGroup(hospital?: HospitalFormGroupInput): HospitalFormGroup {
    const hospitalRawValue = {
      ...this.getFormDefaults(),
      ...(hospital ?? { id: null }),
    };

    return new FormGroup<HospitalFormGroupContent>({
      id: new FormControl(
        { value: hospitalRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      nome: new FormControl(hospitalRawValue.nome),
      descricao: new FormControl(hospitalRawValue.descricao),
      logradouro: new FormControl(hospitalRawValue.logradouro, {
        validators: [Validators.required, Validators.maxLength(25)],
      }),
      numero: new FormControl(hospitalRawValue.numero, {
        validators: [Validators.required, Validators.minLength(1), Validators.maxLength(10)],
      }),
      complemento: new FormControl(hospitalRawValue.complemento, {
        validators: [Validators.required, Validators.minLength(3), Validators.maxLength(25)],
      }),
      bairro: new FormControl(hospitalRawValue.bairro, {
        validators: [Validators.required, Validators.minLength(3), Validators.maxLength(50)],
      }),
      cep: new FormControl(hospitalRawValue.cep, {
        validators: [Validators.required, Validators.minLength(8), Validators.maxLength(8)],
      }),
      cidade: new FormControl(hospitalRawValue.cidade, {
        validators: [Validators.required, Validators.minLength(3), Validators.maxLength(50)],
      }),
      unidadeFederativa: new FormControl(hospitalRawValue.unidadeFederativa),
    });
  }

  getHospital(form: HospitalFormGroup): IHospital | NewHospital {
    return form.getRawValue();
  }

  resetForm(form: HospitalFormGroup, hospital: HospitalFormGroupInput): void {
    const hospitalRawValue = { ...this.getFormDefaults(), ...hospital };
    form.reset({
      ...hospitalRawValue,
      id: { value: hospitalRawValue.id, disabled: true },
    });
  }

  private getFormDefaults(): HospitalFormDefaults {
    return {
      id: null,
    };
  }
}
