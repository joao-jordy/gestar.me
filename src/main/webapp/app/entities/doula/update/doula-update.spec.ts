import { beforeEach, describe, expect, it, vi } from 'vitest';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';

import { provideTranslateService } from '@ngx-translate/core';
import { Subject, from, of } from 'rxjs';

import { IDoula } from '../doula.model';
import { DoulaService } from '../service/doula.service';

import { DoulaFormService } from './doula-form.service';
import { DoulaUpdate } from './doula-update';

describe('Doula Management Update Component', () => {
  let comp: DoulaUpdate;
  let fixture: ComponentFixture<DoulaUpdate>;
  let activatedRoute: ActivatedRoute;
  let doulaFormService: DoulaFormService;
  let doulaService: DoulaService;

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

    fixture = TestBed.createComponent(DoulaUpdate);
    activatedRoute = TestBed.inject(ActivatedRoute);
    doulaFormService = TestBed.inject(DoulaFormService);
    doulaService = TestBed.inject(DoulaService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('should update editForm', () => {
      const doula: IDoula = { id: 4238 };

      activatedRoute.data = of({ doula });
      comp.ngOnInit();

      expect(comp.doula).toEqual(doula);
    });
  });

  describe('save', () => {
    it('should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<IDoula>();
      const doula = { id: 359 };
      vi.spyOn(doulaFormService, 'getDoula').mockReturnValue(doula);
      vi.spyOn(doulaService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ doula });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(doula);
      saveSubject.complete();

      // THEN
      expect(doulaFormService.getDoula).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(doulaService.update).toHaveBeenCalledWith(expect.objectContaining(doula));
      expect(comp.isSaving()).toEqual(false);
    });

    it('should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<IDoula>();
      const doula = { id: 359 };
      vi.spyOn(doulaFormService, 'getDoula').mockReturnValue({ id: null });
      vi.spyOn(doulaService, 'create').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ doula: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(doula);
      saveSubject.complete();

      // THEN
      expect(doulaFormService.getDoula).toHaveBeenCalled();
      expect(doulaService.create).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<IDoula>();
      const doula = { id: 359 };
      vi.spyOn(doulaService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ doula });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(doulaService.update).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });
});
