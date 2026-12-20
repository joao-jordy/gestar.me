import { beforeEach, describe, expect, it, vi } from 'vitest';
import { HttpResponse } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';

import { provideTranslateService } from '@ngx-translate/core';
import { Subject, from, of } from 'rxjs';

import { IGestante } from 'app/entities/gestante/gestante.model';
import { GestanteService } from 'app/entities/gestante/service/gestante.service';
import { IGestacao } from '../gestacao.model';
import { GestacaoService } from '../service/gestacao.service';

import { GestacaoFormService } from './gestacao-form.service';
import { GestacaoUpdate } from './gestacao-update';

describe('Gestacao Management Update Component', () => {
  let comp: GestacaoUpdate;
  let fixture: ComponentFixture<GestacaoUpdate>;
  let activatedRoute: ActivatedRoute;
  let gestacaoFormService: GestacaoFormService;
  let gestacaoService: GestacaoService;
  let gestanteService: GestanteService;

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

    fixture = TestBed.createComponent(GestacaoUpdate);
    activatedRoute = TestBed.inject(ActivatedRoute);
    gestacaoFormService = TestBed.inject(GestacaoFormService);
    gestacaoService = TestBed.inject(GestacaoService);
    gestanteService = TestBed.inject(GestanteService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('should call gestante query and add missing value', () => {
      const gestacao: IGestacao = { id: 7782 };
      const gestante: IGestante = { id: 1203 };
      gestacao.gestante = gestante;

      const gestanteCollection: IGestante[] = [{ id: 1203 }];
      vi.spyOn(gestanteService, 'query').mockReturnValue(of(new HttpResponse({ body: gestanteCollection })));
      const expectedCollection: IGestante[] = [gestante, ...gestanteCollection];
      vi.spyOn(gestanteService, 'addGestanteToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ gestacao });
      comp.ngOnInit();

      expect(gestanteService.query).toHaveBeenCalled();
      expect(gestanteService.addGestanteToCollectionIfMissing).toHaveBeenCalledWith(gestanteCollection, gestante);
      expect(comp.gestantesCollection()).toEqual(expectedCollection);
    });

    it('should update editForm', () => {
      const gestacao: IGestacao = { id: 7782 };
      const gestante: IGestante = { id: 1203 };
      gestacao.gestante = gestante;

      activatedRoute.data = of({ gestacao });
      comp.ngOnInit();

      expect(comp.gestantesCollection()).toContainEqual(gestante);
      expect(comp.gestacao).toEqual(gestacao);
    });
  });

  describe('save', () => {
    it('should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<IGestacao>();
      const gestacao = { id: 8948 };
      vi.spyOn(gestacaoFormService, 'getGestacao').mockReturnValue(gestacao);
      vi.spyOn(gestacaoService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ gestacao });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(gestacao);
      saveSubject.complete();

      // THEN
      expect(gestacaoFormService.getGestacao).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(gestacaoService.update).toHaveBeenCalledWith(expect.objectContaining(gestacao));
      expect(comp.isSaving()).toEqual(false);
    });

    it('should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<IGestacao>();
      const gestacao = { id: 8948 };
      vi.spyOn(gestacaoFormService, 'getGestacao').mockReturnValue({ id: null });
      vi.spyOn(gestacaoService, 'create').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ gestacao: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(gestacao);
      saveSubject.complete();

      // THEN
      expect(gestacaoFormService.getGestacao).toHaveBeenCalled();
      expect(gestacaoService.create).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<IGestacao>();
      const gestacao = { id: 8948 };
      vi.spyOn(gestacaoService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ gestacao });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(gestacaoService.update).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });

  describe('Compare relationships', () => {
    describe('compareGestante', () => {
      it('should forward to gestanteService', () => {
        const entity = { id: 1203 };
        const entity2 = { id: 15972 };
        vi.spyOn(gestanteService, 'compareGestante');
        comp.compareGestante(entity, entity2);
        expect(gestanteService.compareGestante).toHaveBeenCalledWith(entity, entity2);
      });
    });
  });
});
