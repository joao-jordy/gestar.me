import { Service } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import dayjs from 'dayjs/esm';

import { DATE_TIME_FORMAT } from 'app/config';
import { IGestacao, NewGestacao } from '../gestacao.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IGestacao for edit and NewGestacaoFormGroupInput for create.
 */
type GestacaoFormGroupInput = IGestacao | PartialWithRequiredKeyOf<NewGestacao>;

/**
 * Type that converts some properties for forms.
 */
type FormValueOf<T extends IGestacao | NewGestacao> = Omit<T, 'dataUltimaMenstruacao' | 'dataDePartoProvavel' | 'dataDePartoUltrassom'> & {
  dataUltimaMenstruacao?: string | null;
  dataDePartoProvavel?: string | null;
  dataDePartoUltrassom?: string | null;
};

type GestacaoFormRawValue = FormValueOf<IGestacao>;

type NewGestacaoFormRawValue = FormValueOf<NewGestacao>;

type GestacaoFormDefaults = Pick<NewGestacao, 'id' | 'dataUltimaMenstruacao' | 'dataDePartoProvavel' | 'dataDePartoUltrassom'>;

type GestacaoFormGroupContent = {
  id: FormControl<GestacaoFormRawValue['id'] | NewGestacao['id']>;
  dataUltimaMenstruacao: FormControl<GestacaoFormRawValue['dataUltimaMenstruacao']>;
  dataDePartoProvavel: FormControl<GestacaoFormRawValue['dataDePartoProvavel']>;
  dataDePartoUltrassom: FormControl<GestacaoFormRawValue['dataDePartoUltrassom']>;
  observacao: FormControl<GestacaoFormRawValue['observacao']>;
  gestante: FormControl<GestacaoFormRawValue['gestante']>;
};

export type GestacaoFormGroup = FormGroup<GestacaoFormGroupContent>;

@Service()
export class GestacaoFormService {
  createGestacaoFormGroup(gestacao?: GestacaoFormGroupInput): GestacaoFormGroup {
    const gestacaoRawValue = this.convertGestacaoToGestacaoRawValue({
      ...this.getFormDefaults(),
      ...(gestacao ?? { id: null }),
    });

    return new FormGroup<GestacaoFormGroupContent>({
      id: new FormControl(
        { value: gestacaoRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      dataUltimaMenstruacao: new FormControl(gestacaoRawValue.dataUltimaMenstruacao),
      dataDePartoProvavel: new FormControl(gestacaoRawValue.dataDePartoProvavel),
      dataDePartoUltrassom: new FormControl(gestacaoRawValue.dataDePartoUltrassom),
      observacao: new FormControl(gestacaoRawValue.observacao),
      gestante: new FormControl(gestacaoRawValue.gestante, {
        validators: [Validators.required],
      }),
    });
  }

  getGestacao(form: GestacaoFormGroup): IGestacao | NewGestacao {
    return this.convertGestacaoRawValueToGestacao(form.getRawValue());
  }

  resetForm(form: GestacaoFormGroup, gestacao: GestacaoFormGroupInput): void {
    const gestacaoRawValue = this.convertGestacaoToGestacaoRawValue({ ...this.getFormDefaults(), ...gestacao });
    form.reset({
      ...gestacaoRawValue,
      id: { value: gestacaoRawValue.id, disabled: true },
    });
  }

  private getFormDefaults(): GestacaoFormDefaults {
    const currentTime = dayjs();

    return {
      id: null,
      dataUltimaMenstruacao: currentTime,
      dataDePartoProvavel: currentTime,
      dataDePartoUltrassom: currentTime,
    };
  }

  private convertGestacaoRawValueToGestacao(rawGestacao: GestacaoFormRawValue | NewGestacaoFormRawValue): IGestacao | NewGestacao {
    return {
      ...rawGestacao,
      dataUltimaMenstruacao: dayjs(rawGestacao.dataUltimaMenstruacao, DATE_TIME_FORMAT),
      dataDePartoProvavel: dayjs(rawGestacao.dataDePartoProvavel, DATE_TIME_FORMAT),
      dataDePartoUltrassom: dayjs(rawGestacao.dataDePartoUltrassom, DATE_TIME_FORMAT),
    };
  }

  private convertGestacaoToGestacaoRawValue(
    gestacao: IGestacao | (Partial<NewGestacao> & GestacaoFormDefaults),
  ): GestacaoFormRawValue | PartialWithRequiredKeyOf<NewGestacaoFormRawValue> {
    return {
      ...gestacao,
      dataUltimaMenstruacao: gestacao.dataUltimaMenstruacao ? gestacao.dataUltimaMenstruacao.format(DATE_TIME_FORMAT) : undefined,
      dataDePartoProvavel: gestacao.dataDePartoProvavel ? gestacao.dataDePartoProvavel.format(DATE_TIME_FORMAT) : undefined,
      dataDePartoUltrassom: gestacao.dataDePartoUltrassom ? gestacao.dataDePartoUltrassom.format(DATE_TIME_FORMAT) : undefined,
    };
  }
}
