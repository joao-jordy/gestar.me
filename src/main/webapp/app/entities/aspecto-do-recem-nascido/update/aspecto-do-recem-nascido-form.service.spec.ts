import { beforeEach, describe, expect, it } from 'vitest';
import { TestBed } from '@angular/core/testing';

import { sampleWithNewData, sampleWithRequiredData } from '../aspecto-do-recem-nascido.test-samples';

import { AspectoDoRecemNascidoFormService } from './aspecto-do-recem-nascido-form.service';

describe('AspectoDoRecemNascido Form Service', () => {
  let service: AspectoDoRecemNascidoFormService;

  beforeEach(() => {
    service = TestBed.inject(AspectoDoRecemNascidoFormService);
  });

  describe('Service methods', () => {
    describe('createAspectoDoRecemNascidoFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createAspectoDoRecemNascidoFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            nome: expect.any(Object),
            descricao: expect.any(Object),
            bebes: expect.any(Object),
          }),
        );
      });

      it('passing IAspectoDoRecemNascido should create a new form with FormGroup', () => {
        const formGroup = service.createAspectoDoRecemNascidoFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            nome: expect.any(Object),
            descricao: expect.any(Object),
            bebes: expect.any(Object),
          }),
        );
      });
    });

    describe('getAspectoDoRecemNascido', () => {
      it('should return NewAspectoDoRecemNascido for default AspectoDoRecemNascido initial value', () => {
        const formGroup = service.createAspectoDoRecemNascidoFormGroup(sampleWithNewData);

        const aspectoDoRecemNascido = service.getAspectoDoRecemNascido(formGroup);

        expect(aspectoDoRecemNascido).toMatchObject(sampleWithNewData);
      });

      it('should return NewAspectoDoRecemNascido for empty AspectoDoRecemNascido initial value', () => {
        const formGroup = service.createAspectoDoRecemNascidoFormGroup();

        const aspectoDoRecemNascido = service.getAspectoDoRecemNascido(formGroup);

        expect(aspectoDoRecemNascido).toMatchObject({});
      });

      it('should return IAspectoDoRecemNascido', () => {
        const formGroup = service.createAspectoDoRecemNascidoFormGroup(sampleWithRequiredData);

        const aspectoDoRecemNascido = service.getAspectoDoRecemNascido(formGroup);

        expect(aspectoDoRecemNascido).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing IAspectoDoRecemNascido should not enable id FormControl', () => {
        const formGroup = service.createAspectoDoRecemNascidoFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewAspectoDoRecemNascido should disable id FormControl', () => {
        const formGroup = service.createAspectoDoRecemNascidoFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
