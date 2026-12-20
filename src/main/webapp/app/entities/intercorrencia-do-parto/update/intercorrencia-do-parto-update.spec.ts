import { beforeEach, describe, expect, it, vi } from 'vitest';
import { HttpResponse } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';

import { provideTranslateService } from '@ngx-translate/core';
import { Subject, from, of } from 'rxjs';

import { IRegistroDeParto } from 'app/entities/registro-de-parto/registro-de-parto.model';
import { RegistroDePartoService } from 'app/entities/registro-de-parto/service/registro-de-parto.service';
import { IIntercorrenciaDoParto } from '../intercorrencia-do-parto.model';
import { IntercorrenciaDoPartoService } from '../service/intercorrencia-do-parto.service';

import { IntercorrenciaDoPartoFormService } from './intercorrencia-do-parto-form.service';
import { IntercorrenciaDoPartoUpdate } from './intercorrencia-do-parto-update';

describe('IntercorrenciaDoParto Management Update Component', () => {
  let comp: IntercorrenciaDoPartoUpdate;
  let fixture: ComponentFixture<IntercorrenciaDoPartoUpdate>;
  let activatedRoute: ActivatedRoute;
  let intercorrenciaDoPartoFormService: IntercorrenciaDoPartoFormService;
  let intercorrenciaDoPartoService: IntercorrenciaDoPartoService;
  let registroDePartoService: RegistroDePartoService;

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

    fixture = TestBed.createComponent(IntercorrenciaDoPartoUpdate);
    activatedRoute = TestBed.inject(ActivatedRoute);
    intercorrenciaDoPartoFormService = TestBed.inject(IntercorrenciaDoPartoFormService);
    intercorrenciaDoPartoService = TestBed.inject(IntercorrenciaDoPartoService);
    registroDePartoService = TestBed.inject(RegistroDePartoService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('should call RegistroDeParto query and add missing value', () => {
      const intercorrenciaDoParto: IIntercorrenciaDoParto = { id: 31141 };
      const registroDePartos: IRegistroDeParto[] = [{ id: 13256 }];
      intercorrenciaDoParto.registroDePartos = registroDePartos;

      const registroDePartoCollection: IRegistroDeParto[] = [{ id: 13256 }];
      vi.spyOn(registroDePartoService, 'query').mockReturnValue(of(new HttpResponse({ body: registroDePartoCollection })));
      const additionalRegistroDePartos = [...registroDePartos];
      const expectedCollection: IRegistroDeParto[] = [...additionalRegistroDePartos, ...registroDePartoCollection];
      vi.spyOn(registroDePartoService, 'addRegistroDePartoToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ intercorrenciaDoParto });
      comp.ngOnInit();

      expect(registroDePartoService.query).toHaveBeenCalled();
      expect(registroDePartoService.addRegistroDePartoToCollectionIfMissing).toHaveBeenCalledWith(
        registroDePartoCollection,
        ...additionalRegistroDePartos.map(i => expect.objectContaining(i) as typeof i),
      );
      expect(comp.registroDePartosSharedCollection()).toEqual(expectedCollection);
    });

    it('should update editForm', () => {
      const intercorrenciaDoParto: IIntercorrenciaDoParto = { id: 31141 };
      const registroDeParto: IRegistroDeParto = { id: 13256 };
      intercorrenciaDoParto.registroDePartos = [registroDeParto];

      activatedRoute.data = of({ intercorrenciaDoParto });
      comp.ngOnInit();

      expect(comp.registroDePartosSharedCollection()).toContainEqual(registroDeParto);
      expect(comp.intercorrenciaDoParto).toEqual(intercorrenciaDoParto);
    });
  });

  describe('save', () => {
    it('should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<IIntercorrenciaDoParto>();
      const intercorrenciaDoParto = { id: 18540 };
      vi.spyOn(intercorrenciaDoPartoFormService, 'getIntercorrenciaDoParto').mockReturnValue(intercorrenciaDoParto);
      vi.spyOn(intercorrenciaDoPartoService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ intercorrenciaDoParto });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(intercorrenciaDoParto);
      saveSubject.complete();

      // THEN
      expect(intercorrenciaDoPartoFormService.getIntercorrenciaDoParto).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(intercorrenciaDoPartoService.update).toHaveBeenCalledWith(expect.objectContaining(intercorrenciaDoParto));
      expect(comp.isSaving()).toEqual(false);
    });

    it('should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<IIntercorrenciaDoParto>();
      const intercorrenciaDoParto = { id: 18540 };
      vi.spyOn(intercorrenciaDoPartoFormService, 'getIntercorrenciaDoParto').mockReturnValue({ id: null });
      vi.spyOn(intercorrenciaDoPartoService, 'create').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ intercorrenciaDoParto: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(intercorrenciaDoParto);
      saveSubject.complete();

      // THEN
      expect(intercorrenciaDoPartoFormService.getIntercorrenciaDoParto).toHaveBeenCalled();
      expect(intercorrenciaDoPartoService.create).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<IIntercorrenciaDoParto>();
      const intercorrenciaDoParto = { id: 18540 };
      vi.spyOn(intercorrenciaDoPartoService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ intercorrenciaDoParto });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(intercorrenciaDoPartoService.update).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });

  describe('Compare relationships', () => {
    describe('compareRegistroDeParto', () => {
      it('should forward to registroDePartoService', () => {
        const entity = { id: 13256 };
        const entity2 = { id: 1634 };
        vi.spyOn(registroDePartoService, 'compareRegistroDeParto');
        comp.compareRegistroDeParto(entity, entity2);
        expect(registroDePartoService.compareRegistroDeParto).toHaveBeenCalledWith(entity, entity2);
      });
    });
  });
});
