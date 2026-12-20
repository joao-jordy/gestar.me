import { beforeEach, describe, expect, it, vi } from 'vitest';
import { HttpResponse } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';

import { provideTranslateService } from '@ngx-translate/core';
import { Subject, from, of } from 'rxjs';

import { IEstadoCivil } from 'app/entities/estado-civil/estado-civil.model';
import { EstadoCivilService } from 'app/entities/estado-civil/service/estado-civil.service';
import { INivelDeEscolaridade } from 'app/entities/nivel-de-escolaridade/nivel-de-escolaridade.model';
import { NivelDeEscolaridadeService } from 'app/entities/nivel-de-escolaridade/service/nivel-de-escolaridade.service';
import { IOcupacao } from 'app/entities/ocupacao/ocupacao.model';
import { OcupacaoService } from 'app/entities/ocupacao/service/ocupacao.service';
import { IPlanoDeSaude } from 'app/entities/plano-de-saude/plano-de-saude.model';
import { PlanoDeSaudeService } from 'app/entities/plano-de-saude/service/plano-de-saude.service';
import { IProfissao } from 'app/entities/profissao/profissao.model';
import { ProfissaoService } from 'app/entities/profissao/service/profissao.service';
import { TipoSanguineoService } from 'app/entities/tipo-sanguineo/service/tipo-sanguineo.service';
import { ITipoSanguineo } from 'app/entities/tipo-sanguineo/tipo-sanguineo.model';
import { UnidadeFederativaService } from 'app/entities/unidade-federativa/service/unidade-federativa.service';
import { IUnidadeFederativa } from 'app/entities/unidade-federativa/unidade-federativa.model';
import { IGestante } from '../gestante.model';
import { GestanteService } from '../service/gestante.service';

import { GestanteFormService } from './gestante-form.service';
import { GestanteUpdate } from './gestante-update';

