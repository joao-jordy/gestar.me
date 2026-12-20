import { beforeEach, describe, expect, it } from 'vitest';
import { TestBed } from '@angular/core/testing';

import { sampleWithNewData, sampleWithRequiredData } from '../unidade-federativa.test-samples';

import { UnidadeFederativaFormService } from './unidade-federativa-form.service';

describe('UnidadeFederativa Form Service', () => {
  let service: UnidadeFederativaFormService;

  beforeEach(() => {
    service = TestBed.inject(UnidadeFederativaFormService);
  });

  describe('Service methods', () => {
    describe('createUnidadeFederativaFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createUnidadeFederativaFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            nome: expect.any(Object),
            descricao: expect.any(Object),
          }),
        );
      });

      it('passing IUnidadeFederativa should create a new form with FormGroup', () => {
        const formGroup = service.createUnidadeFederativaFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            nome: expect.any(Object),
            descricao: expect.any(Object),
          }),
        );
      });
    });

    describe('getUnidadeFederativa', () => {
      it('should return NewUnidadeFederativa for default UnidadeFederativa initial value', () => {
        const formGroup = service.createUnidadeFederativaFormGroup(sampleWithNewData);

        const unidadeFederativa = service.getUnidadeFederativa(formGroup);

        expect(unidadeFederativa).toMatchObject(sampleWithNewData);
      });

      it('should return NewUnidadeFederativa for empty UnidadeFederativa initial value', () => {
        const formGroup = service.createUnidadeFederativaFormGroup();

        const unidadeFederativa = service.getUnidadeFederativa(formGroup);

        expect(unidadeFederativa).toMatchObject({});
      });

      it('should return IUnidadeFederativa', () => {
        const formGroup = service.createUnidadeFederativaFormGroup(sampleWithRequiredData);

        const unidadeFederativa = service.getUnidadeFederativa(formGroup);

        expect(unidadeFederativa).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing IUnidadeFederativa should not enable id FormControl', () => {
        const formGroup = service.createUnidadeFederativaFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewUnidadeFederativa should disable id FormControl', () => {
        const formGroup = service.createUnidadeFederativaFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
