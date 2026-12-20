import { beforeEach, describe, expect, it } from 'vitest';
import { TestBed } from '@angular/core/testing';

import { sampleWithNewData, sampleWithRequiredData } from '../via-de-parto.test-samples';

import { ViaDePartoFormService } from './via-de-parto-form.service';

describe('ViaDeParto Form Service', () => {
  let service: ViaDePartoFormService;

  beforeEach(() => {
    service = TestBed.inject(ViaDePartoFormService);
  });

  describe('Service methods', () => {
    describe('createViaDePartoFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createViaDePartoFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            nome: expect.any(Object),
            descricao: expect.any(Object),
          }),
        );
      });

      it('passing IViaDeParto should create a new form with FormGroup', () => {
        const formGroup = service.createViaDePartoFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            nome: expect.any(Object),
            descricao: expect.any(Object),
          }),
        );
      });
    });

    describe('getViaDeParto', () => {
      it('should return NewViaDeParto for default ViaDeParto initial value', () => {
        const formGroup = service.createViaDePartoFormGroup(sampleWithNewData);

        const viaDeParto = service.getViaDeParto(formGroup);

        expect(viaDeParto).toMatchObject(sampleWithNewData);
      });

      it('should return NewViaDeParto for empty ViaDeParto initial value', () => {
        const formGroup = service.createViaDePartoFormGroup();

        const viaDeParto = service.getViaDeParto(formGroup);

        expect(viaDeParto).toMatchObject({});
      });

      it('should return IViaDeParto', () => {
        const formGroup = service.createViaDePartoFormGroup(sampleWithRequiredData);

        const viaDeParto = service.getViaDeParto(formGroup);

        expect(viaDeParto).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing IViaDeParto should not enable id FormControl', () => {
        const formGroup = service.createViaDePartoFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewViaDeParto should disable id FormControl', () => {
        const formGroup = service.createViaDePartoFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
