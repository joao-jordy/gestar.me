import { beforeEach, describe, expect, it } from 'vitest';
import { TestBed } from '@angular/core/testing';

import { sampleWithNewData, sampleWithRequiredData } from '../posicao-de-parto.test-samples';

import { PosicaoDePartoFormService } from './posicao-de-parto-form.service';

describe('PosicaoDeParto Form Service', () => {
  let service: PosicaoDePartoFormService;

  beforeEach(() => {
    service = TestBed.inject(PosicaoDePartoFormService);
  });

  describe('Service methods', () => {
    describe('createPosicaoDePartoFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createPosicaoDePartoFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            nome: expect.any(Object),
            descricao: expect.any(Object),
          }),
        );
      });

      it('passing IPosicaoDeParto should create a new form with FormGroup', () => {
        const formGroup = service.createPosicaoDePartoFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            nome: expect.any(Object),
            descricao: expect.any(Object),
          }),
        );
      });
    });

    describe('getPosicaoDeParto', () => {
      it('should return NewPosicaoDeParto for default PosicaoDeParto initial value', () => {
        const formGroup = service.createPosicaoDePartoFormGroup(sampleWithNewData);

        const posicaoDeParto = service.getPosicaoDeParto(formGroup);

        expect(posicaoDeParto).toMatchObject(sampleWithNewData);
      });

      it('should return NewPosicaoDeParto for empty PosicaoDeParto initial value', () => {
        const formGroup = service.createPosicaoDePartoFormGroup();

        const posicaoDeParto = service.getPosicaoDeParto(formGroup);

        expect(posicaoDeParto).toMatchObject({});
      });

      it('should return IPosicaoDeParto', () => {
        const formGroup = service.createPosicaoDePartoFormGroup(sampleWithRequiredData);

        const posicaoDeParto = service.getPosicaoDeParto(formGroup);

        expect(posicaoDeParto).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing IPosicaoDeParto should not enable id FormControl', () => {
        const formGroup = service.createPosicaoDePartoFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewPosicaoDeParto should disable id FormControl', () => {
        const formGroup = service.createPosicaoDePartoFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
