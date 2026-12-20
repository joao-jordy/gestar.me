import { beforeEach, describe, expect, it, vi } from 'vitest';
import { HttpResponse } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';

import { provideTranslateService } from '@ngx-translate/core';
import { Subject, from, of } from 'rxjs';

import { IRegistroDeParto } from 'app/entities/registro-de-parto/registro-de-parto.model';
import { RegistroDePartoService } from 'app/entities/registro-de-parto/service/registro-de-parto.service';
import { IIndicacaoDeCesarea } from '../indicacao-de-cesarea.model';
import { IndicacaoDeCesareaService } from '../service/indicacao-de-cesarea.service';

import { IndicacaoDeCesareaFormService } from './indicacao-de-cesarea-form.service';
import { IndicacaoDeCesareaUpdate } from './indicacao-de-cesarea-update';

describe('IndicacaoDeCesarea Management Update Component', () => {
  let comp: IndicacaoDeCesareaUpdate;
  let fixture: ComponentFixture<IndicacaoDeCesareaUpdate>;
  let activatedRoute: ActivatedRoute;
  let indicacaoDeCesareaFormService: IndicacaoDeCesareaFormService;
  let indicacaoDeCesareaService: IndicacaoDeCesareaService;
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

    fixture = TestBed.createComponent(IndicacaoDeCesareaUpdate);
    activatedRoute = TestBed.inject(ActivatedRoute);
    indicacaoDeCesareaFormService = TestBed.inject(IndicacaoDeCesareaFormService);
    indicacaoDeCesareaService = TestBed.inject(IndicacaoDeCesareaService);
    registroDePartoService = TestBed.inject(RegistroDePartoService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('should call RegistroDeParto query and add missing value', () => {
      const indicacaoDeCesarea: IIndicacaoDeCesarea = { id: 13632 };
      const registroDePartos: IRegistroDeParto[] = [{ id: 13256 }];
      indicacaoDeCesarea.registroDePartos = registroDePartos;

      const registroDePartoCollection: IRegistroDeParto[] = [{ id: 13256 }];
      vi.spyOn(registroDePartoService, 'query').mockReturnValue(of(new HttpResponse({ body: registroDePartoCollection })));
      const additionalRegistroDePartos = [...registroDePartos];
      const expectedCollection: IRegistroDeParto[] = [...additionalRegistroDePartos, ...registroDePartoCollection];
      vi.spyOn(registroDePartoService, 'addRegistroDePartoToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ indicacaoDeCesarea });
      comp.ngOnInit();

      expect(registroDePartoService.query).toHaveBeenCalled();
      expect(registroDePartoService.addRegistroDePartoToCollectionIfMissing).toHaveBeenCalledWith(
        registroDePartoCollection,
        ...additionalRegistroDePartos.map(i => expect.objectContaining(i) as typeof i),
      );
      expect(comp.registroDePartosSharedCollection()).toEqual(expectedCollection);
    });

    it('should update editForm', () => {
      const indicacaoDeCesarea: IIndicacaoDeCesarea = { id: 13632 };
      const registroDeParto: IRegistroDeParto = { id: 13256 };
      indicacaoDeCesarea.registroDePartos = [registroDeParto];

      activatedRoute.data = of({ indicacaoDeCesarea });
      comp.ngOnInit();

      expect(comp.registroDePartosSharedCollection()).toContainEqual(registroDeParto);
      expect(comp.indicacaoDeCesarea).toEqual(indicacaoDeCesarea);
    });
  });

  describe('save', () => {
    it('should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<IIndicacaoDeCesarea>();
      const indicacaoDeCesarea = { id: 7884 };
      vi.spyOn(indicacaoDeCesareaFormService, 'getIndicacaoDeCesarea').mockReturnValue(indicacaoDeCesarea);
      vi.spyOn(indicacaoDeCesareaService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ indicacaoDeCesarea });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(indicacaoDeCesarea);
      saveSubject.complete();

      // THEN
      expect(indicacaoDeCesareaFormService.getIndicacaoDeCesarea).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(indicacaoDeCesareaService.update).toHaveBeenCalledWith(expect.objectContaining(indicacaoDeCesarea));
      expect(comp.isSaving()).toEqual(false);
    });

    it('should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<IIndicacaoDeCesarea>();
      const indicacaoDeCesarea = { id: 7884 };
      vi.spyOn(indicacaoDeCesareaFormService, 'getIndicacaoDeCesarea').mockReturnValue({ id: null });
      vi.spyOn(indicacaoDeCesareaService, 'create').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ indicacaoDeCesarea: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(indicacaoDeCesarea);
      saveSubject.complete();

      // THEN
      expect(indicacaoDeCesareaFormService.getIndicacaoDeCesarea).toHaveBeenCalled();
      expect(indicacaoDeCesareaService.create).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<IIndicacaoDeCesarea>();
      const indicacaoDeCesarea = { id: 7884 };
      vi.spyOn(indicacaoDeCesareaService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ indicacaoDeCesarea });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(indicacaoDeCesareaService.update).toHaveBeenCalled();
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
