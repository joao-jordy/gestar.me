import { beforeEach, describe, expect, it } from 'vitest';
import { TestBed } from '@angular/core/testing';

import { sampleWithNewData, sampleWithRequiredData } from '../gestacao.test-samples';

import { GestacaoFormService } from './gestacao-form.service';

describe('Gestacao Form Service', () => {
  let service: GestacaoFormService;

  beforeEach(() => {
    service = TestBed.inject(GestacaoFormService);
  });

  describe('Service methods', () => {
    describe('createGestacaoFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createGestacaoFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            dataUltimaMenstruacao: expect.any(Object),
            dataDePartoProvavel: expect.any(Object),
            dataDePartoUltrassom: expect.any(Object),
            observacao: expect.any(Object),
            gestante: expect.any(Object),
          }),
        );
      });

      it('passing IGestacao should create a new form with FormGroup', () => {
        const formGroup = service.createGestacaoFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            dataUltimaMenstruacao: expect.any(Object),
            dataDePartoProvavel: expect.any(Object),
            dataDePartoUltrassom: expect.any(Object),
            observacao: expect.any(Object),
            gestante: expect.any(Object),
          }),
        );
      });
    });

    describe('getGestacao', () => {
      it('should return NewGestacao for default Gestacao initial value', () => {
        const formGroup = service.createGestacaoFormGroup(sampleWithNewData);

        const gestacao = service.getGestacao(formGroup);

        expect(gestacao).toMatchObject(sampleWithNewData);
      });

      it('should return NewGestacao for empty Gestacao initial value', () => {
        const formGroup = service.createGestacaoFormGroup();

        const gestacao = service.getGestacao(formGroup);

        expect(gestacao).toMatchObject({});
      });

      it('should return IGestacao', () => {
        const formGroup = service.createGestacaoFormGroup(sampleWithRequiredData);

        const gestacao = service.getGestacao(formGroup);

        expect(gestacao).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing IGestacao should not enable id FormControl', () => {
        const formGroup = service.createGestacaoFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewGestacao should disable id FormControl', () => {
        const formGroup = service.createGestacaoFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
