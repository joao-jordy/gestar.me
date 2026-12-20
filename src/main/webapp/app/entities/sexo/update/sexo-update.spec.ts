import { beforeEach, describe, expect, it, vi } from 'vitest';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';

import { provideTranslateService } from '@ngx-translate/core';
import { Subject, from, of } from 'rxjs';

import { SexoService } from '../service/sexo.service';
import { ISexo } from '../sexo.model';

import { SexoFormService } from './sexo-form.service';
import { SexoUpdate } from './sexo-update';

describe('Sexo Management Update Component', () => {
  let comp: SexoUpdate;
  let fixture: ComponentFixture<SexoUpdate>;
  let activatedRoute: ActivatedRoute;
  let sexoFormService: SexoFormService;
  let sexoService: SexoService;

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

    fixture = TestBed.createComponent(SexoUpdate);
    activatedRoute = TestBed.inject(ActivatedRoute);
    sexoFormService = TestBed.inject(SexoFormService);
    sexoService = TestBed.inject(SexoService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('should update editForm', () => {
      const sexo: ISexo = { id: 16622 };

      activatedRoute.data = of({ sexo });
      comp.ngOnInit();

      expect(comp.sexo).toEqual(sexo);
    });
  });

  describe('save', () => {
    it('should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<ISexo>();
      const sexo = { id: 22712 };
      vi.spyOn(sexoFormService, 'getSexo').mockReturnValue(sexo);
      vi.spyOn(sexoService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ sexo });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(sexo);
      saveSubject.complete();

      // THEN
      expect(sexoFormService.getSexo).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(sexoService.update).toHaveBeenCalledWith(expect.objectContaining(sexo));
      expect(comp.isSaving()).toEqual(false);
    });

    it('should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<ISexo>();
      const sexo = { id: 22712 };
      vi.spyOn(sexoFormService, 'getSexo').mockReturnValue({ id: null });
      vi.spyOn(sexoService, 'create').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ sexo: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(sexo);
      saveSubject.complete();

      // THEN
      expect(sexoFormService.getSexo).toHaveBeenCalled();
      expect(sexoService.create).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<ISexo>();
      const sexo = { id: 22712 };
      vi.spyOn(sexoService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ sexo });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(sexoService.update).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });
});
