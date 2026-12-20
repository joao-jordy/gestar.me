import { beforeEach, describe, expect, it, vi } from 'vitest';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';

import { provideTranslateService } from '@ngx-translate/core';
import { Subject, from, of } from 'rxjs';

import { IProfissao } from '../profissao.model';
import { ProfissaoService } from '../service/profissao.service';

import { ProfissaoFormService } from './profissao-form.service';
import { ProfissaoUpdate } from './profissao-update';

describe('Profissao Management Update Component', () => {
  let comp: ProfissaoUpdate;
  let fixture: ComponentFixture<ProfissaoUpdate>;
  let activatedRoute: ActivatedRoute;
  let profissaoFormService: ProfissaoFormService;
  let profissaoService: ProfissaoService;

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

    fixture = TestBed.createComponent(ProfissaoUpdate);
    activatedRoute = TestBed.inject(ActivatedRoute);
    profissaoFormService = TestBed.inject(ProfissaoFormService);
    profissaoService = TestBed.inject(ProfissaoService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('should update editForm', () => {
      const profissao: IProfissao = { id: 1905 };

      activatedRoute.data = of({ profissao });
      comp.ngOnInit();

      expect(comp.profissao).toEqual(profissao);
    });
  });

  describe('save', () => {
    it('should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<IProfissao>();
      const profissao = { id: 7724 };
      vi.spyOn(profissaoFormService, 'getProfissao').mockReturnValue(profissao);
      vi.spyOn(profissaoService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ profissao });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(profissao);
      saveSubject.complete();

      // THEN
      expect(profissaoFormService.getProfissao).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(profissaoService.update).toHaveBeenCalledWith(expect.objectContaining(profissao));
      expect(comp.isSaving()).toEqual(false);
    });

    it('should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<IProfissao>();
      const profissao = { id: 7724 };
      vi.spyOn(profissaoFormService, 'getProfissao').mockReturnValue({ id: null });
      vi.spyOn(profissaoService, 'create').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ profissao: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(profissao);
      saveSubject.complete();

      // THEN
      expect(profissaoFormService.getProfissao).toHaveBeenCalled();
      expect(profissaoService.create).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<IProfissao>();
      const profissao = { id: 7724 };
      vi.spyOn(profissaoService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ profissao });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(profissaoService.update).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });
});
