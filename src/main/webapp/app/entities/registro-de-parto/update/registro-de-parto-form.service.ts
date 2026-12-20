import { Service } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import dayjs from 'dayjs/esm';

import { DATE_TIME_FORMAT } from 'app/config';
import { IRegistroDeParto, NewRegistroDeParto } from '../registro-de-parto.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IRegistroDeParto for edit and NewRegistroDePartoFormGroupInput for create.
 */
type RegistroDePartoFormGroupInput = IRegistroDeParto | PartialWithRequiredKeyOf<NewRegistroDeParto>;

/**
 * Type that converts some properties for forms.
 */
type FormValueOf<T extends IRegistroDeParto | NewRegistroDeParto> = Omit<T, 'dataDoParto'> & {
  dataDoParto?: string | null;
};

type RegistroDePartoFormRawValue = FormValueOf<IRegistroDeParto>;

type NewRegistroDePartoFormRawValue = FormValueOf<NewRegistroDeParto>;

type RegistroDePartoFormDefaults = Pick<NewRegistroDeParto, 'id' | 'dataDoParto' | 'intercorrenciaDoPartos' | 'indicacaoDeCesareas'>;

type RegistroDePartoFormGroupContent = {
  id: FormControl<RegistroDePartoFormRawValue['id'] | NewRegistroDeParto['id']>;
  dataDoParto: FormControl<RegistroDePartoFormRawValue['dataDoParto']>;
  duracaoEmHoras: FormControl<RegistroDePartoFormRawValue['duracaoEmHoras']>;
  observacao: FormControl<RegistroDePartoFormRawValue['observacao']>;
  viaDePartoDesejada: FormControl<RegistroDePartoFormRawValue['viaDePartoDesejada']>;
  viaDePartoRealizada: FormControl<RegistroDePartoFormRawValue['viaDePartoRealizada']>;
  bebe: FormControl<RegistroDePartoFormRawValue['bebe']>;
  doula: FormControl<RegistroDePartoFormRawValue['doula']>;
  obstetra: FormControl<RegistroDePartoFormRawValue['obstetra']>;
  pediatra: FormControl<RegistroDePartoFormRawValue['pediatra']>;
  hospital: FormControl<RegistroDePartoFormRawValue['hospital']>;
  posicaoDeParto: FormControl<RegistroDePartoFormRawValue['posicaoDeParto']>;
  localDeNascimento: FormControl<RegistroDePartoFormRawValue['localDeNascimento']>;
  intercorrenciaDoPartos: FormControl<RegistroDePartoFormRawValue['intercorrenciaDoPartos']>;
  indicacaoDeCesareas: FormControl<RegistroDePartoFormRawValue['indicacaoDeCesareas']>;
};

export type RegistroDePartoFormGroup = FormGroup<RegistroDePartoFormGroupContent>;

@Service()
export class RegistroDePartoFormService {
  createRegistroDePartoFormGroup(registroDeParto?: RegistroDePartoFormGroupInput): RegistroDePartoFormGroup {
    const registroDePartoRawValue = this.convertRegistroDePartoToRegistroDePartoRawValue({
      ...this.getFormDefaults(),
      ...(registroDeParto ?? { id: null }),
    });

    return new FormGroup<RegistroDePartoFormGroupContent>({
      id: new FormControl(
        { value: registroDePartoRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      dataDoParto: new FormControl(registroDePartoRawValue.dataDoParto),
      duracaoEmHoras: new FormControl(registroDePartoRawValue.duracaoEmHoras),
      observacao: new FormControl(registroDePartoRawValue.observacao),
      viaDePartoDesejada: new FormControl(registroDePartoRawValue.viaDePartoDesejada),
      viaDePartoRealizada: new FormControl(registroDePartoRawValue.viaDePartoRealizada),
      bebe: new FormControl(registroDePartoRawValue.bebe, {
        validators: [Validators.required],
      }),
      doula: new FormControl(registroDePartoRawValue.doula),
      obstetra: new FormControl(registroDePartoRawValue.obstetra),
      pediatra: new FormControl(registroDePartoRawValue.pediatra),
      hospital: new FormControl(registroDePartoRawValue.hospital),
      posicaoDeParto: new FormControl(registroDePartoRawValue.posicaoDeParto),
      localDeNascimento: new FormControl(registroDePartoRawValue.localDeNascimento),
      intercorrenciaDoPartos: new FormControl(registroDePartoRawValue.intercorrenciaDoPartos ?? []),
      indicacaoDeCesareas: new FormControl(registroDePartoRawValue.indicacaoDeCesareas ?? []),
    });
  }

  getRegistroDeParto(form: RegistroDePartoFormGroup): IRegistroDeParto | NewRegistroDeParto {
    return this.convertRegistroDePartoRawValueToRegistroDeParto(form.getRawValue());
  }

  resetForm(form: RegistroDePartoFormGroup, registroDeParto: RegistroDePartoFormGroupInput): void {
    const registroDePartoRawValue = this.convertRegistroDePartoToRegistroDePartoRawValue({ ...this.getFormDefaults(), ...registroDeParto });
    form.reset({
      ...registroDePartoRawValue,
      id: { value: registroDePartoRawValue.id, disabled: true },
    });
  }

  private getFormDefaults(): RegistroDePartoFormDefaults {
    const currentTime = dayjs();

    return {
      id: null,
      dataDoParto: currentTime,
      intercorrenciaDoPartos: [],
      indicacaoDeCesareas: [],
    };
  }

  private convertRegistroDePartoRawValueToRegistroDeParto(
    rawRegistroDeParto: RegistroDePartoFormRawValue | NewRegistroDePartoFormRawValue,
  ): IRegistroDeParto | NewRegistroDeParto {
    return {
      ...rawRegistroDeParto,
      dataDoParto: dayjs(rawRegistroDeParto.dataDoParto, DATE_TIME_FORMAT),
    };
  }

  private convertRegistroDePartoToRegistroDePartoRawValue(
    registroDeParto: IRegistroDeParto | (Partial<NewRegistroDeParto> & RegistroDePartoFormDefaults),
  ): RegistroDePartoFormRawValue | PartialWithRequiredKeyOf<NewRegistroDePartoFormRawValue> {
    return {
      ...registroDeParto,
      dataDoParto: registroDeParto.dataDoParto ? registroDeParto.dataDoParto.format(DATE_TIME_FORMAT) : undefined,
      intercorrenciaDoPartos: registroDeParto.intercorrenciaDoPartos ?? [],
      indicacaoDeCesareas: registroDeParto.indicacaoDeCesareas ?? [],
    };
  }
}
