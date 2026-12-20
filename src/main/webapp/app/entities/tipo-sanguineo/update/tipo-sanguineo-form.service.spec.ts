import { beforeEach, describe, expect, it } from 'vitest';
import { TestBed } from '@angular/core/testing';

import { sampleWithNewData, sampleWithRequiredData } from '../tipo-sanguineo.test-samples';

import { TipoSanguineoFormService } from './tipo-sanguineo-form.service';

describe('TipoSanguineo Form Service', () => {
  let service: TipoSanguineoFormService;

  beforeEach(() => {
    service = TestBed.inject(TipoSanguineoFormService);
  });

  describe('Service methods', () => {
    describe('createTipoSanguineoFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createTipoSanguineoFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            nome: expect.any(Object),
            descricao: expect.any(Object),
          }),
        );
      });

      it('passing ITipoSanguineo should create a new form with FormGroup', () => {
        const formGroup = service.createTipoSanguineoFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            nome: expect.any(Object),
            descricao: expect.any(Object),
          }),
        );
      });
    });

    describe('getTipoSanguineo', () => {
      it('should return NewTipoSanguineo for default TipoSanguineo initial value', () => {
        const formGroup = service.createTipoSanguineoFormGroup(sampleWithNewData);

        const tipoSanguineo = service.getTipoSanguineo(formGroup);

        expect(tipoSanguineo).toMatchObject(sampleWithNewData);
      });

      it('should return NewTipoSanguineo for empty TipoSanguineo initial value', () => {
        const formGroup = service.createTipoSanguineoFormGroup();

        const tipoSanguineo = service.getTipoSanguineo(formGroup);

        expect(tipoSanguineo).toMatchObject({});
      });

      it('should return ITipoSanguineo', () => {
        const formGroup = service.createTipoSanguineoFormGroup(sampleWithRequiredData);

        const tipoSanguineo = service.getTipoSanguineo(formGroup);

        expect(tipoSanguineo).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing ITipoSanguineo should not enable id FormControl', () => {
        const formGroup = service.createTipoSanguineoFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewTipoSanguineo should disable id FormControl', () => {
        const formGroup = service.createTipoSanguineoFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
