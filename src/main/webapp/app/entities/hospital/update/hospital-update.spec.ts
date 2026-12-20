import { beforeEach, describe, expect, it, vi } from 'vitest';
import { HttpResponse } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';

import { provideTranslateService } from '@ngx-translate/core';
import { Subject, from, of } from 'rxjs';

import { UnidadeFederativaService } from 'app/entities/unidade-federativa/service/unidade-federativa.service';
import { IUnidadeFederativa } from 'app/entities/unidade-federativa/unidade-federativa.model';
import { IHospital } from '../hospital.model';
import { HospitalService } from '../service/hospital.service';

import { HospitalFormService } from './hospital-form.service';
import { HospitalUpdate } from './hospital-update';

describe('Hospital Management Update Component', () => {
  let comp: HospitalUpdate;
  let fixture: ComponentFixture<HospitalUpdate>;
  let activatedRoute: ActivatedRoute;
  let hospitalFormService: HospitalFormService;
  let hospitalService: HospitalService;
  let unidadeFederativaService: UnidadeFederativaService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideTranslateService(),
        provideHttpClientTesting(),
        {
          provide: ActivatedRoute,
          useValue: {
            params: from([{}]),
          },
        },
      ],
    });

    fixture = TestBed.createComponent(HospitalUpdate);
    activatedRoute = TestBed.inject(ActivatedRoute);
    hospitalFormService = TestBed.inject(HospitalFormService);
    hospitalService = TestBed.inject(HospitalService);
    unidadeFederativaService = TestBed.inject(UnidadeFederativaService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('should call UnidadeFederativa query and add missing value', () => {
      const hospital: IHospital = { id: 20600 };
      const unidadeFederativa: IUnidadeFederativa = { id: 6530 };
      hospital.unidadeFederativa = unidadeFederativa;

      const unidadeFederativaCollection: IUnidadeFederativa[] = [{ id: 6530 }];
      vi.spyOn(unidadeFederativaService, 'query').mockReturnValue(of(new HttpResponse({ body: unidadeFederativaCollection })));
      const additionalUnidadeFederativas = [unidadeFederativa];
      const expectedCollection: IUnidadeFederativa[] = [...additionalUnidadeFederativas, ...unidadeFederativaCollection];
      vi.spyOn(unidadeFederativaService, 'addUnidadeFederativaToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ hospital });
      comp.ngOnInit();

      expect(unidadeFederativaService.query).toHaveBeenCalled();
      expect(unidadeFederativaService.addUnidadeFederativaToCollectionIfMissing).toHaveBeenCalledWith(
        unidadeFederativaCollection,
        ...additionalUnidadeFederativas.map(i => expect.objectContaining(i) as typeof i),
      );
      expect(comp.unidadeFederativasSharedCollection()).toEqual(expectedCollection);
    });

    it('should update editForm', () => {
      const hospital: IHospital = { id: 20600 };
      const unidadeFederativa: IUnidadeFederativa = { id: 6530 };
      hospital.unidadeFederativa = unidadeFederativa;

      activatedRoute.data = of({ hospital });
      comp.ngOnInit();

      expect(comp.unidadeFederativasSharedCollection()).toContainEqual(unidadeFederativa);
      expect(comp.hospital).toEqual(hospital);
    });
  });

  describe('save', () => {
    it('should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<IHospital>();
      const hospital = { id: 23925 };
      vi.spyOn(hospitalFormService, 'getHospital').mockReturnValue(hospital);
      vi.spyOn(hospitalService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ hospital });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(hospital);
      saveSubject.complete();

      // THEN
      expect(hospitalFormService.getHospital).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(hospitalService.update).toHaveBeenCalledWith(expect.objectContaining(hospital));
      expect(comp.isSaving()).toEqual(false);
    });

    it('should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<IHospital>();
      const hospital = { id: 23925 };
      vi.spyOn(hospitalFormService, 'getHospital').mockReturnValue({ id: null });
      vi.spyOn(hospitalService, 'create').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ hospital: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(hospital);
      saveSubject.complete();

      // THEN
      expect(hospitalFormService.getHospital).toHaveBeenCalled();
      expect(hospitalService.create).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<IHospital>();
      const hospital = { id: 23925 };
      vi.spyOn(hospitalService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ hospital });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(hospitalService.update).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });

  describe('Compare relationships', () => {
    describe('compareUnidadeFederativa', () => {
      it('should forward to unidadeFederativaService', () => {
        const entity = { id: 6530 };
        const entity2 = { id: 17677 };
        vi.spyOn(unidadeFederativaService, 'compareUnidadeFederativa');
        comp.compareUnidadeFederativa(entity, entity2);
        expect(unidadeFederativaService.compareUnidadeFederativa).toHaveBeenCalledWith(entity, entity2);
      });
    });
  });
});
