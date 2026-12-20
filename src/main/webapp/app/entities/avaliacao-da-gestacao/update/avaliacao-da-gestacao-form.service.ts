import { Service } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import dayjs from 'dayjs/esm';

import { DATE_TIME_FORMAT } from 'app/config';
import { IAvaliacaoDaGestacao, NewAvaliacaoDaGestacao } from '../avaliacao-da-gestacao.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IAvaliacaoDaGestacao for edit and NewAvaliacaoDaGestacaoFormGroupInput for create.
 */
type AvaliacaoDaGestacaoFormGroupInput = IAvaliacaoDaGestacao | PartialWithRequiredKeyOf<NewAvaliacaoDaGestacao>;

/**
 * Type that converts some properties for forms.
 */
type FormValueOf<T extends IAvaliacaoDaGestacao | NewAvaliacaoDaGestacao> = Omit<T, 'dataDaAvaliacao'> & {
  dataDaAvaliacao?: string | null;
};

type AvaliacaoDaGestacaoFormRawValue = FormValueOf<IAvaliacaoDaGestacao>;

type NewAvaliacaoDaGestacaoFormRawValue = FormValueOf<NewAvaliacaoDaGestacao>;

type AvaliacaoDaGestacaoFormDefaults = Pick<NewAvaliacaoDaGestacao, 'id' | 'dataDaAvaliacao' | 'antecedenteDeSaudes'>;

type AvaliacaoDaGestacaoFormGroupContent = {
  id: FormControl<AvaliacaoDaGestacaoFormRawValue['id'] | NewAvaliacaoDaGestacao['id']>;
  dataDaAvaliacao: FormControl<AvaliacaoDaGestacaoFormRawValue['dataDaAvaliacao']>;
  gestacao: FormControl<AvaliacaoDaGestacaoFormRawValue['gestacao']>;
  antecedenteDeSaudes: FormControl<AvaliacaoDaGestacaoFormRawValue['antecedenteDeSaudes']>;
};

export type AvaliacaoDaGestacaoFormGroup = FormGroup<AvaliacaoDaGestacaoFormGroupContent>;

@Service()
export class AvaliacaoDaGestacaoFormService {
  createAvaliacaoDaGestacaoFormGroup(avaliacaoDaGestacao?: AvaliacaoDaGestacaoFormGroupInput): AvaliacaoDaGestacaoFormGroup {
    const avaliacaoDaGestacaoRawValue = this.convertAvaliacaoDaGestacaoToAvaliacaoDaGestacaoRawValue({
      ...this.getFormDefaults(),
      ...(avaliacaoDaGestacao ?? { id: null }),
    });

    return new FormGroup<AvaliacaoDaGestacaoFormGroupContent>({
      id: new FormControl(
        { value: avaliacaoDaGestacaoRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      dataDaAvaliacao: new FormControl(avaliacaoDaGestacaoRawValue.dataDaAvaliacao),
      gestacao: new FormControl(avaliacaoDaGestacaoRawValue.gestacao),
      antecedenteDeSaudes: new FormControl(avaliacaoDaGestacaoRawValue.antecedenteDeSaudes ?? []),
    });
  }

  getAvaliacaoDaGestacao(form: AvaliacaoDaGestacaoFormGroup): IAvaliacaoDaGestacao | NewAvaliacaoDaGestacao {
    return this.convertAvaliacaoDaGestacaoRawValueToAvaliacaoDaGestacao(form.getRawValue());
  }

  resetForm(form: AvaliacaoDaGestacaoFormGroup, avaliacaoDaGestacao: AvaliacaoDaGestacaoFormGroupInput): void {
    const avaliacaoDaGestacaoRawValue = this.convertAvaliacaoDaGestacaoToAvaliacaoDaGestacaoRawValue({
      ...this.getFormDefaults(),
      ...avaliacaoDaGestacao,
    });
    form.reset({
      ...avaliacaoDaGestacaoRawValue,
      id: { value: avaliacaoDaGestacaoRawValue.id, disabled: true },
    });
  }

  private getFormDefaults(): AvaliacaoDaGestacaoFormDefaults {
    const currentTime = dayjs();

    return {
      id: null,
      dataDaAvaliacao: currentTime,
      antecedenteDeSaudes: [],
    };
  }

  private convertAvaliacaoDaGestacaoRawValueToAvaliacaoDaGestacao(
    rawAvaliacaoDaGestacao: AvaliacaoDaGestacaoFormRawValue | NewAvaliacaoDaGestacaoFormRawValue,
  ): IAvaliacaoDaGestacao | NewAvaliacaoDaGestacao {
    return {
      ...rawAvaliacaoDaGestacao,
      dataDaAvaliacao: dayjs(rawAvaliacaoDaGestacao.dataDaAvaliacao, DATE_TIME_FORMAT),
    };
  }

  private convertAvaliacaoDaGestacaoToAvaliacaoDaGestacaoRawValue(
    avaliacaoDaGestacao: IAvaliacaoDaGestacao | (Partial<NewAvaliacaoDaGestacao> & AvaliacaoDaGestacaoFormDefaults),
  ): AvaliacaoDaGestacaoFormRawValue | PartialWithRequiredKeyOf<NewAvaliacaoDaGestacaoFormRawValue> {
    return {
      ...avaliacaoDaGestacao,
      dataDaAvaliacao: avaliacaoDaGestacao.dataDaAvaliacao ? avaliacaoDaGestacao.dataDaAvaliacao.format(DATE_TIME_FORMAT) : undefined,
      antecedenteDeSaudes: avaliacaoDaGestacao.antecedenteDeSaudes ?? [],
    };
  }
}
