import { beforeEach, describe, expect, it } from 'vitest';
import { TestBed } from '@angular/core/testing';

import { sampleWithNewData, sampleWithRequiredData } from '../avaliacao-da-gestacao.test-samples';

import { AvaliacaoDaGestacaoFormService } from './avaliacao-da-gestacao-form.service';

describe('AvaliacaoDaGestacao Form Service', () => {
  let service: AvaliacaoDaGestacaoFormService;

  beforeEach(() => {
    service = TestBed.inject(AvaliacaoDaGestacaoFormService);
  });

  describe('Service methods', () => {
    describe('createAvaliacaoDaGestacaoFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createAvaliacaoDaGestacaoFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            dataDaAvaliacao: expect.any(Object),
            gestacao: expect.any(Object),
            antecedenteDeSaudes: expect.any(Object),
          }),
        );
      });

      it('passing IAvaliacaoDaGestacao should create a new form with FormGroup', () => {
        const formGroup = service.createAvaliacaoDaGestacaoFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            dataDaAvaliacao: expect.any(Object),
            gestacao: expect.any(Object),
            antecedenteDeSaudes: expect.any(Object),
          }),
        );
      });
    });

    describe('getAvaliacaoDaGestacao', () => {
      it('should return NewAvaliacaoDaGestacao for default AvaliacaoDaGestacao initial value', () => {
        const formGroup = service.createAvaliacaoDaGestacaoFormGroup(sampleWithNewData);

        const avaliacaoDaGestacao = service.getAvaliacaoDaGestacao(formGroup);

        expect(avaliacaoDaGestacao).toMatchObject(sampleWithNewData);
      });

      it('should return NewAvaliacaoDaGestacao for empty AvaliacaoDaGestacao initial value', () => {
        const formGroup = service.createAvaliacaoDaGestacaoFormGroup();

        const avaliacaoDaGestacao = service.getAvaliacaoDaGestacao(formGroup);

        expect(avaliacaoDaGestacao).toMatchObject({});
      });

      it('should return IAvaliacaoDaGestacao', () => {
        const formGroup = service.createAvaliacaoDaGestacaoFormGroup(sampleWithRequiredData);

        const avaliacaoDaGestacao = service.getAvaliacaoDaGestacao(formGroup);

        expect(avaliacaoDaGestacao).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing IAvaliacaoDaGestacao should not enable id FormControl', () => {
        const formGroup = service.createAvaliacaoDaGestacaoFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewAvaliacaoDaGestacao should disable id FormControl', () => {
        const formGroup = service.createAvaliacaoDaGestacaoFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
