import { beforeEach, describe, expect, it } from 'vitest';
import { TestBed } from '@angular/core/testing';

import { sampleWithNewData, sampleWithRequiredData } from '../nivel-de-escolaridade.test-samples';

import { NivelDeEscolaridadeFormService } from './nivel-de-escolaridade-form.service';

describe('NivelDeEscolaridade Form Service', () => {
  let service: NivelDeEscolaridadeFormService;

  beforeEach(() => {
    service = TestBed.inject(NivelDeEscolaridadeFormService);
  });

  describe('Service methods', () => {
    describe('createNivelDeEscolaridadeFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createNivelDeEscolaridadeFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            nome: expect.any(Object),
            descricao: expect.any(Object),
          }),
        );
      });

      it('passing INivelDeEscolaridade should create a new form with FormGroup', () => {
        const formGroup = service.createNivelDeEscolaridadeFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            nome: expect.any(Object),
            descricao: expect.any(Object),
          }),
        );
      });
    });

    describe('getNivelDeEscolaridade', () => {
      it('should return NewNivelDeEscolaridade for default NivelDeEscolaridade initial value', () => {
        const formGroup = service.createNivelDeEscolaridadeFormGroup(sampleWithNewData);

        const nivelDeEscolaridade = service.getNivelDeEscolaridade(formGroup);

        expect(nivelDeEscolaridade).toMatchObject(sampleWithNewData);
      });

      it('should return NewNivelDeEscolaridade for empty NivelDeEscolaridade initial value', () => {
        const formGroup = service.createNivelDeEscolaridadeFormGroup();

        const nivelDeEscolaridade = service.getNivelDeEscolaridade(formGroup);

        expect(nivelDeEscolaridade).toMatchObject({});
      });

      it('should return INivelDeEscolaridade', () => {
        const formGroup = service.createNivelDeEscolaridadeFormGroup(sampleWithRequiredData);

        const nivelDeEscolaridade = service.getNivelDeEscolaridade(formGroup);

        expect(nivelDeEscolaridade).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing INivelDeEscolaridade should not enable id FormControl', () => {
        const formGroup = service.createNivelDeEscolaridadeFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewNivelDeEscolaridade should disable id FormControl', () => {
        const formGroup = service.createNivelDeEscolaridadeFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
