import { beforeEach, describe, expect, it, vi } from 'vitest';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';

import { provideTranslateService } from '@ngx-translate/core';
import { Subject, from, of } from 'rxjs';

import { ILocalDeNascimento } from '../local-de-nascimento.model';
import { LocalDeNascimentoService } from '../service/local-de-nascimento.service';

import { LocalDeNascimentoFormService } from './local-de-nascimento-form.service';
import { LocalDeNascimentoUpdate } from './local-de-nascimento-update';

describe('LocalDeNascimento Management Update Component', () => {
  let comp: LocalDeNascimentoUpdate;
  let fixture: ComponentFixture<LocalDeNascimentoUpdate>;
  let activatedRoute: ActivatedRoute;
  let localDeNascimentoFormService: LocalDeNascimentoFormService;
  let localDeNascimentoService: LocalDeNascimentoService;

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

    fixture = TestBed.createComponent(LocalDeNascimentoUpdate);
    activatedRoute = TestBed.inject(ActivatedRoute);
    localDeNascimentoFormService = TestBed.inject(LocalDeNascimentoFormService);
    localDeNascimentoService = TestBed.inject(LocalDeNascimentoService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('should update editForm', () => {
      const localDeNascimento: ILocalDeNascimento = { id: 4712 };

      activatedRoute.data = of({ localDeNascimento });
      comp.ngOnInit();

      expect(comp.localDeNascimento).toEqual(localDeNascimento);
    });
  });

  describe('save', () => {
    it('should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<ILocalDeNascimento>();
      const localDeNascimento = { id: 12043 };
      vi.spyOn(localDeNascimentoFormService, 'getLocalDeNascimento').mockReturnValue(localDeNascimento);
      vi.spyOn(localDeNascimentoService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ localDeNascimento });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(localDeNascimento);
      saveSubject.complete();

      // THEN
      expect(localDeNascimentoFormService.getLocalDeNascimento).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(localDeNascimentoService.update).toHaveBeenCalledWith(expect.objectContaining(localDeNascimento));
      expect(comp.isSaving()).toEqual(false);
    });

    it('should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<ILocalDeNascimento>();
      const localDeNascimento = { id: 12043 };
      vi.spyOn(localDeNascimentoFormService, 'getLocalDeNascimento').mockReturnValue({ id: null });
      vi.spyOn(localDeNascimentoService, 'create').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ localDeNascimento: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(localDeNascimento);
      saveSubject.complete();

      // THEN
      expect(localDeNascimentoFormService.getLocalDeNascimento).toHaveBeenCalled();
      expect(localDeNascimentoService.create).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<ILocalDeNascimento>();
      const localDeNascimento = { id: 12043 };
      vi.spyOn(localDeNascimentoService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ localDeNascimento });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(localDeNascimentoService.update).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });
});
