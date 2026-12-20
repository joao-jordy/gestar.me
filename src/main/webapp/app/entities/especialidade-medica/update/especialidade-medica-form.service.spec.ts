import { beforeEach, describe, expect, it } from 'vitest';
import { TestBed } from '@angular/core/testing';

import { sampleWithNewData, sampleWithRequiredData } from '../especialidade-medica.test-samples';

import { EspecialidadeMedicaFormService } from './especialidade-medica-form.service';

describe('EspecialidadeMedica Form Service', () => {
  let service: EspecialidadeMedicaFormService;

  beforeEach(() => {
    service = TestBed.inject(EspecialidadeMedicaFormService);
  });

  describe('Service methods', () => {
    describe('createEspecialidadeMedicaFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createEspecialidadeMedicaFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            nome: expect.any(Object),
            descricao: expect.any(Object),
          }),
        );
      });

      it('passing IEspecialidadeMedica should create a new form with FormGroup', () => {
        const formGroup = service.createEspecialidadeMedicaFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            nome: expect.any(Object),
            descricao: expect.any(Object),
          }),
        );
      });
    });

    describe('getEspecialidadeMedica', () => {
      it('should return NewEspecialidadeMedica for default EspecialidadeMedica initial value', () => {
        const formGroup = service.createEspecialidadeMedicaFormGroup(sampleWithNewData);

        const especialidadeMedica = service.getEspecialidadeMedica(formGroup);

        expect(especialidadeMedica).toMatchObject(sampleWithNewData);
      });

      it('should return NewEspecialidadeMedica for empty EspecialidadeMedica initial value', () => {
        const formGroup = service.createEspecialidadeMedicaFormGroup();

        const especialidadeMedica = service.getEspecialidadeMedica(formGroup);

        expect(especialidadeMedica).toMatchObject({});
      });

      it('should return IEspecialidadeMedica', () => {
        const formGroup = service.createEspecialidadeMedicaFormGroup(sampleWithRequiredData);

        const especialidadeMedica = service.getEspecialidadeMedica(formGroup);

        expect(especialidadeMedica).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing IEspecialidadeMedica should not enable id FormControl', () => {
        const formGroup = service.createEspecialidadeMedicaFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewEspecialidadeMedica should disable id FormControl', () => {
        const formGroup = service.createEspecialidadeMedicaFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
