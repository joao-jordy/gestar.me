import { beforeEach, describe, expect, it, vi } from 'vitest';
import { HttpResponse } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';

import { provideTranslateService } from '@ngx-translate/core';
import { Subject, from, of } from 'rxjs';

import { IBebe } from 'app/entities/bebe/bebe.model';
import { BebeService } from 'app/entities/bebe/service/bebe.service';
import { IDoula } from 'app/entities/doula/doula.model';
import { DoulaService } from 'app/entities/doula/service/doula.service';
import { IHospital } from 'app/entities/hospital/hospital.model';
import { HospitalService } from 'app/entities/hospital/service/hospital.service';
import { IIndicacaoDeCesarea } from 'app/entities/indicacao-de-cesarea/indicacao-de-cesarea.model';
import { IIntercorrenciaDoParto } from 'app/entities/intercorrencia-do-parto/intercorrencia-do-parto.model';
import { ILocalDeNascimento } from 'app/entities/local-de-nascimento/local-de-nascimento.model';
import { IMedico } from 'app/entities/medico/medico.model';
import { MedicoService } from 'app/entities/medico/service/medico.service';
import { IPosicaoDeParto } from 'app/entities/posicao-de-parto/posicao-de-parto.model';
import { PosicaoDePartoService } from 'app/entities/posicao-de-parto/service/posicao-de-parto.service';
import { LocalDeNascimentoService } from 'app/entities/local-de-nascimento/service/local-de-nascimento.service';
import { IntercorrenciaDoPartoService } from 'app/entities/intercorrencia-do-parto/service/intercorrencia-do-parto.service';
import { IndicacaoDeCesareaService } from 'app/entities/indicacao-de-cesarea/service/indicacao-de-cesarea.service';
import { ViaDePartoService } from 'app/entities/via-de-parto/service/via-de-parto.service';
import { IViaDeParto } from 'app/entities/via-de-parto/via-de-parto.model';
import { IRegistroDeParto } from '../registro-de-parto.model';
import { RegistroDePartoService } from '../service/registro-de-parto.service';

import { RegistroDePartoFormService } from './registro-de-parto-form.service';
import { RegistroDePartoUpdate } from './registro-de-parto-update';

