import { beforeEach, describe, expect, it } from 'vitest';
import { TestBed } from '@angular/core/testing';

import { sampleWithNewData, sampleWithRequiredData } from '../grau-de-parentesco.test-samples';

import { GrauDeParentescoFormService } from './grau-de-parentesco-form.service';

describe('GrauDeParentesco Form Service', () => {
  let service: GrauDeParentescoFormService;

  beforeEach(() => {
    service = TestBed.inject(GrauDeParentescoFormService);
  });

  describe('Service methods', () => {
    describe('createGrauDeParentescoFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createGrauDeParentescoFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            nome: expect.any(Object),
            descricao: expect.any(Object),
          }),
        );
      });

      it('passing IGrauDeParentesco should create a new form with FormGroup', () => {
        const formGroup = service.createGrauDeParentescoFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            nome: expect.any(Object),
            descricao: expect.any(Object),
          }),
        );
      });
    });

    describe('getGrauDeParentesco', () => {
      it('should return NewGrauDeParentesco for default GrauDeParentesco initial value', () => {
        const formGroup = service.createGrauDeParentescoFormGroup(sampleWithNewData);

        const grauDeParentesco = service.getGrauDeParentesco(formGroup);

        expect(grauDeParentesco).toMatchObject(sampleWithNewData);
      });

      it('should return NewGrauDeParentesco for empty GrauDeParentesco initial value', () => {
        const formGroup = service.createGrauDeParentescoFormGroup();

        const grauDeParentesco = service.getGrauDeParentesco(formGroup);

        expect(grauDeParentesco).toMatchObject({});
      });

      it('should return IGrauDeParentesco', () => {
        const formGroup = service.createGrauDeParentescoFormGroup(sampleWithRequiredData);

        const grauDeParentesco = service.getGrauDeParentesco(formGroup);

        expect(grauDeParentesco).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing IGrauDeParentesco should not enable id FormControl', () => {
        const formGroup = service.createGrauDeParentescoFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewGrauDeParentesco should disable id FormControl', () => {
        const formGroup = service.createGrauDeParentescoFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
