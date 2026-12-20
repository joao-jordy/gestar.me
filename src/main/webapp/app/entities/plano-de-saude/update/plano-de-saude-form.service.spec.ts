import { beforeEach, describe, expect, it } from 'vitest';
import { TestBed } from '@angular/core/testing';

import { sampleWithNewData, sampleWithRequiredData } from '../plano-de-saude.test-samples';

import { PlanoDeSaudeFormService } from './plano-de-saude-form.service';

describe('PlanoDeSaude Form Service', () => {
  let service: PlanoDeSaudeFormService;

  beforeEach(() => {
    service = TestBed.inject(PlanoDeSaudeFormService);
  });

  describe('Service methods', () => {
    describe('createPlanoDeSaudeFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createPlanoDeSaudeFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            nome: expect.any(Object),
            codigo: expect.any(Object),
            descricao: expect.any(Object),
          }),
        );
      });

      it('passing IPlanoDeSaude should create a new form with FormGroup', () => {
        const formGroup = service.createPlanoDeSaudeFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            nome: expect.any(Object),
            codigo: expect.any(Object),
            descricao: expect.any(Object),
          }),
        );
      });
    });

    describe('getPlanoDeSaude', () => {
      it('should return NewPlanoDeSaude for default PlanoDeSaude initial value', () => {
        const formGroup = service.createPlanoDeSaudeFormGroup(sampleWithNewData);

        const planoDeSaude = service.getPlanoDeSaude(formGroup);

        expect(planoDeSaude).toMatchObject(sampleWithNewData);
      });

      it('should return NewPlanoDeSaude for empty PlanoDeSaude initial value', () => {
        const formGroup = service.createPlanoDeSaudeFormGroup();

        const planoDeSaude = service.getPlanoDeSaude(formGroup);

        expect(planoDeSaude).toMatchObject({});
      });

      it('should return IPlanoDeSaude', () => {
        const formGroup = service.createPlanoDeSaudeFormGroup(sampleWithRequiredData);

        const planoDeSaude = service.getPlanoDeSaude(formGroup);

        expect(planoDeSaude).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing IPlanoDeSaude should not enable id FormControl', () => {
        const formGroup = service.createPlanoDeSaudeFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewPlanoDeSaude should disable id FormControl', () => {
        const formGroup = service.createPlanoDeSaudeFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
