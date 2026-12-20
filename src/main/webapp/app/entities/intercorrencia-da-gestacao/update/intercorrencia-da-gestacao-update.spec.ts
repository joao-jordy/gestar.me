import { beforeEach, describe, expect, it, vi } from 'vitest';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';

import { provideTranslateService } from '@ngx-translate/core';
import { Subject, from, of } from 'rxjs';

import { IIntercorrenciaDaGestacao } from '../intercorrencia-da-gestacao.model';
import { IntercorrenciaDaGestacaoService } from '../service/intercorrencia-da-gestacao.service';

import { IntercorrenciaDaGestacaoFormService } from './intercorrencia-da-gestacao-form.service';
import { IntercorrenciaDaGestacaoUpdate } from './intercorrencia-da-gestacao-update';

describe('IntercorrenciaDaGestacao Management Update Component', () => {
  let comp: IntercorrenciaDaGestacaoUpdate;
  let fixture: ComponentFixture<IntercorrenciaDaGestacaoUpdate>;
  let activatedRoute: ActivatedRoute;
  let intercorrenciaDaGestacaoFormService: IntercorrenciaDaGestacaoFormService;
  let intercorrenciaDaGestacaoService: IntercorrenciaDaGestacaoService;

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

    fixture = TestBed.createComponent(IntercorrenciaDaGestacaoUpdate);
    activatedRoute = TestBed.inject(ActivatedRoute);
    intercorrenciaDaGestacaoFormService = TestBed.inject(IntercorrenciaDaGestacaoFormService);
    intercorrenciaDaGestacaoService = TestBed.inject(IntercorrenciaDaGestacaoService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('should update editForm', () => {
      const intercorrenciaDaGestacao: IIntercorrenciaDaGestacao = { id: 2557 };

      activatedRoute.data = of({ intercorrenciaDaGestacao });
      comp.ngOnInit();

      expect(comp.intercorrenciaDaGestacao).toEqual(intercorrenciaDaGestacao);
    });
  });

  describe('save', () => {
    it('should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<IIntercorrenciaDaGestacao>();
      const intercorrenciaDaGestacao = { id: 21632 };
      vi.spyOn(intercorrenciaDaGestacaoFormService, 'getIntercorrenciaDaGestacao').mockReturnValue(intercorrenciaDaGestacao);
      vi.spyOn(intercorrenciaDaGestacaoService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ intercorrenciaDaGestacao });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(intercorrenciaDaGestacao);
      saveSubject.complete();

      // THEN
      expect(intercorrenciaDaGestacaoFormService.getIntercorrenciaDaGestacao).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(intercorrenciaDaGestacaoService.update).toHaveBeenCalledWith(expect.objectContaining(intercorrenciaDaGestacao));
      expect(comp.isSaving()).toEqual(false);
    });

    it('should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<IIntercorrenciaDaGestacao>();
      const intercorrenciaDaGestacao = { id: 21632 };
      vi.spyOn(intercorrenciaDaGestacaoFormService, 'getIntercorrenciaDaGestacao').mockReturnValue({ id: null });
      vi.spyOn(intercorrenciaDaGestacaoService, 'create').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ intercorrenciaDaGestacao: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(intercorrenciaDaGestacao);
      saveSubject.complete();

      // THEN
      expect(intercorrenciaDaGestacaoFormService.getIntercorrenciaDaGestacao).toHaveBeenCalled();
      expect(intercorrenciaDaGestacaoService.create).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<IIntercorrenciaDaGestacao>();
      const intercorrenciaDaGestacao = { id: 21632 };
      vi.spyOn(intercorrenciaDaGestacaoService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ intercorrenciaDaGestacao });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(intercorrenciaDaGestacaoService.update).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });
});
