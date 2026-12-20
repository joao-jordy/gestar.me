import { beforeEach, describe, expect, it, vi } from 'vitest';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';

import { provideTranslateService } from '@ngx-translate/core';
import { Subject, from, of } from 'rxjs';

import { IGrauDeParentesco } from '../grau-de-parentesco.model';
import { GrauDeParentescoService } from '../service/grau-de-parentesco.service';

import { GrauDeParentescoFormService } from './grau-de-parentesco-form.service';
import { GrauDeParentescoUpdate } from './grau-de-parentesco-update';

describe('GrauDeParentesco Management Update Component', () => {
  let comp: GrauDeParentescoUpdate;
  let fixture: ComponentFixture<GrauDeParentescoUpdate>;
  let activatedRoute: ActivatedRoute;
  let grauDeParentescoFormService: GrauDeParentescoFormService;
  let grauDeParentescoService: GrauDeParentescoService;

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

    fixture = TestBed.createComponent(GrauDeParentescoUpdate);
    activatedRoute = TestBed.inject(ActivatedRoute);
    grauDeParentescoFormService = TestBed.inject(GrauDeParentescoFormService);
    grauDeParentescoService = TestBed.inject(GrauDeParentescoService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('should update editForm', () => {
      const grauDeParentesco: IGrauDeParentesco = { id: 19912 };

      activatedRoute.data = of({ grauDeParentesco });
      comp.ngOnInit();

      expect(comp.grauDeParentesco).toEqual(grauDeParentesco);
    });
  });

  describe('save', () => {
    it('should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<IGrauDeParentesco>();
      const grauDeParentesco = { id: 19789 };
      vi.spyOn(grauDeParentescoFormService, 'getGrauDeParentesco').mockReturnValue(grauDeParentesco);
      vi.spyOn(grauDeParentescoService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ grauDeParentesco });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(grauDeParentesco);
      saveSubject.complete();

      // THEN
      expect(grauDeParentescoFormService.getGrauDeParentesco).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(grauDeParentescoService.update).toHaveBeenCalledWith(expect.objectContaining(grauDeParentesco));
      expect(comp.isSaving()).toEqual(false);
    });

    it('should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<IGrauDeParentesco>();
      const grauDeParentesco = { id: 19789 };
      vi.spyOn(grauDeParentescoFormService, 'getGrauDeParentesco').mockReturnValue({ id: null });
      vi.spyOn(grauDeParentescoService, 'create').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ grauDeParentesco: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(grauDeParentesco);
      saveSubject.complete();

      // THEN
      expect(grauDeParentescoFormService.getGrauDeParentesco).toHaveBeenCalled();
      expect(grauDeParentescoService.create).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<IGrauDeParentesco>();
      const grauDeParentesco = { id: 19789 };
      vi.spyOn(grauDeParentescoService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ grauDeParentesco });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(grauDeParentescoService.update).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });
});
