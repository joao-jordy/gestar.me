import { beforeEach, describe, expect, it } from 'vitest';
import { TestBed } from '@angular/core/testing';

import { sampleWithNewData, sampleWithRequiredData } from '../doula.test-samples';

import { DoulaFormService } from './doula-form.service';

describe('Doula Form Service', () => {
  let service: DoulaFormService;

  beforeEach(() => {
    service = TestBed.inject(DoulaFormService);
  });

  describe('Service methods', () => {
    describe('createDoulaFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createDoulaFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            nome: expect.any(Object),
            descricao: expect.any(Object),
          }),
        );
      });

      it('passing IDoula should create a new form with FormGroup', () => {
        const formGroup = service.createDoulaFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            nome: expect.any(Object),
            descricao: expect.any(Object),
          }),
        );
      });
    });

    describe('getDoula', () => {
      it('should return NewDoula for default Doula initial value', () => {
        const formGroup = service.createDoulaFormGroup(sampleWithNewData);

        const doula = service.getDoula(formGroup);

        expect(doula).toMatchObject(sampleWithNewData);
      });

      it('should return NewDoula for empty Doula initial value', () => {
        const formGroup = service.createDoulaFormGroup();

        const doula = service.getDoula(formGroup);

        expect(doula).toMatchObject({});
      });

      it('should return IDoula', () => {
        const formGroup = service.createDoulaFormGroup(sampleWithRequiredData);

        const doula = service.getDoula(formGroup);

        expect(doula).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing IDoula should not enable id FormControl', () => {
        const formGroup = service.createDoulaFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewDoula should disable id FormControl', () => {
        const formGroup = service.createDoulaFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
