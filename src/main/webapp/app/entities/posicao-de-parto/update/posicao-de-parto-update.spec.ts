import { beforeEach, describe, expect, it, vi } from 'vitest';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';

import { provideTranslateService } from '@ngx-translate/core';
import { Subject, from, of } from 'rxjs';

import { IPosicaoDeParto } from '../posicao-de-parto.model';
import { PosicaoDePartoService } from '../service/posicao-de-parto.service';

import { PosicaoDePartoFormService } from './posicao-de-parto-form.service';
import { PosicaoDePartoUpdate } from './posicao-de-parto-update';

describe('PosicaoDeParto Management Update Component', () => {
  let comp: PosicaoDePartoUpdate;
  let fixture: ComponentFixture<PosicaoDePartoUpdate>;
  let activatedRoute: ActivatedRoute;
  let posicaoDePartoFormService: PosicaoDePartoFormService;
  let posicaoDePartoService: PosicaoDePartoService;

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

    fixture = TestBed.createComponent(PosicaoDePartoUpdate);
    activatedRoute = TestBed.inject(ActivatedRoute);
    posicaoDePartoFormService = TestBed.inject(PosicaoDePartoFormService);
    posicaoDePartoService = TestBed.inject(PosicaoDePartoService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('should update editForm', () => {
      const posicaoDeParto: IPosicaoDeParto = { id: 18549 };

      activatedRoute.data = of({ posicaoDeParto });
      comp.ngOnInit();

      expect(comp.posicaoDeParto).toEqual(posicaoDeParto);
    });
  });

  describe('save', () => {
    it('should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<IPosicaoDeParto>();
      const posicaoDeParto = { id: 20996 };
      vi.spyOn(posicaoDePartoFormService, 'getPosicaoDeParto').mockReturnValue(posicaoDeParto);
      vi.spyOn(posicaoDePartoService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ posicaoDeParto });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(posicaoDeParto);
      saveSubject.complete();

      // THEN
      expect(posicaoDePartoFormService.getPosicaoDeParto).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(posicaoDePartoService.update).toHaveBeenCalledWith(expect.objectContaining(posicaoDeParto));
      expect(comp.isSaving()).toEqual(false);
    });

    it('should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<IPosicaoDeParto>();
      const posicaoDeParto = { id: 20996 };
      vi.spyOn(posicaoDePartoFormService, 'getPosicaoDeParto').mockReturnValue({ id: null });
      vi.spyOn(posicaoDePartoService, 'create').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ posicaoDeParto: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(posicaoDeParto);
      saveSubject.complete();

      // THEN
      expect(posicaoDePartoFormService.getPosicaoDeParto).toHaveBeenCalled();
      expect(posicaoDePartoService.create).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<IPosicaoDeParto>();
      const posicaoDeParto = { id: 20996 };
      vi.spyOn(posicaoDePartoService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ posicaoDeParto });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(posicaoDePartoService.update).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });
});
