import { beforeEach, describe, expect, it } from 'vitest';
import { TestBed } from '@angular/core/testing';

import { sampleWithNewData, sampleWithRequiredData } from '../bebe.test-samples';

import { BebeFormService } from './bebe-form.service';

describe('Bebe Form Service', () => {
  let service: BebeFormService;

  beforeEach(() => {
    service = TestBed.inject(BebeFormService);
  });

  describe('Service methods', () => {
    describe('createBebeFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createBebeFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            nome: expect.any(Object),
            idadeGestacionalEmSemanas: expect.any(Object),
            pesoEmGramas: expect.any(Object),
            alturaEmCentimetros: expect.any(Object),
            intervaloClampeamentoEmMinutos: expect.any(Object),
            apgar: expect.any(Object),
            capurroEmSemanas: expect.any(Object),
            observacao: expect.any(Object),
            gestante: expect.any(Object),
            gestacao: expect.any(Object),
            tipoSanguineo: expect.any(Object),
            sexo: expect.any(Object),
            aspectoDoRecemNascidos: expect.any(Object),
          }),
        );
      });

      it('passing IBebe should create a new form with FormGroup', () => {
        const formGroup = service.createBebeFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            nome: expect.any(Object),
            idadeGestacionalEmSemanas: expect.any(Object),
            pesoEmGramas: expect.any(Object),
            alturaEmCentimetros: expect.any(Object),
            intervaloClampeamentoEmMinutos: expect.any(Object),
            apgar: expect.any(Object),
            capurroEmSemanas: expect.any(Object),
            observacao: expect.any(Object),
            gestante: expect.any(Object),
            gestacao: expect.any(Object),
            tipoSanguineo: expect.any(Object),
            sexo: expect.any(Object),
            aspectoDoRecemNascidos: expect.any(Object),
          }),
        );
      });
    });

    describe('getBebe', () => {
      it('should return NewBebe for default Bebe initial value', () => {
        const formGroup = service.createBebeFormGroup(sampleWithNewData);

        const bebe = service.getBebe(formGroup);

        expect(bebe).toMatchObject(sampleWithNewData);
      });

      it('should return NewBebe for empty Bebe initial value', () => {
        const formGroup = service.createBebeFormGroup();

        const bebe = service.getBebe(formGroup);

        expect(bebe).toMatchObject({});
      });

      it('should return IBebe', () => {
        const formGroup = service.createBebeFormGroup(sampleWithRequiredData);

        const bebe = service.getBebe(formGroup);

        expect(bebe).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing IBebe should not enable id FormControl', () => {
        const formGroup = service.createBebeFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewBebe should disable id FormControl', () => {
        const formGroup = service.createBebeFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
