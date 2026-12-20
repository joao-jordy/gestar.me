import { beforeEach, describe, expect, it, vi } from 'vitest';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';

import { provideTranslateService } from '@ngx-translate/core';
import { Subject, from, of } from 'rxjs';

import { IPlanoDeSaude } from '../plano-de-saude.model';
import { PlanoDeSaudeService } from '../service/plano-de-saude.service';

import { PlanoDeSaudeFormService } from './plano-de-saude-form.service';
import { PlanoDeSaudeUpdate } from './plano-de-saude-update';

describe('PlanoDeSaude Management Update Component', () => {
  let comp: PlanoDeSaudeUpdate;
  let fixture: ComponentFixture<PlanoDeSaudeUpdate>;
  let activatedRoute: ActivatedRoute;
  let planoDeSaudeFormService: PlanoDeSaudeFormService;
  let planoDeSaudeService: PlanoDeSaudeService;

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

    fixture = TestBed.createComponent(PlanoDeSaudeUpdate);
    activatedRoute = TestBed.inject(ActivatedRoute);
    planoDeSaudeFormService = TestBed.inject(PlanoDeSaudeFormService);
    planoDeSaudeService = TestBed.inject(PlanoDeSaudeService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('should update editForm', () => {
      const planoDeSaude: IPlanoDeSaude = { id: 31728 };

      activatedRoute.data = of({ planoDeSaude });
      comp.ngOnInit();

      expect(comp.planoDeSaude).toEqual(planoDeSaude);
    });
  });

  describe('save', () => {
    it('should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<IPlanoDeSaude>();
      const planoDeSaude = { id: 22315 };
      vi.spyOn(planoDeSaudeFormService, 'getPlanoDeSaude').mockReturnValue(planoDeSaude);
      vi.spyOn(planoDeSaudeService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ planoDeSaude });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(planoDeSaude);
      saveSubject.complete();

      // THEN
      expect(planoDeSaudeFormService.getPlanoDeSaude).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(planoDeSaudeService.update).toHaveBeenCalledWith(expect.objectContaining(planoDeSaude));
      expect(comp.isSaving()).toEqual(false);
    });

    it('should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<IPlanoDeSaude>();
      const planoDeSaude = { id: 22315 };
      vi.spyOn(planoDeSaudeFormService, 'getPlanoDeSaude').mockReturnValue({ id: null });
      vi.spyOn(planoDeSaudeService, 'create').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ planoDeSaude: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(planoDeSaude);
      saveSubject.complete();

      // THEN
      expect(planoDeSaudeFormService.getPlanoDeSaude).toHaveBeenCalled();
      expect(planoDeSaudeService.create).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<IPlanoDeSaude>();
      const planoDeSaude = { id: 22315 };
      vi.spyOn(planoDeSaudeService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ planoDeSaude });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(planoDeSaudeService.update).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });
});
