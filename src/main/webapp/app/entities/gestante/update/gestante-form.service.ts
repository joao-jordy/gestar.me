import { Service } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import dayjs from 'dayjs/esm';

import { DATE_TIME_FORMAT } from 'app/config';
import { IGestante, NewGestante } from '../gestante.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IGestante for edit and NewGestanteFormGroupInput for create.
 */
type GestanteFormGroupInput = IGestante | PartialWithRequiredKeyOf<NewGestante>;

/**
 * Type that converts some properties for forms.
 */
type FormValueOf<T extends IGestante | NewGestante> = Omit<T, 'dataDeCadastro' | 'dataDeNascimento'> & {
  dataDeCadastro?: string | null;
  dataDeNascimento?: string | null;
};

type GestanteFormRawValue = FormValueOf<IGestante>;

type NewGestanteFormRawValue = FormValueOf<NewGestante>;

type GestanteFormDefaults = Pick<NewGestante, 'id' | 'dataDeCadastro' | 'dataDeNascimento'>;

type GestanteFormGroupContent = {
  id: FormControl<GestanteFormRawValue['id'] | NewGestante['id']>;
  dataDeCadastro: FormControl<GestanteFormRawValue['dataDeCadastro']>;
  nomeCompleto: FormControl<GestanteFormRawValue['nomeCompleto']>;
  cpf: FormControl<GestanteFormRawValue['cpf']>;
  rg: FormControl<GestanteFormRawValue['rg']>;
  dataDeNascimento: FormControl<GestanteFormRawValue['dataDeNascimento']>;
  email: FormControl<GestanteFormRawValue['email']>;
  celular: FormControl<GestanteFormRawValue['celular']>;
  telefoneFixo: FormControl<GestanteFormRawValue['telefoneFixo']>;
  logradouro: FormControl<GestanteFormRawValue['logradouro']>;
  numero: FormControl<GestanteFormRawValue['numero']>;
  complemento: FormControl<GestanteFormRawValue['complemento']>;
  bairro: FormControl<GestanteFormRawValue['bairro']>;
  cep: FormControl<GestanteFormRawValue['cep']>;
  cidade: FormControl<GestanteFormRawValue['cidade']>;
  profissao: FormControl<GestanteFormRawValue['profissao']>;
  ocupacao: FormControl<GestanteFormRawValue['ocupacao']>;
  nivelDeEscolaridade: FormControl<GestanteFormRawValue['nivelDeEscolaridade']>;
  planoDeSaude: FormControl<GestanteFormRawValue['planoDeSaude']>;
  tipoSanguineo: FormControl<GestanteFormRawValue['tipoSanguineo']>;
  estadoCivil: FormControl<GestanteFormRawValue['estadoCivil']>;
  unidadeFederativa: FormControl<GestanteFormRawValue['unidadeFederativa']>;
};

export type GestanteFormGroup = FormGroup<GestanteFormGroupContent>;

