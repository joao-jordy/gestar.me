import { beforeEach, describe, expect, it } from 'vitest';
import { TestBed } from '@angular/core/testing';

import { sampleWithNewData, sampleWithRequiredData } from '../indicacao-de-cesarea.test-samples';

import { IndicacaoDeCesareaFormService } from './indicacao-de-cesarea-form.service';

describe('IndicacaoDeCesarea Form Service', () => {
  let service: IndicacaoDeCesareaFormService;

  beforeEach(() => {
    service = TestBed.inject(IndicacaoDeCesareaFormService);
  });

  describe('Service methods', () => {
    describe('createIndicacaoDeCesareaFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createIndicacaoDeCesareaFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            nome: expect.any(Object),
            descricao: expect.any(Object),
            registroDePartos: expect.any(Object),
          }),
        );
      });

      it('passing IIndicacaoDeCesarea should create a new form with FormGroup', () => {
        const formGroup = service.createIndicacaoDeCesareaFormGroup(sampleWithRequiredData);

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

    describe('getIndicacaoDeCesarea', () => {
      it('should return NewIndicacaoDeCesarea for default IndicacaoDeCesarea initial value', () => {
        const formGroup = service.createIndicacaoDeCesareaFormGroup(sampleWithNewData);

        const indicacaoDeCesarea = service.getIndicacaoDeCesarea(formGroup);

        expect(indicacaoDeCesarea).toMatchObject(sampleWithNewData);
      });

      it('should return NewIndicacaoDeCesarea for empty IndicacaoDeCesarea initial value', () => {
        const formGroup = service.createIndicacaoDeCesareaFormGroup();

        const indicacaoDeCesarea = service.getIndicacaoDeCesarea(formGroup);

        expect(indicacaoDeCesarea).toMatchObject({});
      });

      it('should return IIndicacaoDeCesarea', () => {
        const formGroup = service.createIndicacaoDeCesareaFormGroup(sampleWithRequiredData);

        const indicacaoDeCesarea = service.getIndicacaoDeCesarea(formGroup);

        expect(indicacaoDeCesarea).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing IIndicacaoDeCesarea should not enable id FormControl', () => {
        const formGroup = service.createIndicacaoDeCesareaFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewIndicacaoDeCesarea should disable id FormControl', () => {
        const formGroup = service.createIndicacaoDeCesareaFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
