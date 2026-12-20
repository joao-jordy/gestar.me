import { beforeEach, describe, expect, it } from 'vitest';
import { TestBed } from '@angular/core/testing';

import { sampleWithNewData, sampleWithRequiredData } from '../registro-de-parto.test-samples';

import { RegistroDePartoFormService } from './registro-de-parto-form.service';

describe('RegistroDeParto Form Service', () => {
  let service: RegistroDePartoFormService;

  beforeEach(() => {
    service = TestBed.inject(RegistroDePartoFormService);
  });

  describe('Service methods', () => {
    describe('createRegistroDePartoFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createRegistroDePartoFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            dataDoParto: expect.any(Object),
            duracaoEmHoras: expect.any(Object),
            observacao: expect.any(Object),
            viaDePartoDesejada: expect.any(Object),
            viaDePartoRealizada: expect.any(Object),
            bebe: expect.any(Object),
            doula: expect.any(Object),
            obstetra: expect.any(Object),
            pediatra: expect.any(Object),
            hospital: expect.any(Object),
            posicaoDeParto: expect.any(Object),
            localDeNascimento: expect.any(Object),
            intercorrenciaDoPartos: expect.any(Object),
            indicacaoDeCesareas: expect.any(Object),
          }),
        );
      });

      it('passing IRegistroDeParto should create a new form with FormGroup', () => {
        const formGroup = service.createRegistroDePartoFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            dataDoParto: expect.any(Object),
            duracaoEmHoras: expect.any(Object),
            observacao: expect.any(Object),
            viaDePartoDesejada: expect.any(Object),
            viaDePartoRealizada: expect.any(Object),
            bebe: expect.any(Object),
            doula: expect.any(Object),
            obstetra: expect.any(Object),
            pediatra: expect.any(Object),
            hospital: expect.any(Object),
            posicaoDeParto: expect.any(Object),
            localDeNascimento: expect.any(Object),
            intercorrenciaDoPartos: expect.any(Object),
            indicacaoDeCesareas: expect.any(Object),
          }),
        );
      });
    });

    describe('getRegistroDeParto', () => {
      it('should return NewRegistroDeParto for default RegistroDeParto initial value', () => {
        const formGroup = service.createRegistroDePartoFormGroup(sampleWithNewData);

        const registroDeParto = service.getRegistroDeParto(formGroup);

        expect(registroDeParto).toMatchObject(sampleWithNewData);
      });

      it('should return NewRegistroDeParto for empty RegistroDeParto initial value', () => {
        const formGroup = service.createRegistroDePartoFormGroup();

        const registroDeParto = service.getRegistroDeParto(formGroup);

        expect(registroDeParto).toMatchObject({});
      });

      it('should return IRegistroDeParto', () => {
        const formGroup = service.createRegistroDePartoFormGroup(sampleWithRequiredData);

        const registroDeParto = service.getRegistroDeParto(formGroup);

        expect(registroDeParto).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing IRegistroDeParto should not enable id FormControl', () => {
        const formGroup = service.createRegistroDePartoFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewRegistroDeParto should disable id FormControl', () => {
        const formGroup = service.createRegistroDePartoFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
