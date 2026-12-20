import { beforeEach, describe, expect, it } from 'vitest';
import { TestBed } from '@angular/core/testing';

import { sampleWithNewData, sampleWithRequiredData } from '../intercorrencia-da-gestacao.test-samples';

import { IntercorrenciaDaGestacaoFormService } from './intercorrencia-da-gestacao-form.service';

describe('IntercorrenciaDaGestacao Form Service', () => {
  let service: IntercorrenciaDaGestacaoFormService;

  beforeEach(() => {
    service = TestBed.inject(IntercorrenciaDaGestacaoFormService);
  });

  describe('Service methods', () => {
    describe('createIntercorrenciaDaGestacaoFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createIntercorrenciaDaGestacaoFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            nome: expect.any(Object),
            descricao: expect.any(Object),
          }),
        );
      });

      it('passing IIntercorrenciaDaGestacao should create a new form with FormGroup', () => {
        const formGroup = service.createIntercorrenciaDaGestacaoFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            nome: expect.any(Object),
            descricao: expect.any(Object),
          }),
        );
      });
    });

    describe('getIntercorrenciaDaGestacao', () => {
      it('should return NewIntercorrenciaDaGestacao for default IntercorrenciaDaGestacao initial value', () => {
        const formGroup = service.createIntercorrenciaDaGestacaoFormGroup(sampleWithNewData);

        const intercorrenciaDaGestacao = service.getIntercorrenciaDaGestacao(formGroup);

        expect(intercorrenciaDaGestacao).toMatchObject(sampleWithNewData);
      });

      it('should return NewIntercorrenciaDaGestacao for empty IntercorrenciaDaGestacao initial value', () => {
        const formGroup = service.createIntercorrenciaDaGestacaoFormGroup();

        const intercorrenciaDaGestacao = service.getIntercorrenciaDaGestacao(formGroup);

        expect(intercorrenciaDaGestacao).toMatchObject({});
      });

      it('should return IIntercorrenciaDaGestacao', () => {
        const formGroup = service.createIntercorrenciaDaGestacaoFormGroup(sampleWithRequiredData);

        const intercorrenciaDaGestacao = service.getIntercorrenciaDaGestacao(formGroup);

        expect(intercorrenciaDaGestacao).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing IIntercorrenciaDaGestacao should not enable id FormControl', () => {
        const formGroup = service.createIntercorrenciaDaGestacaoFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewIntercorrenciaDaGestacao should disable id FormControl', () => {
        const formGroup = service.createIntercorrenciaDaGestacaoFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
