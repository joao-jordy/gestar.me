import { beforeEach, describe, expect, it, vi } from 'vitest';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';

import { provideTranslateService } from '@ngx-translate/core';
import { Subject, from, of } from 'rxjs';

import { INivelDeEscolaridade } from '../nivel-de-escolaridade.model';
import { NivelDeEscolaridadeService } from '../service/nivel-de-escolaridade.service';

import { NivelDeEscolaridadeFormService } from './nivel-de-escolaridade-form.service';
import { NivelDeEscolaridadeUpdate } from './nivel-de-escolaridade-update';

describe('NivelDeEscolaridade Management Update Component', () => {
  let comp: NivelDeEscolaridadeUpdate;
  let fixture: ComponentFixture<NivelDeEscolaridadeUpdate>;
  let activatedRoute: ActivatedRoute;
  let nivelDeEscolaridadeFormService: NivelDeEscolaridadeFormService;
  let nivelDeEscolaridadeService: NivelDeEscolaridadeService;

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

    fixture = TestBed.createComponent(NivelDeEscolaridadeUpdate);
    activatedRoute = TestBed.inject(ActivatedRoute);
    nivelDeEscolaridadeFormService = TestBed.inject(NivelDeEscolaridadeFormService);
    nivelDeEscolaridadeService = TestBed.inject(NivelDeEscolaridadeService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('should update editForm', () => {
      const nivelDeEscolaridade: INivelDeEscolaridade = { id: 10382 };

      activatedRoute.data = of({ nivelDeEscolaridade });
      comp.ngOnInit();

      expect(comp.nivelDeEscolaridade).toEqual(nivelDeEscolaridade);
    });
  });

  describe('save', () => {
    it('should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<INivelDeEscolaridade>();
      const nivelDeEscolaridade = { id: 15347 };
      vi.spyOn(nivelDeEscolaridadeFormService, 'getNivelDeEscolaridade').mockReturnValue(nivelDeEscolaridade);
      vi.spyOn(nivelDeEscolaridadeService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ nivelDeEscolaridade });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(nivelDeEscolaridade);
      saveSubject.complete();

      // THEN
      expect(nivelDeEscolaridadeFormService.getNivelDeEscolaridade).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(nivelDeEscolaridadeService.update).toHaveBeenCalledWith(expect.objectContaining(nivelDeEscolaridade));
      expect(comp.isSaving()).toEqual(false);
    });

    it('should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<INivelDeEscolaridade>();
      const nivelDeEscolaridade = { id: 15347 };
      vi.spyOn(nivelDeEscolaridadeFormService, 'getNivelDeEscolaridade').mockReturnValue({ id: null });
      vi.spyOn(nivelDeEscolaridadeService, 'create').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ nivelDeEscolaridade: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(nivelDeEscolaridade);
      saveSubject.complete();

      // THEN
      expect(nivelDeEscolaridadeFormService.getNivelDeEscolaridade).toHaveBeenCalled();
      expect(nivelDeEscolaridadeService.create).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<INivelDeEscolaridade>();
      const nivelDeEscolaridade = { id: 15347 };
      vi.spyOn(nivelDeEscolaridadeService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ nivelDeEscolaridade });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(nivelDeEscolaridadeService.update).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });
});
