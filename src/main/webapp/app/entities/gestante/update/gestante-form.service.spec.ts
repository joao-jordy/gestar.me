import { beforeEach, describe, expect, it } from 'vitest';
import { TestBed } from '@angular/core/testing';

import { sampleWithNewData, sampleWithRequiredData } from '../gestante.test-samples';

import { GestanteFormService } from './gestante-form.service';

describe('Gestante Form Service', () => {
  let service: GestanteFormService;

  beforeEach(() => {
    service = TestBed.inject(GestanteFormService);
  });

  describe('Service methods', () => {
    describe('createGestanteFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createGestanteFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            dataDeCadastro: expect.any(Object),
            nomeCompleto: expect.any(Object),
            cpf: expect.any(Object),
            rg: expect.any(Object),
            dataDeNascimento: expect.any(Object),
            email: expect.any(Object),
            celular: expect.any(Object),
            telefoneFixo: expect.any(Object),
            logradouro: expect.any(Object),
            numero: expect.any(Object),
            complemento: expect.any(Object),
            bairro: expect.any(Object),
            cep: expect.any(Object),
            cidade: expect.any(Object),
            profissao: expect.any(Object),
            ocupacao: expect.any(Object),
            nivelDeEscolaridade: expect.any(Object),
            planoDeSaude: expect.any(Object),
            tipoSanguineo: expect.any(Object),
            estadoCivil: expect.any(Object),
            unidadeFederativa: expect.any(Object),
          }),
        );
      });

      it('passing IGestante should create a new form with FormGroup', () => {
        const formGroup = service.createGestanteFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            dataDeCadastro: expect.any(Object),
            nomeCompleto: expect.any(Object),
            cpf: expect.any(Object),
            rg: expect.any(Object),
            dataDeNascimento: expect.any(Object),
            email: expect.any(Object),
            celular: expect.any(Object),
            telefoneFixo: expect.any(Object),
            logradouro: expect.any(Object),
            numero: expect.any(Object),
            complemento: expect.any(Object),
            bairro: expect.any(Object),
            cep: expect.any(Object),
            cidade: expect.any(Object),
            profissao: expect.any(Object),
            ocupacao: expect.any(Object),
            nivelDeEscolaridade: expect.any(Object),
            planoDeSaude: expect.any(Object),
            tipoSanguineo: expect.any(Object),
            estadoCivil: expect.any(Object),
            unidadeFederativa: expect.any(Object),
          }),
        );
      });
    });

    describe('getGestante', () => {
      it('should return NewGestante for default Gestante initial value', () => {
        const formGroup = service.createGestanteFormGroup(sampleWithNewData);

        const gestante = service.getGestante(formGroup);

        expect(gestante).toMatchObject(sampleWithNewData);
      });

      it('should return NewGestante for empty Gestante initial value', () => {
        const formGroup = service.createGestanteFormGroup();

        const gestante = service.getGestante(formGroup);

        expect(gestante).toMatchObject({});
      });

      it('should return IGestante', () => {
        const formGroup = service.createGestanteFormGroup(sampleWithRequiredData);

        const gestante = service.getGestante(formGroup);

        expect(gestante).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing IGestante should not enable id FormControl', () => {
        const formGroup = service.createGestanteFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewGestante should disable id FormControl', () => {
        const formGroup = service.createGestanteFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