@Service()
export class GestanteFormService {
  createGestanteFormGroup(gestante?: GestanteFormGroupInput): GestanteFormGroup {
    const gestanteRawValue = this.convertGestanteToGestanteRawValue({
      ...this.getFormDefaults(),
      ...(gestante ?? { id: null }),
    });

    return new FormGroup<GestanteFormGroupContent>({
      id: new FormControl(
        { value: gestanteRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      dataDeCadastro: new FormControl(gestanteRawValue.dataDeCadastro),
      nomeCompleto: new FormControl(gestanteRawValue.nomeCompleto, {
        validators: [Validators.required, Validators.minLength(3), Validators.maxLength(80)],
      }),
      cpf: new FormControl(gestanteRawValue.cpf, {
        validators: [Validators.required, Validators.minLength(11), Validators.maxLength(11)],
      }),
      rg: new FormControl(gestanteRawValue.rg, {
        validators: [Validators.required, Validators.minLength(3), Validators.maxLength(15)],
      }),
      dataDeNascimento: new FormControl(gestanteRawValue.dataDeNascimento, {
        validators: [Validators.required],
      }),
      email: new FormControl(gestanteRawValue.email, {
        validators: [
          Validators.required,
          Validators.minLength(5),
          Validators.maxLength(40),
          Validators.pattern('^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$'), // NOSONAR
        ],
      }),
      celular: new FormControl(gestanteRawValue.celular, {
        validators: [Validators.required, Validators.minLength(11), Validators.maxLength(11)],
      }),
      telefoneFixo: new FormControl(gestanteRawValue.telefoneFixo, {
        validators: [Validators.minLength(10), Validators.maxLength(10)],
      }),
      logradouro: new FormControl(gestanteRawValue.logradouro, {
        validators: [Validators.maxLength(25)],
      }),
      numero: new FormControl(gestanteRawValue.numero, {
        validators: [Validators.minLength(1), Validators.maxLength(10)],
      }),
      complemento: new FormControl(gestanteRawValue.complemento, {
        validators: [Validators.minLength(3), Validators.maxLength(25)],
      }),
      bairro: new FormControl(gestanteRawValue.bairro, {
        validators: [Validators.minLength(3), Validators.maxLength(50)],
      }),
      cep: new FormControl(gestanteRawValue.cep, {
        validators: [Validators.required, Validators.minLength(8), Validators.maxLength(8)],
      }),
      cidade: new FormControl(gestanteRawValue.cidade, {
        validators: [Validators.required, Validators.minLength(3), Validators.maxLength(50)],
      }),
      profissao: new FormControl(gestanteRawValue.profissao, {
        validators: [Validators.required],
      }),
      ocupacao: new FormControl(gestanteRawValue.ocupacao, {
        validators: [Validators.required],
      }),
      nivelDeEscolaridade: new FormControl(gestanteRawValue.nivelDeEscolaridade),
      planoDeSaude: new FormControl(gestanteRawValue.planoDeSaude),
      tipoSanguineo: new FormControl(gestanteRawValue.tipoSanguineo),
      estadoCivil: new FormControl(gestanteRawValue.estadoCivil),
      unidadeFederativa: new FormControl(gestanteRawValue.unidadeFederativa),
    });
  }

  getGestante(form: GestanteFormGroup): IGestante | NewGestante {
    return this.convertGestanteRawValueToGestante(form.getRawValue());
  }

  resetForm(form: GestanteFormGroup, gestante: GestanteFormGroupInput): void {
    const gestanteRawValue = this.convertGestanteToGestanteRawValue({ ...this.getFormDefaults(), ...gestante });
    form.reset({
      ...gestanteRawValue,
      id: { value: gestanteRawValue.id, disabled: true },
    });
  }

  private getFormDefaults(): GestanteFormDefaults {
    const currentTime = dayjs();

    return {
      id: null,
      dataDeCadastro: currentTime,
      dataDeNascimento: currentTime,
    };
  }

  private convertGestanteRawValueToGestante(rawGestante: GestanteFormRawValue | NewGestanteFormRawValue): IGestante | NewGestante {
    return {
      ...rawGestante,
      dataDeCadastro: dayjs(rawGestante.dataDeCadastro, DATE_TIME_FORMAT),
      dataDeNascimento: dayjs(rawGestante.dataDeNascimento, DATE_TIME_FORMAT),
    };
  }

  private convertGestanteToGestanteRawValue(
    gestante: IGestante | (Partial<NewGestante> & GestanteFormDefaults),
  ): GestanteFormRawValue | PartialWithRequiredKeyOf<NewGestanteFormRawValue> {
    return {
      ...gestante,
      dataDeCadastro: gestante.dataDeCadastro ? gestante.dataDeCadastro.format(DATE_TIME_FORMAT) : undefined,
      dataDeNascimento: gestante.dataDeNascimento ? gestante.dataDeNascimento.format(DATE_TIME_FORMAT) : undefined,
    };
  }
}
