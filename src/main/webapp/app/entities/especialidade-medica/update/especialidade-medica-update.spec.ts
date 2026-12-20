import { beforeEach, describe, expect, it, vi } from 'vitest';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';

import { provideTranslateService } from '@ngx-translate/core';
import { Subject, from, of } from 'rxjs';

import { IEspecialidadeMedica } from '../especialidade-medica.model';
import { EspecialidadeMedicaService } from '../service/especialidade-medica.service';

import { EspecialidadeMedicaFormService } from './especialidade-medica-form.service';
import { EspecialidadeMedicaUpdate } from './especialidade-medica-update';

describe('EspecialidadeMedica Management Update Component', () => {
  let comp: EspecialidadeMedicaUpdate;
  let fixture: ComponentFixture<EspecialidadeMedicaUpdate>;
  let activatedRoute: ActivatedRoute;
  let especialidadeMedicaFormService: EspecialidadeMedicaFormService;
  let especialidadeMedicaService: EspecialidadeMedicaService;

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

    fixture = TestBed.createComponent(EspecialidadeMedicaUpdate);
    activatedRoute = TestBed.inject(ActivatedRoute);
    especialidadeMedicaFormService = TestBed.inject(EspecialidadeMedicaFormService);
    especialidadeMedicaService = TestBed.inject(EspecialidadeMedicaService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('should update editForm', () => {
      const especialidadeMedica: IEspecialidadeMedica = { id: 9037 };

      activatedRoute.data = of({ especialidadeMedica });
      comp.ngOnInit();

      expect(comp.especialidadeMedica).toEqual(especialidadeMedica);
    });
  });

  describe('save', () => {
    it('should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<IEspecialidadeMedica>();
      const especialidadeMedica = { id: 27715 };
      vi.spyOn(especialidadeMedicaFormService, 'getEspecialidadeMedica').mockReturnValue(especialidadeMedica);
      vi.spyOn(especialidadeMedicaService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ especialidadeMedica });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(especialidadeMedica);
      saveSubject.complete();

      // THEN
      expect(especialidadeMedicaFormService.getEspecialidadeMedica).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(especialidadeMedicaService.update).toHaveBeenCalledWith(expect.objectContaining(especialidadeMedica));
      expect(comp.isSaving()).toEqual(false);
    });

    it('should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<IEspecialidadeMedica>();
      const especialidadeMedica = { id: 27715 };
      vi.spyOn(especialidadeMedicaFormService, 'getEspecialidadeMedica').mockReturnValue({ id: null });
      vi.spyOn(especialidadeMedicaService, 'create').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ especialidadeMedica: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(especialidadeMedica);
      saveSubject.complete();

      // THEN
      expect(especialidadeMedicaFormService.getEspecialidadeMedica).toHaveBeenCalled();
      expect(especialidadeMedicaService.create).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<IEspecialidadeMedica>();
      const especialidadeMedica = { id: 27715 };
      vi.spyOn(especialidadeMedicaService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ especialidadeMedica });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(especialidadeMedicaService.update).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });
});