describe('RegistroDeParto Management Update Component', () => {
  let comp: RegistroDePartoUpdate;
  let fixture: ComponentFixture<RegistroDePartoUpdate>;
  let activatedRoute: ActivatedRoute;
  let registroDePartoFormService: RegistroDePartoFormService;
  let registroDePartoService: RegistroDePartoService;
  let viaDePartoService: ViaDePartoService;
  let bebeService: BebeService;
  let doulaService: DoulaService;
  let medicoService: MedicoService;
  let hospitalService: HospitalService;
  let posicaoDePartoService: PosicaoDePartoService;
  let localDeNascimentoService: LocalDeNascimentoService;
  let intercorrenciaDoPartoService: IntercorrenciaDoPartoService;
  let indicacaoDeCesareaService: IndicacaoDeCesareaService;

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

    fixture = TestBed.createComponent(RegistroDePartoUpdate);
    activatedRoute = TestBed.inject(ActivatedRoute);
    registroDePartoFormService = TestBed.inject(RegistroDePartoFormService);
    registroDePartoService = TestBed.inject(RegistroDePartoService);
    viaDePartoService = TestBed.inject(ViaDePartoService);
    bebeService = TestBed.inject(BebeService);
    doulaService = TestBed.inject(DoulaService);
    medicoService = TestBed.inject(MedicoService);
    hospitalService = TestBed.inject(HospitalService);
    posicaoDePartoService = TestBed.inject(PosicaoDePartoService);
    localDeNascimentoService = TestBed.inject(LocalDeNascimentoService);
    intercorrenciaDoPartoService = TestBed.inject(IntercorrenciaDoPartoService);
    indicacaoDeCesareaService = TestBed.inject(IndicacaoDeCesareaService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('should call viaDePartoDesejada query and add missing value', () => {
      const registroDeParto: IRegistroDeParto = { id: 1634 };
      const viaDePartoDesejada: IViaDeParto = { id: 28887 };
      registroDeParto.viaDePartoDesejada = viaDePartoDesejada;

      const viaDePartoDesejadaCollection: IViaDeParto[] = [{ id: 28887 }];
      vi.spyOn(viaDePartoService, 'query').mockReturnValue(of(new HttpResponse({ body: viaDePartoDesejadaCollection })));
      const expectedCollection: IViaDeParto[] = [viaDePartoDesejada, ...viaDePartoDesejadaCollection];
      vi.spyOn(viaDePartoService, 'addViaDePartoToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ registroDeParto });
      comp.ngOnInit();

      expect(viaDePartoService.query).toHaveBeenCalled();
      expect(viaDePartoService.addViaDePartoToCollectionIfMissing).toHaveBeenCalledWith(viaDePartoDesejadaCollection, viaDePartoDesejada);
      expect(comp.viaDePartoDesejadasCollection()).toEqual(expectedCollection);
    });

    it('should call viaDePartoRealizada query and add missing value', () => {
      const registroDeParto: IRegistroDeParto = { id: 1634 };
      const viaDePartoRealizada: IViaDeParto = { id: 28887 };
      registroDeParto.viaDePartoRealizada = viaDePartoRealizada;

      const viaDePartoRealizadaCollection: IViaDeParto[] = [{ id: 28887 }];
      vi.spyOn(viaDePartoService, 'query').mockReturnValue(of(new HttpResponse({ body: viaDePartoRealizadaCollection })));
      const expectedCollection: IViaDeParto[] = [viaDePartoRealizada, ...viaDePartoRealizadaCollection];
      vi.spyOn(viaDePartoService, 'addViaDePartoToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ registroDeParto });
      comp.ngOnInit();

      expect(viaDePartoService.query).toHaveBeenCalled();
      expect(viaDePartoService.addViaDePartoToCollectionIfMissing).toHaveBeenCalledWith(viaDePartoRealizadaCollection, viaDePartoRealizada);
      expect(comp.viaDePartoRealizadasCollection()).toEqual(expectedCollection);
    });

    it('should call bebe query and add missing value', () => {
      const registroDeParto: IRegistroDeParto = { id: 1634 };
      const bebe: IBebe = { id: 30257 };
      registroDeParto.bebe = bebe;

      const bebeCollection: IBebe[] = [{ id: 30257 }];
      vi.spyOn(bebeService, 'query').mockReturnValue(of(new HttpResponse({ body: bebeCollection })));
      const expectedCollection: IBebe[] = [bebe, ...bebeCollection];
      vi.spyOn(bebeService, 'addBebeToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ registroDeParto });
      comp.ngOnInit();

      expect(bebeService.query).toHaveBeenCalled();
      expect(bebeService.addBebeToCollectionIfMissing).toHaveBeenCalledWith(bebeCollection, bebe);
      expect(comp.bebesCollection()).toEqual(expectedCollection);
    });

    it('should call doula query and add missing value', () => {
      const registroDeParto: IRegistroDeParto = { id: 1634 };
      const doula: IDoula = { id: 359 };
      registroDeParto.doula = doula;

      const doulaCollection: IDoula[] = [{ id: 359 }];
      vi.spyOn(doulaService, 'query').mockReturnValue(of(new HttpResponse({ body: doulaCollection })));
      const expectedCollection: IDoula[] = [doula, ...doulaCollection];
      vi.spyOn(doulaService, 'addDoulaToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ registroDeParto });
      comp.ngOnInit();

      expect(doulaService.query).toHaveBeenCalled();
      expect(doulaService.addDoulaToCollectionIfMissing).toHaveBeenCalledWith(doulaCollection, doula);
      expect(comp.doulasCollection()).toEqual(expectedCollection);
    });

    it('should call obstetra query and add missing value', () => {
      const registroDeParto: IRegistroDeParto = { id: 1634 };
      const obstetra: IMedico = { id: 8043 };
      registroDeParto.obstetra = obstetra;

      const obstetraCollection: IMedico[] = [{ id: 8043 }];
      vi.spyOn(medicoService, 'query').mockReturnValue(of(new HttpResponse({ body: obstetraCollection })));
      const expectedCollection: IMedico[] = [obstetra, ...obstetraCollection];
      vi.spyOn(medicoService, 'addMedicoToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ registroDeParto });
      comp.ngOnInit();

      expect(medicoService.query).toHaveBeenCalled();
      expect(medicoService.addMedicoToCollectionIfMissing).toHaveBeenCalledWith(obstetraCollection, obstetra);
      expect(comp.obstetrasCollection()).toEqual(expectedCollection);
    });

    it('should call pediatra query and add missing value', () => {
      const registroDeParto: IRegistroDeParto = { id: 1634 };
      const pediatra: IMedico = { id: 8043 };
      registroDeParto.pediatra = pediatra;

      const pediatraCollection: IMedico[] = [{ id: 8043 }];
      vi.spyOn(medicoService, 'query').mockReturnValue(of(new HttpResponse({ body: pediatraCollection })));
      const expectedCollection: IMedico[] = [pediatra, ...pediatraCollection];
      vi.spyOn(medicoService, 'addMedicoToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ registroDeParto });
      comp.ngOnInit();

      expect(medicoService.query).toHaveBeenCalled();
      expect(medicoService.addMedicoToCollectionIfMissing).toHaveBeenCalledWith(pediatraCollection, pediatra);
      expect(comp.pediatrasCollection()).toEqual(expectedCollection);
    });

    it('should call hospital query and add missing value', () => {
      const registroDeParto: IRegistroDeParto = { id: 1634 };
      const hospital: IHospital = { id: 23925 };
      registroDeParto.hospital = hospital;

      const hospitalCollection: IHospital[] = [{ id: 23925 }];
      vi.spyOn(hospitalService, 'query').mockReturnValue(of(new HttpResponse({ body: hospitalCollection })));
      const expectedCollection: IHospital[] = [hospital, ...hospitalCollection];
      vi.spyOn(hospitalService, 'addHospitalToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ registroDeParto });
      comp.ngOnInit();

      expect(hospitalService.query).toHaveBeenCalled();
      expect(hospitalService.addHospitalToCollectionIfMissing).toHaveBeenCalledWith(hospitalCollection, hospital);
      expect(comp.hospitalsCollection()).toEqual(expectedCollection);
    });

    it('should call PosicaoDeParto query and add missing value', () => {
      const registroDeParto: IRegistroDeParto = { id: 1634 };
      const posicaoDeParto: IPosicaoDeParto = { id: 20996 };
      registroDeParto.posicaoDeParto = posicaoDeParto;

      const posicaoDePartoCollection: IPosicaoDeParto[] = [{ id: 20996 }];
      vi.spyOn(posicaoDePartoService, 'query').mockReturnValue(of(new HttpResponse({ body: posicaoDePartoCollection })));
      const additionalPosicaoDePartos = [posicaoDeParto];
      const expectedCollection: IPosicaoDeParto[] = [...additionalPosicaoDePartos, ...posicaoDePartoCollection];
      vi.spyOn(posicaoDePartoService, 'addPosicaoDePartoToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ registroDeParto });
      comp.ngOnInit();

      expect(posicaoDePartoService.query).toHaveBeenCalled();
      expect(posicaoDePartoService.addPosicaoDePartoToCollectionIfMissing).toHaveBeenCalledWith(
        posicaoDePartoCollection,
        ...additionalPosicaoDePartos.map(i => expect.objectContaining(i) as typeof i),
      );
      expect(comp.posicaoDePartosSharedCollection()).toEqual(expectedCollection);
    });

    it('should call LocalDeNascimento query and add missing value', () => {
      const registroDeParto: IRegistroDeParto = { id: 1634 };
      const localDeNascimento: ILocalDeNascimento = { id: 12043 };
      registroDeParto.localDeNascimento = localDeNascimento;

      const localDeNascimentoCollection: ILocalDeNascimento[] = [{ id: 12043 }];
      vi.spyOn(localDeNascimentoService, 'query').mockReturnValue(of(new HttpResponse({ body: localDeNascimentoCollection })));
      const additionalLocalDeNascimentos = [localDeNascimento];
      const expectedCollection: ILocalDeNascimento[] = [...additionalLocalDeNascimentos, ...localDeNascimentoCollection];
      vi.spyOn(localDeNascimentoService, 'addLocalDeNascimentoToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ registroDeParto });
      comp.ngOnInit();

      expect(localDeNascimentoService.query).toHaveBeenCalled();
      expect(localDeNascimentoService.addLocalDeNascimentoToCollectionIfMissing).toHaveBeenCalledWith(
        localDeNascimentoCollection,
        ...additionalLocalDeNascimentos.map(i => expect.objectContaining(i) as typeof i),
      );
      expect(comp.localDeNascimentosSharedCollection()).toEqual(expectedCollection);
    });

    it('should call IntercorrenciaDoParto query and add missing value', () => {
      const registroDeParto: IRegistroDeParto = { id: 1634 };
      const intercorrenciaDoPartos: IIntercorrenciaDoParto[] = [{ id: 18540 }];
      registroDeParto.intercorrenciaDoPartos = intercorrenciaDoPartos;

      const intercorrenciaDoPartoCollection: IIntercorrenciaDoParto[] = [{ id: 18540 }];
      vi.spyOn(intercorrenciaDoPartoService, 'query').mockReturnValue(of(new HttpResponse({ body: intercorrenciaDoPartoCollection })));
      const additionalIntercorrenciaDoPartos = [...intercorrenciaDoPartos];
      const expectedCollection: IIntercorrenciaDoParto[] = [...additionalIntercorrenciaDoPartos, ...intercorrenciaDoPartoCollection];
      vi.spyOn(intercorrenciaDoPartoService, 'addIntercorrenciaDoPartoToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ registroDeParto });
      comp.ngOnInit();

      expect(intercorrenciaDoPartoService.query).toHaveBeenCalled();
      expect(intercorrenciaDoPartoService.addIntercorrenciaDoPartoToCollectionIfMissing).toHaveBeenCalledWith(
        intercorrenciaDoPartoCollection,
        ...additionalIntercorrenciaDoPartos.map(i => expect.objectContaining(i) as typeof i),
      );
      expect(comp.intercorrenciaDoPartosSharedCollection()).toEqual(expectedCollection);
    });

    it('should call IndicacaoDeCesarea query and add missing value', () => {
      const registroDeParto: IRegistroDeParto = { id: 1634 };
      const indicacaoDeCesareas: IIndicacaoDeCesarea[] = [{ id: 7884 }];
      registroDeParto.indicacaoDeCesareas = indicacaoDeCesareas;

      const indicacaoDeCesareaCollection: IIndicacaoDeCesarea[] = [{ id: 7884 }];
      vi.spyOn(indicacaoDeCesareaService, 'query').mockReturnValue(of(new HttpResponse({ body: indicacaoDeCesareaCollection })));
      const additionalIndicacaoDeCesareas = [...indicacaoDeCesareas];
      const expectedCollection: IIndicacaoDeCesarea[] = [...additionalIndicacaoDeCesareas, ...indicacaoDeCesareaCollection];
      vi.spyOn(indicacaoDeCesareaService, 'addIndicacaoDeCesareaToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ registroDeParto });
      comp.ngOnInit();

      expect(indicacaoDeCesareaService.query).toHaveBeenCalled();
      expect(indicacaoDeCesareaService.addIndicacaoDeCesareaToCollectionIfMissing).toHaveBeenCalledWith(
        indicacaoDeCesareaCollection,
        ...additionalIndicacaoDeCesareas.map(i => expect.objectContaining(i) as typeof i),
      );
      expect(comp.indicacaoDeCesareasSharedCollection()).toEqual(expectedCollection);
    });

    it('should update editForm', () => {
      const registroDeParto: IRegistroDeParto = { id: 1634 };
      const viaDePartoDesejada: IViaDeParto = { id: 28887 };
      registroDeParto.viaDePartoDesejada = viaDePartoDesejada;
      const viaDePartoRealizada: IViaDeParto = { id: 28887 };
      registroDeParto.viaDePartoRealizada = viaDePartoRealizada;
      const bebe: IBebe = { id: 30257 };
      registroDeParto.bebe = bebe;
      const doula: IDoula = { id: 359 };
      registroDeParto.doula = doula;
      const obstetra: IMedico = { id: 8043 };
      registroDeParto.obstetra = obstetra;
      const pediatra: IMedico = { id: 8043 };
      registroDeParto.pediatra = pediatra;
      const hospital: IHospital = { id: 23925 };
      registroDeParto.hospital = hospital;
      const posicaoDeParto: IPosicaoDeParto = { id: 20996 };
      registroDeParto.posicaoDeParto = posicaoDeParto;
      const localDeNascimento: ILocalDeNascimento = { id: 12043 };
      registroDeParto.localDeNascimento = localDeNascimento;
      const intercorrenciaDoParto: IIntercorrenciaDoParto = { id: 18540 };
      registroDeParto.intercorrenciaDoPartos = [intercorrenciaDoParto];
      const indicacaoDeCesarea: IIndicacaoDeCesarea = { id: 7884 };
      registroDeParto.indicacaoDeCesareas = [indicacaoDeCesarea];

      activatedRoute.data = of({ registroDeParto });
      comp.ngOnInit();

      expect(comp.viaDePartoDesejadasCollection()).toContainEqual(viaDePartoDesejada);
      expect(comp.viaDePartoRealizadasCollection()).toContainEqual(viaDePartoRealizada);
      expect(comp.bebesCollection()).toContainEqual(bebe);
      expect(comp.doulasCollection()).toContainEqual(doula);
      expect(comp.obstetrasCollection()).toContainEqual(obstetra);
      expect(comp.pediatrasCollection()).toContainEqual(pediatra);
      expect(comp.hospitalsCollection()).toContainEqual(hospital);
      expect(comp.posicaoDePartosSharedCollection()).toContainEqual(posicaoDeParto);
      expect(comp.localDeNascimentosSharedCollection()).toContainEqual(localDeNascimento);
      expect(comp.intercorrenciaDoPartosSharedCollection()).toContainEqual(intercorrenciaDoParto);
      expect(comp.indicacaoDeCesareasSharedCollection()).toContainEqual(indicacaoDeCesarea);
      expect(comp.registroDeParto).toEqual(registroDeParto);
    });
  });

  describe('save', () => {
    it('should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<IRegistroDeParto>();
      const registroDeParto = { id: 13256 };
      vi.spyOn(registroDePartoFormService, 'getRegistroDeParto').mockReturnValue(registroDeParto);
      vi.spyOn(registroDePartoService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ registroDeParto });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(registroDeParto);
      saveSubject.complete();

      // THEN
      expect(registroDePartoFormService.getRegistroDeParto).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(registroDePartoService.update).toHaveBeenCalledWith(expect.objectContaining(registroDeParto));
      expect(comp.isSaving()).toEqual(false);
    });

    it('should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<IRegistroDeParto>();
      const registroDeParto = { id: 13256 };
      vi.spyOn(registroDePartoFormService, 'getRegistroDeParto').mockReturnValue({ id: null });
      vi.spyOn(registroDePartoService, 'create').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ registroDeParto: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(registroDeParto);
      saveSubject.complete();

      // THEN
      expect(registroDePartoFormService.getRegistroDeParto).toHaveBeenCalled();
      expect(registroDePartoService.create).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<IRegistroDeParto>();
      const registroDeParto = { id: 13256 };
      vi.spyOn(registroDePartoService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ registroDeParto });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(registroDePartoService.update).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });

  describe('Compare relationships', () => {
    describe('compareViaDeParto', () => {
      it('should forward to viaDePartoService', () => {
        const entity = { id: 28887 };
        const entity2 = { id: 22253 };
        vi.spyOn(viaDePartoService, 'compareViaDeParto');
        comp.compareViaDeParto(entity, entity2);
        expect(viaDePartoService.compareViaDeParto).toHaveBeenCalledWith(entity, entity2);
      });
    });

    describe('compareBebe', () => {
      it('should forward to bebeService', () => {
        const entity = { id: 30257 };
        const entity2 = { id: 1820 };
        vi.spyOn(bebeService, 'compareBebe');
        comp.compareBebe(entity, entity2);
        expect(bebeService.compareBebe).toHaveBeenCalledWith(entity, entity2);
      });
    });

    describe('compareDoula', () => {
      it('should forward to doulaService', () => {
        const entity = { id: 359 };
        const entity2 = { id: 4238 };
        vi.spyOn(doulaService, 'compareDoula');
        comp.compareDoula(entity, entity2);
        expect(doulaService.compareDoula).toHaveBeenCalledWith(entity, entity2);
      });
    });

    describe('compareMedico', () => {
      it('should forward to medicoService', () => {
        const entity = { id: 8043 };
        const entity2 = { id: 19813 };
        vi.spyOn(medicoService, 'compareMedico');
        comp.compareMedico(entity, entity2);
        expect(medicoService.compareMedico).toHaveBeenCalledWith(entity, entity2);
      });
    });

    describe('compareHospital', () => {
      it('should forward to hospitalService', () => {
        const entity = { id: 23925 };
        const entity2 = { id: 20600 };
        vi.spyOn(hospitalService, 'compareHospital');
        comp.compareHospital(entity, entity2);
        expect(hospitalService.compareHospital).toHaveBeenCalledWith(entity, entity2);
      });
    });

    describe('comparePosicaoDeParto', () => {
      it('should forward to posicaoDePartoService', () => {
        const entity = { id: 20996 };
        const entity2 = { id: 18549 };
        vi.spyOn(posicaoDePartoService, 'comparePosicaoDeParto');
        comp.comparePosicaoDeParto(entity, entity2);
        expect(posicaoDePartoService.comparePosicaoDeParto).toHaveBeenCalledWith(entity, entity2);
      });
    });

    describe('compareLocalDeNascimento', () => {
      it('should forward to localDeNascimentoService', () => {
        const entity = { id: 12043 };
        const entity2 = { id: 4712 };
        vi.spyOn(localDeNascimentoService, 'compareLocalDeNascimento');
        comp.compareLocalDeNascimento(entity, entity2);
        expect(localDeNascimentoService.compareLocalDeNascimento).toHaveBeenCalledWith(entity, entity2);
      });
    });

    describe('compareIntercorrenciaDoParto', () => {
      it('should forward to intercorrenciaDoPartoService', () => {
        const entity = { id: 18540 };
        const entity2 = { id: 31141 };
        vi.spyOn(intercorrenciaDoPartoService, 'compareIntercorrenciaDoParto');
        comp.compareIntercorrenciaDoParto(entity, entity2);
        expect(intercorrenciaDoPartoService.compareIntercorrenciaDoParto).toHaveBeenCalledWith(entity, entity2);
      });
    });

    describe('compareIndicacaoDeCesarea', () => {
      it('should forward to indicacaoDeCesareaService', () => {
        const entity = { id: 7884 };
        const entity2 = { id: 13632 };
        vi.spyOn(indicacaoDeCesareaService, 'compareIndicacaoDeCesarea');
        comp.compareIndicacaoDeCesarea(entity, entity2);
        expect(indicacaoDeCesareaService.compareIndicacaoDeCesarea).toHaveBeenCalledWith(entity, entity2);
      });
    });
  });
});
