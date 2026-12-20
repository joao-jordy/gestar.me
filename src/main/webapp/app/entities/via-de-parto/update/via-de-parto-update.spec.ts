import { beforeEach, describe, expect, it, vi } from 'vitest';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';

import { provideTranslateService } from '@ngx-translate/core';
import { Subject, from, of } from 'rxjs';

import { ViaDePartoService } from '../service/via-de-parto.service';
import { IViaDeParto } from '../via-de-parto.model';

import { ViaDePartoFormService } from './via-de-parto-form.service';
import { ViaDePartoUpdate } from './via-de-parto-update';

describe('ViaDeParto Management Update Component', () => {
  let comp: ViaDePartoUpdate;
  let fixture: ComponentFixture<ViaDePartoUpdate>;
  let activatedRoute: ActivatedRoute;
  let viaDePartoFormService: ViaDePartoFormService;
  let viaDePartoService: ViaDePartoService;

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

    fixture = TestBed.createComponent(ViaDePartoUpdate);
    activatedRoute = TestBed.inject(ActivatedRoute);
    viaDePartoFormService = TestBed.inject(ViaDePartoFormService);
    viaDePartoService = TestBed.inject(ViaDePartoService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('should update editForm', () => {
      const viaDeParto: IViaDeParto = { id: 22253 };

      activatedRoute.data = of({ viaDeParto });
      comp.ngOnInit();

      expect(comp.viaDeParto).toEqual(viaDeParto);
    });
  });

  describe('save', () => {
    it('should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<IViaDeParto>();
      const viaDeParto = { id: 28887 };
      vi.spyOn(viaDePartoFormService, 'getViaDeParto').mockReturnValue(viaDeParto);
      vi.spyOn(viaDePartoService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ viaDeParto });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(viaDeParto);
      saveSubject.complete();

      // THEN
      expect(viaDePartoFormService.getViaDeParto).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(viaDePartoService.update).toHaveBeenCalledWith(expect.objectContaining(viaDeParto));
      expect(comp.isSaving()).toEqual(false);
    });

    it('should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<IViaDeParto>();
      const viaDeParto = { id: 28887 };
      vi.spyOn(viaDePartoFormService, 'getViaDeParto').mockReturnValue({ id: null });
      vi.spyOn(viaDePartoService, 'create').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ viaDeParto: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(viaDeParto);
      saveSubject.complete();

      // THEN
      expect(viaDePartoFormService.getViaDeParto).toHaveBeenCalled();
      expect(viaDePartoService.create).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<IViaDeParto>();
      const viaDeParto = { id: 28887 };
      vi.spyOn(viaDePartoService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ viaDeParto });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(viaDePartoService.update).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });
});
