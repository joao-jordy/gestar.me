import { beforeEach, describe, expect, it } from 'vitest';
import { TestBed } from '@angular/core/testing';

import { sampleWithNewData, sampleWithRequiredData } from '../antecedente-de-saude.test-samples';

import { AntecedenteDeSaudeFormService } from './antecedente-de-saude-form.service';

describe('AntecedenteDeSaude Form Service', () => {
  let service: AntecedenteDeSaudeFormService;

  beforeEach(() => {
    service = TestBed.inject(AntecedenteDeSaudeFormService);
  });

  describe('Service methods', () => {
    describe('createAntecedenteDeSaudeFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createAntecedenteDeSaudeFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            nome: expect.any(Object),
            descricao: expect.any(Object),
            grauDeParentesco: expect.any(Object),
            avaliacaoDaGestacaos: expect.any(Object),
          }),
        );
      });

      it('passing IAntecedenteDeSaude should create a new form with FormGroup', () => {
        const formGroup = service.createAntecedenteDeSaudeFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            nome: expect.any(Object),
            descricao: expect.any(Object),
            grauDeParentesco: expect.any(Object),
            avaliacaoDaGestacaos: expect.any(Object),
          }),
        );
      });
    });

    describe('getAntecedenteDeSaude', () => {
      it('should return NewAntecedenteDeSaude for default AntecedenteDeSaude initial value', () => {
        const formGroup = service.createAntecedenteDeSaudeFormGroup(sampleWithNewData);

        const antecedenteDeSaude = service.getAntecedenteDeSaude(formGroup);

        expect(antecedenteDeSaude).toMatchObject(sampleWithNewData);
      });

      it('should return NewAntecedenteDeSaude for empty AntecedenteDeSaude initial value', () => {
        const formGroup = service.createAntecedenteDeSaudeFormGroup();

        const antecedenteDeSaude = service.getAntecedenteDeSaude(formGroup);

        expect(antecedenteDeSaude).toMatchObject({});
      });

      it('should return IAntecedenteDeSaude', () => {
        const formGroup = service.createAntecedenteDeSaudeFormGroup(sampleWithRequiredData);

        const antecedenteDeSaude = service.getAntecedenteDeSaude(formGroup);

        expect(antecedenteDeSaude).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing IAntecedenteDeSaude should not enable id FormControl', () => {
        const formGroup = service.createAntecedenteDeSaudeFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewAntecedenteDeSaude should disable id FormControl', () => {
        const formGroup = service.createAntecedenteDeSaudeFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
