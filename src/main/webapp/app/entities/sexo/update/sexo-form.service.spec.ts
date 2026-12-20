import { beforeEach, describe, expect, it } from 'vitest';
import { TestBed } from '@angular/core/testing';

import { sampleWithNewData, sampleWithRequiredData } from '../sexo.test-samples';

import { SexoFormService } from './sexo-form.service';

describe('Sexo Form Service', () => {
  let service: SexoFormService;

  beforeEach(() => {
    service = TestBed.inject(SexoFormService);
  });

  describe('Service methods', () => {
    describe('createSexoFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createSexoFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            nome: expect.any(Object),
            descricao: expect.any(Object),
          }),
        );
      });

      it('passing ISexo should create a new form with FormGroup', () => {
        const formGroup = service.createSexoFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            nome: expect.any(Object),
            descricao: expect.any(Object),
          }),
        );
      });
    });

    describe('getSexo', () => {
      it('should return NewSexo for default Sexo initial value', () => {
        const formGroup = service.createSexoFormGroup(sampleWithNewData);

        const sexo = service.getSexo(formGroup);

        expect(sexo).toMatchObject(sampleWithNewData);
      });

      it('should return NewSexo for empty Sexo initial value', () => {
        const formGroup = service.createSexoFormGroup();

        const sexo = service.getSexo(formGroup);

        expect(sexo).toMatchObject({});
      });

      it('should return ISexo', () => {
        const formGroup = service.createSexoFormGroup(sampleWithRequiredData);

        const sexo = service.getSexo(formGroup);

        expect(sexo).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing ISexo should not enable id FormControl', () => {
        const formGroup = service.createSexoFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewSexo should disable id FormControl', () => {
        const formGroup = service.createSexoFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
