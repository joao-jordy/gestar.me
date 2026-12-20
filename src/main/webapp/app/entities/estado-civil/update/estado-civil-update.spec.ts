import { beforeEach, describe, expect, it, vi } from 'vitest';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';

import { provideTranslateService } from '@ngx-translate/core';
import { Subject, from, of } from 'rxjs';

import { IEstadoCivil } from '../estado-civil.model';
import { EstadoCivilService } from '../service/estado-civil.service';

import { EstadoCivilFormService } from './estado-civil-form.service';
import { EstadoCivilUpdate } from './estado-civil-update';

describe('EstadoCivil Management Update Component', () => {
  let comp: EstadoCivilUpdate;
  let fixture: ComponentFixture<EstadoCivilUpdate>;
  let activatedRoute: ActivatedRoute;
  let estadoCivilFormService: EstadoCivilFormService;
  let estadoCivilService: EstadoCivilService;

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

    fixture = TestBed.createComponent(EstadoCivilUpdate);
    activatedRoute = TestBed.inject(ActivatedRoute);
    estadoCivilFormService = TestBed.inject(EstadoCivilFormService);
    estadoCivilService = TestBed.inject(EstadoCivilService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('should update editForm', () => {
      const estadoCivil: IEstadoCivil = { id: 6149 };

      activatedRoute.data = of({ estadoCivil });
      comp.ngOnInit();

      expect(comp.estadoCivil).toEqual(estadoCivil);
    });
  });

  describe('save', () => {
    it('should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<IEstadoCivil>();
      const estadoCivil = { id: 13935 };
      vi.spyOn(estadoCivilFormService, 'getEstadoCivil').mockReturnValue(estadoCivil);
      vi.spyOn(estadoCivilService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ estadoCivil });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(estadoCivil);
      saveSubject.complete();

      // THEN
      expect(estadoCivilFormService.getEstadoCivil).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(estadoCivilService.update).toHaveBeenCalledWith(expect.objectContaining(estadoCivil));
      expect(comp.isSaving()).toEqual(false);
    });

    it('should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<IEstadoCivil>();
      const estadoCivil = { id: 13935 };
      vi.spyOn(estadoCivilFormService, 'getEstadoCivil').mockReturnValue({ id: null });
      vi.spyOn(estadoCivilService, 'create').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ estadoCivil: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(estadoCivil);
      saveSubject.complete();

      // THEN
      expect(estadoCivilFormService.getEstadoCivil).toHaveBeenCalled();
      expect(estadoCivilService.create).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<IEstadoCivil>();
      const estadoCivil = { id: 13935 };
      vi.spyOn(estadoCivilService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ estadoCivil });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(estadoCivilService.update).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });
});
