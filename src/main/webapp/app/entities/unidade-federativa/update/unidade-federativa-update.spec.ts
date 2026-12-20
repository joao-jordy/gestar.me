import { beforeEach, describe, expect, it, vi } from 'vitest';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';

import { provideTranslateService } from '@ngx-translate/core';
import { Subject, from, of } from 'rxjs';

import { UnidadeFederativaService } from '../service/unidade-federativa.service';
import { IUnidadeFederativa } from '../unidade-federativa.model';

import { UnidadeFederativaFormService } from './unidade-federativa-form.service';
import { UnidadeFederativaUpdate } from './unidade-federativa-update';

describe('UnidadeFederativa Management Update Component', () => {
  let comp: UnidadeFederativaUpdate;
  let fixture: ComponentFixture<UnidadeFederativaUpdate>;
  let activatedRoute: ActivatedRoute;
  let unidadeFederativaFormService: UnidadeFederativaFormService;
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

    fixture = TestBed.createComponent(UnidadeFederativaUpdate);
    activatedRoute = TestBed.inject(ActivatedRoute);
    unidadeFederativaFormService = TestBed.inject(UnidadeFederativaFormService);
    unidadeFederativaService = TestBed.inject(UnidadeFederativaService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('should update editForm', () => {
      const unidadeFederativa: IUnidadeFederativa = { id: 17677 };

      activatedRoute.data = of({ unidadeFederativa });
      comp.ngOnInit();

      expect(comp.unidadeFederativa).toEqual(unidadeFederativa);
    });
  });

  describe('save', () => {
    it('should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<IUnidadeFederativa>();
      const unidadeFederativa = { id: 6530 };
      vi.spyOn(unidadeFederativaFormService, 'getUnidadeFederativa').mockReturnValue(unidadeFederativa);
      vi.spyOn(unidadeFederativaService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ unidadeFederativa });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(unidadeFederativa);
      saveSubject.complete();

      // THEN
      expect(unidadeFederativaFormService.getUnidadeFederativa).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(unidadeFederativaService.update).toHaveBeenCalledWith(expect.objectContaining(unidadeFederativa));
      expect(comp.isSaving()).toEqual(false);
    });

    it('should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<IUnidadeFederativa>();
      const unidadeFederativa = { id: 6530 };
      vi.spyOn(unidadeFederativaFormService, 'getUnidadeFederativa').mockReturnValue({ id: null });
      vi.spyOn(unidadeFederativaService, 'create').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ unidadeFederativa: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(unidadeFederativa);
      saveSubject.complete();

      // THEN
      expect(unidadeFederativaFormService.getUnidadeFederativa).toHaveBeenCalled();
      expect(unidadeFederativaService.create).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<IUnidadeFederativa>();
      const unidadeFederativa = { id: 6530 };
      vi.spyOn(unidadeFederativaService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ unidadeFederativa });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(unidadeFederativaService.update).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });
});
