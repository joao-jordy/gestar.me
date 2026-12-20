import { beforeEach, describe, expect, it, vi } from 'vitest';
import { HttpResponse } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';

import { provideTranslateService } from '@ngx-translate/core';
import { Subject, from, of } from 'rxjs';

import { IEspecialidadeMedica } from 'app/entities/especialidade-medica/especialidade-medica.model';
import { EspecialidadeMedicaService } from 'app/entities/especialidade-medica/service/especialidade-medica.service';
import { IMedico } from '../medico.model';
import { MedicoService } from '../service/medico.service';

import { MedicoFormService } from './medico-form.service';
import { MedicoUpdate } from './medico-update';

describe('Medico Management Update Component', () => {
  let comp: MedicoUpdate;
  let fixture: ComponentFixture<MedicoUpdate>;
  let activatedRoute: ActivatedRoute;
  let medicoFormService: MedicoFormService;
  let medicoService: MedicoService;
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

    fixture = TestBed.createComponent(MedicoUpdate);
    activatedRoute = TestBed.inject(ActivatedRoute);
    medicoFormService = TestBed.inject(MedicoFormService);
    medicoService = TestBed.inject(MedicoService);
    especialidadeMedicaService = TestBed.inject(EspecialidadeMedicaService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('should call EspecialidadeMedica query and add missing value', () => {
      const medico: IMedico = { id: 19813 };
      const especialidadeMedica: IEspecialidadeMedica = { id: 27715 };
      medico.especialidadeMedica = especialidadeMedica;

      const especialidadeMedicaCollection: IEspecialidadeMedica[] = [{ id: 27715 }];
      vi.spyOn(especialidadeMedicaService, 'query').mockReturnValue(of(new HttpResponse({ body: especialidadeMedicaCollection })));
      const additionalEspecialidadeMedicas = [especialidadeMedica];
      const expectedCollection: IEspecialidadeMedica[] = [...additionalEspecialidadeMedicas, ...especialidadeMedicaCollection];
      vi.spyOn(especialidadeMedicaService, 'addEspecialidadeMedicaToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ medico });
      comp.ngOnInit();

      expect(especialidadeMedicaService.query).toHaveBeenCalled();
      expect(especialidadeMedicaService.addEspecialidadeMedicaToCollectionIfMissing).toHaveBeenCalledWith(
        especialidadeMedicaCollection,
        ...additionalEspecialidadeMedicas.map(i => expect.objectContaining(i) as typeof i),
      );
      expect(comp.especialidadeMedicasSharedCollection()).toEqual(expectedCollection);
    });

    it('should update editForm', () => {
      const medico: IMedico = { id: 19813 };
      const especialidadeMedica: IEspecialidadeMedica = { id: 27715 };
      medico.especialidadeMedica = especialidadeMedica;

      activatedRoute.data = of({ medico });
      comp.ngOnInit();

      expect(comp.especialidadeMedicasSharedCollection()).toContainEqual(especialidadeMedica);
      expect(comp.medico).toEqual(medico);
    });
  });

  describe('save', () => {
    it('should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<IMedico>();
      const medico = { id: 8043 };
      vi.spyOn(medicoFormService, 'getMedico').mockReturnValue(medico);
      vi.spyOn(medicoService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ medico });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(medico);
      saveSubject.complete();

      // THEN
      expect(medicoFormService.getMedico).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(medicoService.update).toHaveBeenCalledWith(expect.objectContaining(medico));
      expect(comp.isSaving()).toEqual(false);
    });

    it('should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<IMedico>();
      const medico = { id: 8043 };
      vi.spyOn(medicoFormService, 'getMedico').mockReturnValue({ id: null });
      vi.spyOn(medicoService, 'create').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ medico: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(medico);
      saveSubject.complete();

      // THEN
      expect(medicoFormService.getMedico).toHaveBeenCalled();
      expect(medicoService.create).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<IMedico>();
      const medico = { id: 8043 };
      vi.spyOn(medicoService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ medico });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(medicoService.update).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });

  describe('Compare relationships', () => {
    describe('compareEspecialidadeMedica', () => {
      it('should forward to especialidadeMedicaService', () => {
        const entity = { id: 27715 };
        const entity2 = { id: 9037 };
        vi.spyOn(especialidadeMedicaService, 'compareEspecialidadeMedica');
        comp.compareEspecialidadeMedica(entity, entity2);
        expect(especialidadeMedicaService.compareEspecialidadeMedica).toHaveBeenCalledWith(entity, entity2);
      });
    });
  });
});
