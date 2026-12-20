import { beforeEach, describe, expect, it } from 'vitest';
import { TestBed } from '@angular/core/testing';

import { sampleWithNewData, sampleWithRequiredData } from '../intercorrencia-do-parto.test-samples';

import { IntercorrenciaDoPartoFormService } from './intercorrencia-do-parto-form.service';

describe('IntercorrenciaDoParto Form Service', () => {
  let service: IntercorrenciaDoPartoFormService;

  beforeEach(() => {
    service = TestBed.inject(IntercorrenciaDoPartoFormService);
  });

  describe('Service methods', () => {
    describe('createIntercorrenciaDoPartoFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createIntercorrenciaDoPartoFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            nome: expect.any(Object),
            descricao: expect.any(Object),
            registroDePartos: expect.any(Object),
          }),
        );
      });

      it('passing IIntercorrenciaDoParto should create a new form with FormGroup', () => {
        const formGroup = service.createIntercorrenciaDoPartoFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            nome: expect.any(Object),
            descricao: expect.any(Object),
            registroDePartos: expect.any(Object),
          }),
        );
      });
    });

    describe('getIntercorrenciaDoParto', () => {
      it('should return NewIntercorrenciaDoParto for default IntercorrenciaDoParto initial value', () => {
        const formGroup = service.createIntercorrenciaDoPartoFormGroup(sampleWithNewData);

        const intercorrenciaDoParto = service.getIntercorrenciaDoParto(formGroup);

        expect(intercorrenciaDoParto).toMatchObject(sampleWithNewData);
      });

      it('should return NewIntercorrenciaDoParto for empty IntercorrenciaDoParto initial value', () => {
        const formGroup = service.createIntercorrenciaDoPartoFormGroup();

        const intercorrenciaDoParto = service.getIntercorrenciaDoParto(formGroup);

        expect(intercorrenciaDoParto).toMatchObject({});
      });

      it('should return IIntercorrenciaDoParto', () => {
        const formGroup = service.createIntercorrenciaDoPartoFormGroup(sampleWithRequiredData);

        const intercorrenciaDoParto = service.getIntercorrenciaDoParto(formGroup);

        expect(intercorrenciaDoParto).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing IIntercorrenciaDoParto should not enable id FormControl', () => {
        const formGroup = service.createIntercorrenciaDoPartoFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewIntercorrenciaDoParto should disable id FormControl', () => {
        const formGroup = service.createIntercorrenciaDoPartoFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
