import { beforeEach, describe, expect, it } from 'vitest';
import { TestBed } from '@angular/core/testing';

import { sampleWithNewData, sampleWithRequiredData } from '../local-de-nascimento.test-samples';

import { LocalDeNascimentoFormService } from './local-de-nascimento-form.service';

describe('LocalDeNascimento Form Service', () => {
  let service: LocalDeNascimentoFormService;

  beforeEach(() => {
    service = TestBed.inject(LocalDeNascimentoFormService);
  });

  describe('Service methods', () => {
    describe('createLocalDeNascimentoFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createLocalDeNascimentoFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            nome: expect.any(Object),
            descricao: expect.any(Object),
          }),
        );
      });

      it('passing ILocalDeNascimento should create a new form with FormGroup', () => {
        const formGroup = service.createLocalDeNascimentoFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            nome: expect.any(Object),
            descricao: expect.any(Object),
          }),
        );
      });
    });

    describe('getLocalDeNascimento', () => {
      it('should return NewLocalDeNascimento for default LocalDeNascimento initial value', () => {
        const formGroup = service.createLocalDeNascimentoFormGroup(sampleWithNewData);

        const localDeNascimento = service.getLocalDeNascimento(formGroup);

        expect(localDeNascimento).toMatchObject(sampleWithNewData);
      });

      it('should return NewLocalDeNascimento for empty LocalDeNascimento initial value', () => {
        const formGroup = service.createLocalDeNascimentoFormGroup();

        const localDeNascimento = service.getLocalDeNascimento(formGroup);

        expect(localDeNascimento).toMatchObject({});
      });

      it('should return ILocalDeNascimento', () => {
        const formGroup = service.createLocalDeNascimentoFormGroup(sampleWithRequiredData);

        const localDeNascimento = service.getLocalDeNascimento(formGroup);

        expect(localDeNascimento).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing ILocalDeNascimento should not enable id FormControl', () => {
        const formGroup = service.createLocalDeNascimentoFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewLocalDeNascimento should disable id FormControl', () => {
        const formGroup = service.createLocalDeNascimentoFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
