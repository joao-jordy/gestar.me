import { beforeEach, describe, expect, it, vi } from 'vitest';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';

import { provideTranslateService } from '@ngx-translate/core';
import { Subject, from, of } from 'rxjs';

import { IOcupacao } from '../ocupacao.model';
import { OcupacaoService } from '../service/ocupacao.service';

import { OcupacaoFormService } from './ocupacao-form.service';
import { OcupacaoUpdate } from './ocupacao-update';

describe('Ocupacao Management Update Component', () => {
  let comp: OcupacaoUpdate;
  let fixture: ComponentFixture<OcupacaoUpdate>;
  let activatedRoute: ActivatedRoute;
  let ocupacaoFormService: OcupacaoFormService;
  let ocupacaoService: OcupacaoService;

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

    fixture = TestBed.createComponent(OcupacaoUpdate);
    activatedRoute = TestBed.inject(ActivatedRoute);
    ocupacaoFormService = TestBed.inject(OcupacaoFormService);
    ocupacaoService = TestBed.inject(OcupacaoService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('should update editForm', () => {
      const ocupacao: IOcupacao = { id: 19186 };

      activatedRoute.data = of({ ocupacao });
      comp.ngOnInit();

      expect(comp.ocupacao).toEqual(ocupacao);
    });
  });

  describe('save', () => {
    it('should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<IOcupacao>();
      const ocupacao = { id: 28162 };
      vi.spyOn(ocupacaoFormService, 'getOcupacao').mockReturnValue(ocupacao);
      vi.spyOn(ocupacaoService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ ocupacao });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(ocupacao);
      saveSubject.complete();

      // THEN
      expect(ocupacaoFormService.getOcupacao).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(ocupacaoService.update).toHaveBeenCalledWith(expect.objectContaining(ocupacao));
      expect(comp.isSaving()).toEqual(false);
    });

    it('should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<IOcupacao>();
      const ocupacao = { id: 28162 };
      vi.spyOn(ocupacaoFormService, 'getOcupacao').mockReturnValue({ id: null });
      vi.spyOn(ocupacaoService, 'create').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ ocupacao: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(ocupacao);
      saveSubject.complete();

      // THEN
      expect(ocupacaoFormService.getOcupacao).toHaveBeenCalled();
      expect(ocupacaoService.create).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<IOcupacao>();
      const ocupacao = { id: 28162 };
      vi.spyOn(ocupacaoService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ ocupacao });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(ocupacaoService.update).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });
});
