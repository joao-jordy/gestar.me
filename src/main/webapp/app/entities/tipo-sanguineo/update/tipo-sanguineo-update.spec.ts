import { beforeEach, describe, expect, it, vi } from 'vitest';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';

import { provideTranslateService } from '@ngx-translate/core';
import { Subject, from, of } from 'rxjs';

import { TipoSanguineoService } from '../service/tipo-sanguineo.service';
import { ITipoSanguineo } from '../tipo-sanguineo.model';

import { TipoSanguineoFormService } from './tipo-sanguineo-form.service';
import { TipoSanguineoUpdate } from './tipo-sanguineo-update';

describe('TipoSanguineo Management Update Component', () => {
  let comp: TipoSanguineoUpdate;
  let fixture: ComponentFixture<TipoSanguineoUpdate>;
  let activatedRoute: ActivatedRoute;
  let tipoSanguineoFormService: TipoSanguineoFormService;
  let tipoSanguineoService: TipoSanguineoService;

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

    fixture = TestBed.createComponent(TipoSanguineoUpdate);
    activatedRoute = TestBed.inject(ActivatedRoute);
    tipoSanguineoFormService = TestBed.inject(TipoSanguineoFormService);
    tipoSanguineoService = TestBed.inject(TipoSanguineoService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('should update editForm', () => {
      const tipoSanguineo: ITipoSanguineo = { id: 25156 };

      activatedRoute.data = of({ tipoSanguineo });
      comp.ngOnInit();

      expect(comp.tipoSanguineo).toEqual(tipoSanguineo);
    });
  });

  describe('save', () => {
    it('should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<ITipoSanguineo>();
      const tipoSanguineo = { id: 4799 };
      vi.spyOn(tipoSanguineoFormService, 'getTipoSanguineo').mockReturnValue(tipoSanguineo);
      vi.spyOn(tipoSanguineoService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ tipoSanguineo });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(tipoSanguineo);
      saveSubject.complete();

      // THEN
      expect(tipoSanguineoFormService.getTipoSanguineo).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(tipoSanguineoService.update).toHaveBeenCalledWith(expect.objectContaining(tipoSanguineo));
      expect(comp.isSaving()).toEqual(false);
    });

    it('should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<ITipoSanguineo>();
      const tipoSanguineo = { id: 4799 };
      vi.spyOn(tipoSanguineoFormService, 'getTipoSanguineo').mockReturnValue({ id: null });
      vi.spyOn(tipoSanguineoService, 'create').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ tipoSanguineo: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(tipoSanguineo);
      saveSubject.complete();

      // THEN
      expect(tipoSanguineoFormService.getTipoSanguineo).toHaveBeenCalled();
      expect(tipoSanguineoService.create).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<ITipoSanguineo>();
      const tipoSanguineo = { id: 4799 };
      vi.spyOn(tipoSanguineoService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ tipoSanguineo });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(tipoSanguineoService.update).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });
});
