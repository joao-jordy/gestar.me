import { beforeEach, describe, expect, it } from 'vitest';
import { TestBed } from '@angular/core/testing';

import { sampleWithNewData, sampleWithRequiredData } from '../ocupacao.test-samples';

import { OcupacaoFormService } from './ocupacao-form.service';

describe('Ocupacao Form Service', () => {
  let service: OcupacaoFormService;

  beforeEach(() => {
    service = TestBed.inject(OcupacaoFormService);
  });

  describe('Service methods', () => {
    describe('createOcupacaoFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createOcupacaoFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            nome: expect.any(Object),
            descricao: expect.any(Object),
          }),
        );
      });

      it('passing IOcupacao should create a new form with FormGroup', () => {
        const formGroup = service.createOcupacaoFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            nome: expect.any(Object),
            descricao: expect.any(Object),
          }),
        );
      });
    });

    describe('getOcupacao', () => {
      it('should return NewOcupacao for default Ocupacao initial value', () => {
        const formGroup = service.createOcupacaoFormGroup(sampleWithNewData);

        const ocupacao = service.getOcupacao(formGroup);

        expect(ocupacao).toMatchObject(sampleWithNewData);
      });

      it('should return NewOcupacao for empty Ocupacao initial value', () => {
        const formGroup = service.createOcupacaoFormGroup();

        const ocupacao = service.getOcupacao(formGroup);

        expect(ocupacao).toMatchObject({});
      });

      it('should return IOcupacao', () => {
        const formGroup = service.createOcupacaoFormGroup(sampleWithRequiredData);

        const ocupacao = service.getOcupacao(formGroup);

        expect(ocupacao).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing IOcupacao should not enable id FormControl', () => {
        const formGroup = service.createOcupacaoFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewOcupacao should disable id FormControl', () => {
        const formGroup = service.createOcupacaoFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