describe('Gestante Management Update Component', () => {
  let comp: GestanteUpdate;
  let fixture: ComponentFixture<GestanteUpdate>;
  let activatedRoute: ActivatedRoute;
  let gestanteFormService: GestanteFormService;
  let gestanteService: GestanteService;
  let profissaoService: ProfissaoService;
  let ocupacaoService: OcupacaoService;
  let nivelDeEscolaridadeService: NivelDeEscolaridadeService;
  let planoDeSaudeService: PlanoDeSaudeService;
  let tipoSanguineoService: TipoSanguineoService;
  let estadoCivilService: EstadoCivilService;
  let unidadeFederativaService: UnidadeFederativaService;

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

    fixture = TestBed.createComponent(GestanteUpdate);
    activatedRoute = TestBed.inject(ActivatedRoute);
    gestanteFormService = TestBed.inject(GestanteFormService);
    gestanteService = TestBed.inject(GestanteService);
    profissaoService = TestBed.inject(ProfissaoService);
    ocupacaoService = TestBed.inject(OcupacaoService);
    nivelDeEscolaridadeService = TestBed.inject(NivelDeEscolaridadeService);
    planoDeSaudeService = TestBed.inject(PlanoDeSaudeService);
    tipoSanguineoService = TestBed.inject(TipoSanguineoService);
    estadoCivilService = TestBed.inject(EstadoCivilService);
    unidadeFederativaService = TestBed.inject(UnidadeFederativaService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('should call Profissao query and add missing value', () => {
      const gestante: IGestante = { id: 15972 };
      const profissao: IProfissao = { id: 7724 };
      gestante.profissao = profissao;

      const profissaoCollection: IProfissao[] = [{ id: 7724 }];
      vi.spyOn(profissaoService, 'query').mockReturnValue(of(new HttpResponse({ body: profissaoCollection })));
      const additionalProfissaos = [profissao];
      const expectedCollection: IProfissao[] = [...additionalProfissaos, ...profissaoCollection];
      vi.spyOn(profissaoService, 'addProfissaoToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ gestante });
      comp.ngOnInit();

      expect(profissaoService.query).toHaveBeenCalled();
      expect(profissaoService.addProfissaoToCollectionIfMissing).toHaveBeenCalledWith(
        profissaoCollection,
        ...additionalProfissaos.map(i => expect.objectContaining(i) as typeof i),
      );
      expect(comp.profissaosSharedCollection()).toEqual(expectedCollection);
    });

    it('should call Ocupacao query and add missing value', () => {
      const gestante: IGestante = { id: 15972 };
      const ocupacao: IOcupacao = { id: 28162 };
      gestante.ocupacao = ocupacao;

      const ocupacaoCollection: IOcupacao[] = [{ id: 28162 }];
      vi.spyOn(ocupacaoService, 'query').mockReturnValue(of(new HttpResponse({ body: ocupacaoCollection })));
      const additionalOcupacaos = [ocupacao];
      const expectedCollection: IOcupacao[] = [...additionalOcupacaos, ...ocupacaoCollection];
      vi.spyOn(ocupacaoService, 'addOcupacaoToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ gestante });
      comp.ngOnInit();

      expect(ocupacaoService.query).toHaveBeenCalled();
      expect(ocupacaoService.addOcupacaoToCollectionIfMissing).toHaveBeenCalledWith(
        ocupacaoCollection,
        ...additionalOcupacaos.map(i => expect.objectContaining(i) as typeof i),
      );
      expect(comp.ocupacaosSharedCollection()).toEqual(expectedCollection);
    });

    it('should call NivelDeEscolaridade query and add missing value', () => {
      const gestante: IGestante = { id: 15972 };
      const nivelDeEscolaridade: INivelDeEscolaridade = { id: 15347 };
      gestante.nivelDeEscolaridade = nivelDeEscolaridade;

      const nivelDeEscolaridadeCollection: INivelDeEscolaridade[] = [{ id: 15347 }];
      vi.spyOn(nivelDeEscolaridadeService, 'query').mockReturnValue(of(new HttpResponse({ body: nivelDeEscolaridadeCollection })));
      const additionalNivelDeEscolaridades = [nivelDeEscolaridade];
      const expectedCollection: INivelDeEscolaridade[] = [...additionalNivelDeEscolaridades, ...nivelDeEscolaridadeCollection];
      vi.spyOn(nivelDeEscolaridadeService, 'addNivelDeEscolaridadeToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ gestante });
      comp.ngOnInit();

      expect(nivelDeEscolaridadeService.query).toHaveBeenCalled();
      expect(nivelDeEscolaridadeService.addNivelDeEscolaridadeToCollectionIfMissing).toHaveBeenCalledWith(
        nivelDeEscolaridadeCollection,
        ...additionalNivelDeEscolaridades.map(i => expect.objectContaining(i) as typeof i),
      );
      expect(comp.nivelDeEscolaridadesSharedCollection()).toEqual(expectedCollection);
    });

    it('should call PlanoDeSaude query and add missing value', () => {
      const gestante: IGestante = { id: 15972 };
      const planoDeSaude: IPlanoDeSaude = { id: 22315 };
      gestante.planoDeSaude = planoDeSaude;

      const planoDeSaudeCollection: IPlanoDeSaude[] = [{ id: 22315 }];
      vi.spyOn(planoDeSaudeService, 'query').mockReturnValue(of(new HttpResponse({ body: planoDeSaudeCollection })));
      const additionalPlanoDeSaudes = [planoDeSaude];
      const expectedCollection: IPlanoDeSaude[] = [...additionalPlanoDeSaudes, ...planoDeSaudeCollection];
      vi.spyOn(planoDeSaudeService, 'addPlanoDeSaudeToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ gestante });
      comp.ngOnInit();

      expect(planoDeSaudeService.query).toHaveBeenCalled();
      expect(planoDeSaudeService.addPlanoDeSaudeToCollectionIfMissing).toHaveBeenCalledWith(
        planoDeSaudeCollection,
        ...additionalPlanoDeSaudes.map(i => expect.objectContaining(i) as typeof i),
      );
      expect(comp.planoDeSaudesSharedCollection()).toEqual(expectedCollection);
    });

    it('should call TipoSanguineo query and add missing value', () => {
      const gestante: IGestante = { id: 15972 };
      const tipoSanguineo: ITipoSanguineo = { id: 4799 };
      gestante.tipoSanguineo = tipoSanguineo;

      const tipoSanguineoCollection: ITipoSanguineo[] = [{ id: 4799 }];
      vi.spyOn(tipoSanguineoService, 'query').mockReturnValue(of(new HttpResponse({ body: tipoSanguineoCollection })));
      const additionalTipoSanguineos = [tipoSanguineo];
      const expectedCollection: ITipoSanguineo[] = [...additionalTipoSanguineos, ...tipoSanguineoCollection];
      vi.spyOn(tipoSanguineoService, 'addTipoSanguineoToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ gestante });
      comp.ngOnInit();

      expect(tipoSanguineoService.query).toHaveBeenCalled();
      expect(tipoSanguineoService.addTipoSanguineoToCollectionIfMissing).toHaveBeenCalledWith(
        tipoSanguineoCollection,
        ...additionalTipoSanguineos.map(i => expect.objectContaining(i) as typeof i),
      );
      expect(comp.tipoSanguineosSharedCollection()).toEqual(expectedCollection);
    });

    it('should call EstadoCivil query and add missing value', () => {
      const gestante: IGestante = { id: 15972 };
      const estadoCivil: IEstadoCivil = { id: 13935 };
      gestante.estadoCivil = estadoCivil;

      const estadoCivilCollection: IEstadoCivil[] = [{ id: 13935 }];
      vi.spyOn(estadoCivilService, 'query').mockReturnValue(of(new HttpResponse({ body: estadoCivilCollection })));
      const additionalEstadoCivils = [estadoCivil];
      const expectedCollection: IEstadoCivil[] = [...additionalEstadoCivils, ...estadoCivilCollection];
      vi.spyOn(estadoCivilService, 'addEstadoCivilToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ gestante });
      comp.ngOnInit();

      expect(estadoCivilService.query).toHaveBeenCalled();
      expect(estadoCivilService.addEstadoCivilToCollectionIfMissing).toHaveBeenCalledWith(
        estadoCivilCollection,
        ...additionalEstadoCivils.map(i => expect.objectContaining(i) as typeof i),
      );
      expect(comp.estadoCivilsSharedCollection()).toEqual(expectedCollection);
    });

    it('should call UnidadeFederativa query and add missing value', () => {
      const gestante: IGestante = { id: 15972 };
      const unidadeFederativa: IUnidadeFederativa = { id: 6530 };
      gestante.unidadeFederativa = unidadeFederativa;

      const unidadeFederativaCollection: IUnidadeFederativa[] = [{ id: 6530 }];
      vi.spyOn(unidadeFederativaService, 'query').mockReturnValue(of(new HttpResponse({ body: unidadeFederativaCollection })));
      const additionalUnidadeFederativas = [unidadeFederativa];
      const expectedCollection: IUnidadeFederativa[] = [...additionalUnidadeFederativas, ...unidadeFederativaCollection];
      vi.spyOn(unidadeFederativaService, 'addUnidadeFederativaToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ gestante });
      comp.ngOnInit();

      expect(unidadeFederativaService.query).toHaveBeenCalled();
      expect(unidadeFederativaService.addUnidadeFederativaToCollectionIfMissing).toHaveBeenCalledWith(
        unidadeFederativaCollection,
        ...additionalUnidadeFederativas.map(i => expect.objectContaining(i) as typeof i),
      );
      expect(comp.unidadeFederativasSharedCollection()).toEqual(expectedCollection);
    });

    it('should update editForm', () => {
      const gestante: IGestante = { id: 15972 };
      const profissao: IProfissao = { id: 7724 };
      gestante.profissao = profissao;
      const ocupacao: IOcupacao = { id: 28162 };
      gestante.ocupacao = ocupacao;
      const nivelDeEscolaridade: INivelDeEscolaridade = { id: 15347 };
      gestante.nivelDeEscolaridade = nivelDeEscolaridade;
      const planoDeSaude: IPlanoDeSaude = { id: 22315 };
      gestante.planoDeSaude = planoDeSaude;
      const tipoSanguineo: ITipoSanguineo = { id: 4799 };
      gestante.tipoSanguineo = tipoSanguineo;
      const estadoCivil: IEstadoCivil = { id: 13935 };
      gestante.estadoCivil = estadoCivil;
      const unidadeFederativa: IUnidadeFederativa = { id: 6530 };
      gestante.unidadeFederativa = unidadeFederativa;

      activatedRoute.data = of({ gestante });
      comp.ngOnInit();

      expect(comp.profissaosSharedCollection()).toContainEqual(profissao);
      expect(comp.ocupacaosSharedCollection()).toContainEqual(ocupacao);
      expect(comp.nivelDeEscolaridadesSharedCollection()).toContainEqual(nivelDeEscolaridade);
      expect(comp.planoDeSaudesSharedCollection()).toContainEqual(planoDeSaude);
      expect(comp.tipoSanguineosSharedCollection()).toContainEqual(tipoSanguineo);
      expect(comp.estadoCivilsSharedCollection()).toContainEqual(estadoCivil);
      expect(comp.unidadeFederativasSharedCollection()).toContainEqual(unidadeFederativa);
      expect(comp.gestante).toEqual(gestante);
    });
  });

  describe('save', () => {
    it('should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<IGestante>();
      const gestante = { id: 1203 };
      vi.spyOn(gestanteFormService, 'getGestante').mockReturnValue(gestante);
      vi.spyOn(gestanteService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ gestante });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(gestante);
      saveSubject.complete();

      // THEN
      expect(gestanteFormService.getGestante).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(gestanteService.update).toHaveBeenCalledWith(expect.objectContaining(gestante));
      expect(comp.isSaving()).toEqual(false);
    });

    it('should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<IGestante>();
      const gestante = { id: 1203 };
      vi.spyOn(gestanteFormService, 'getGestante').mockReturnValue({ id: null });
      vi.spyOn(gestanteService, 'create').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ gestante: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(gestante);
      saveSubject.complete();

      // THEN
      expect(gestanteFormService.getGestante).toHaveBeenCalled();
      expect(gestanteService.create).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<IGestante>();
      const gestante = { id: 1203 };
      vi.spyOn(gestanteService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ gestante });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(gestanteService.update).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });

  describe('Compare relationships', () => {
    describe('compareProfissao', () => {
      it('should forward to profissaoService', () => {
        const entity = { id: 7724 };
        const entity2 = { id: 1905 };
        vi.spyOn(profissaoService, 'compareProfissao');
        comp.compareProfissao(entity, entity2);
        expect(profissaoService.compareProfissao).toHaveBeenCalledWith(entity, entity2);
      });
    });

    describe('compareOcupacao', () => {
      it('should forward to ocupacaoService', () => {
        const entity = { id: 28162 };
        const entity2 = { id: 19186 };
        vi.spyOn(ocupacaoService, 'compareOcupacao');
        comp.compareOcupacao(entity, entity2);
        expect(ocupacaoService.compareOcupacao).toHaveBeenCalledWith(entity, entity2);
      });
    });

    describe('compareNivelDeEscolaridade', () => {
      it('should forward to nivelDeEscolaridadeService', () => {
        const entity = { id: 15347 };
        const entity2 = { id: 10382 };
        vi.spyOn(nivelDeEscolaridadeService, 'compareNivelDeEscolaridade');
        comp.compareNivelDeEscolaridade(entity, entity2);
        expect(nivelDeEscolaridadeService.compareNivelDeEscolaridade).toHaveBeenCalledWith(entity, entity2);
      });
    });

    describe('comparePlanoDeSaude', () => {
      it('should forward to planoDeSaudeService', () => {
        const entity = { id: 22315 };
        const entity2 = { id: 31728 };
        vi.spyOn(planoDeSaudeService, 'comparePlanoDeSaude');
        comp.comparePlanoDeSaude(entity, entity2);
        expect(planoDeSaudeService.comparePlanoDeSaude).toHaveBeenCalledWith(entity, entity2);
      });
    });

    describe('compareTipoSanguineo', () => {
      it('should forward to tipoSanguineoService', () => {
        const entity = { id: 4799 };
        const entity2 = { id: 25156 };
        vi.spyOn(tipoSanguineoService, 'compareTipoSanguineo');
        comp.compareTipoSanguineo(entity, entity2);
        expect(tipoSanguineoService.compareTipoSanguineo).toHaveBeenCalledWith(entity, entity2);
      });
    });

    describe('compareEstadoCivil', () => {
      it('should forward to estadoCivilService', () => {
        const entity = { id: 13935 };
        const entity2 = { id: 6149 };
        vi.spyOn(estadoCivilService, 'compareEstadoCivil');
        comp.compareEstadoCivil(entity, entity2);
        expect(estadoCivilService.compareEstadoCivil).toHaveBeenCalledWith(entity, entity2);
      });
    });

    describe('compareUnidadeFederativa', () => {
      it('should forward to unidadeFederativaService', () => {
        const entity = { id: 6530 };
        const entity2 = { id: 17677 };
        vi.spyOn(unidadeFederativaService, 'compareUnidadeFederativa');
        comp.compareUnidadeFederativa(entity, entity2);
        expect(unidadeFederativaService.compareUnidadeFederativa).toHaveBeenCalledWith(entity, entity2);
      });
    });
  });
});
