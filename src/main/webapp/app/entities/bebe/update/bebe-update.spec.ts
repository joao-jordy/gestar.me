import { beforeEach, describe, expect, it, vi } from 'vitest';
import { HttpResponse } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';

import { provideTranslateService } from '@ngx-translate/core';
import { Subject, from, of } from 'rxjs';

import { IAspectoDoRecemNascido } from 'app/entities/aspecto-do-recem-nascido/aspecto-do-recem-nascido.model';
import { AspectoDoRecemNascidoService } from 'app/entities/aspecto-do-recem-nascido/service/aspecto-do-recem-nascido.service';
import { IGestacao } from 'app/entities/gestacao/gestacao.model';
import { GestacaoService } from 'app/entities/gestacao/service/gestacao.service';
import { IGestante } from 'app/entities/gestante/gestante.model';
import { GestanteService } from 'app/entities/gestante/service/gestante.service';
import { SexoService } from 'app/entities/sexo/service/sexo.service';
import { ISexo } from 'app/entities/sexo/sexo.model';
import { TipoSanguineoService } from 'app/entities/tipo-sanguineo/service/tipo-sanguineo.service';
import { ITipoSanguineo } from 'app/entities/tipo-sanguineo/tipo-sanguineo.model';
import { IBebe } from '../bebe.model';
import { BebeService } from '../service/bebe.service';

import { BebeFormService } from './bebe-form.service';
import { BebeUpdate } from './bebe-update';

describe('Bebe Management Update Component', () => {
  let comp: BebeUpdate;
  let fixture: ComponentFixture<BebeUpdate>;
  let activatedRoute: ActivatedRoute;
  let bebeFormService: BebeFormService;
  let bebeService: BebeService;
  let gestanteService: GestanteService;
  let gestacaoService: GestacaoService;
  let tipoSanguineoService: TipoSanguineoService;
  let sexoService: SexoService;
  let aspectoDoRecemNascidoService: AspectoDoRecemNascidoService;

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

    fixture = TestBed.createComponent(BebeUpdate);
    activatedRoute = TestBed.inject(ActivatedRoute);
    bebeFormService = TestBed.inject(BebeFormService);
    bebeService = TestBed.inject(BebeService);
    gestanteService = TestBed.inject(GestanteService);
    gestacaoService = TestBed.inject(GestacaoService);
    tipoSanguineoService = TestBed.inject(TipoSanguineoService);
    sexoService = TestBed.inject(SexoService);
    aspectoDoRecemNascidoService = TestBed.inject(AspectoDoRecemNascidoService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('should call gestante query and add missing value', () => {
      const bebe: IBebe = { id: 1820 };
      const gestante: IGestante = { id: 1203 };
      bebe.gestante = gestante;

      const gestanteCollection: IGestante[] = [{ id: 1203 }];
      vi.spyOn(gestanteService, 'query').mockReturnValue(of(new HttpResponse({ body: gestanteCollection })));
      const expectedCollection: IGestante[] = [gestante, ...gestanteCollection];
      vi.spyOn(gestanteService, 'addGestanteToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ bebe });
      comp.ngOnInit();

      expect(gestanteService.query).toHaveBeenCalled();
      expect(gestanteService.addGestanteToCollectionIfMissing).toHaveBeenCalledWith(gestanteCollection, gestante);
      expect(comp.gestantesCollection()).toEqual(expectedCollection);
    });

    it('should call gestacao query and add missing value', () => {
      const bebe: IBebe = { id: 1820 };
      const gestacao: IGestacao = { id: 8948 };
      bebe.gestacao = gestacao;

      const gestacaoCollection: IGestacao[] = [{ id: 8948 }];
      vi.spyOn(gestacaoService, 'query').mockReturnValue(of(new HttpResponse({ body: gestacaoCollection })));
      const expectedCollection: IGestacao[] = [gestacao, ...gestacaoCollection];
      vi.spyOn(gestacaoService, 'addGestacaoToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ bebe });
      comp.ngOnInit();

      expect(gestacaoService.query).toHaveBeenCalled();
      expect(gestacaoService.addGestacaoToCollectionIfMissing).toHaveBeenCalledWith(gestacaoCollection, gestacao);
      expect(comp.gestacaosCollection()).toEqual(expectedCollection);
    });

    it('should call TipoSanguineo query and add missing value', () => {
      const bebe: IBebe = { id: 1820 };
      const tipoSanguineo: ITipoSanguineo = { id: 4799 };
      bebe.tipoSanguineo = tipoSanguineo;

      const tipoSanguineoCollection: ITipoSanguineo[] = [{ id: 4799 }];
      vi.spyOn(tipoSanguineoService, 'query').mockReturnValue(of(new HttpResponse({ body: tipoSanguineoCollection })));
      const additionalTipoSanguineos = [tipoSanguineo];
      const expectedCollection: ITipoSanguineo[] = [...additionalTipoSanguineos, ...tipoSanguineoCollection];
      vi.spyOn(tipoSanguineoService, 'addTipoSanguineoToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ bebe });
      comp.ngOnInit();

      expect(tipoSanguineoService.query).toHaveBeenCalled();
      expect(tipoSanguineoService.addTipoSanguineoToCollectionIfMissing).toHaveBeenCalledWith(
        tipoSanguineoCollection,
        ...additionalTipoSanguineos.map(i => expect.objectContaining(i) as typeof i),
      );
      expect(comp.tipoSanguineosSharedCollection()).toEqual(expectedCollection);
    });

    it('should call Sexo query and add missing value', () => {
      const bebe: IBebe = { id: 1820 };
      const sexo: ISexo = { id: 22712 };
      bebe.sexo = sexo;

      const sexoCollection: ISexo[] = [{ id: 22712 }];
      vi.spyOn(sexoService, 'query').mockReturnValue(of(new HttpResponse({ body: sexoCollection })));
      const additionalSexos = [sexo];
      const expectedCollection: ISexo[] = [...additionalSexos, ...sexoCollection];
      vi.spyOn(sexoService, 'addSexoToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ bebe });
      comp.ngOnInit();

      expect(sexoService.query).toHaveBeenCalled();
      expect(sexoService.addSexoToCollectionIfMissing).toHaveBeenCalledWith(
        sexoCollection,
        ...additionalSexos.map(i => expect.objectContaining(i) as typeof i),
      );
      expect(comp.sexosSharedCollection()).toEqual(expectedCollection);
    });

    it('should call AspectoDoRecemNascido query and add missing value', () => {
      const bebe: IBebe = { id: 1820 };
      const aspectoDoRecemNascidos: IAspectoDoRecemNascido[] = [{ id: 17137 }];
      bebe.aspectoDoRecemNascidos = aspectoDoRecemNascidos;

      const aspectoDoRecemNascidoCollection: IAspectoDoRecemNascido[] = [{ id: 17137 }];
      vi.spyOn(aspectoDoRecemNascidoService, 'query').mockReturnValue(of(new HttpResponse({ body: aspectoDoRecemNascidoCollection })));
      const additionalAspectoDoRecemNascidos = [...aspectoDoRecemNascidos];
      const expectedCollection: IAspectoDoRecemNascido[] = [...additionalAspectoDoRecemNascidos, ...aspectoDoRecemNascidoCollection];
      vi.spyOn(aspectoDoRecemNascidoService, 'addAspectoDoRecemNascidoToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ bebe });
      comp.ngOnInit();

      expect(aspectoDoRecemNascidoService.query).toHaveBeenCalled();
      expect(aspectoDoRecemNascidoService.addAspectoDoRecemNascidoToCollectionIfMissing).toHaveBeenCalledWith(
        aspectoDoRecemNascidoCollection,
        ...additionalAspectoDoRecemNascidos.map(i => expect.objectContaining(i) as typeof i),
      );
      expect(comp.aspectoDoRecemNascidosSharedCollection()).toEqual(expectedCollection);
    });

    it('should update editForm', () => {
      const bebe: IBebe = { id: 1820 };
      const gestante: IGestante = { id: 1203 };
      bebe.gestante = gestante;
      const gestacao: IGestacao = { id: 8948 };
      bebe.gestacao = gestacao;
      const tipoSanguineo: ITipoSanguineo = { id: 4799 };
      bebe.tipoSanguineo = tipoSanguineo;
      const sexo: ISexo = { id: 22712 };
      bebe.sexo = sexo;
      const aspectoDoRecemNascido: IAspectoDoRecemNascido = { id: 17137 };
      bebe.aspectoDoRecemNascidos = [aspectoDoRecemNascido];

      activatedRoute.data = of({ bebe });
      comp.ngOnInit();

      expect(comp.gestantesCollection()).toContainEqual(gestante);
      expect(comp.gestacaosCollection()).toContainEqual(gestacao);
      expect(comp.tipoSanguineosSharedCollection()).toContainEqual(tipoSanguineo);
      expect(comp.sexosSharedCollection()).toContainEqual(sexo);
      expect(comp.aspectoDoRecemNascidosSharedCollection()).toContainEqual(aspectoDoRecemNascido);
      expect(comp.bebe).toEqual(bebe);
    });
  });

  describe('save', () => {
    it('should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<IBebe>();
      const bebe = { id: 30257 };
      vi.spyOn(bebeFormService, 'getBebe').mockReturnValue(bebe);
      vi.spyOn(bebeService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ bebe });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(bebe);
      saveSubject.complete();

      // THEN
      expect(bebeFormService.getBebe).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(bebeService.update).toHaveBeenCalledWith(expect.objectContaining(bebe));
      expect(comp.isSaving()).toEqual(false);
    });

    it('should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<IBebe>();
      const bebe = { id: 30257 };
      vi.spyOn(bebeFormService, 'getBebe').mockReturnValue({ id: null });
      vi.spyOn(bebeService, 'create').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ bebe: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(bebe);
      saveSubject.complete();

      // THEN
      expect(bebeFormService.getBebe).toHaveBeenCalled();
      expect(bebeService.create).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<IBebe>();
      const bebe = { id: 30257 };
      vi.spyOn(bebeService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ bebe });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(bebeService.update).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });

  describe('Compare relationships', () => {
    describe('compareGestante', () => {
      it('should forward to gestanteService', () => {
        const entity = { id: 1203 };
        const entity2 = { id: 15972 };
        vi.spyOn(gestanteService, 'compareGestante');
        comp.compareGestante(entity, entity2);
        expect(gestanteService.compareGestante).toHaveBeenCalledWith(entity, entity2);
      });
    });

    describe('compareGestacao', () => {
      it('should forward to gestacaoService', () => {
        const entity = { id: 8948 };
        const entity2 = { id: 7782 };
        vi.spyOn(gestacaoService, 'compareGestacao');
        comp.compareGestacao(entity, entity2);
        expect(gestacaoService.compareGestacao).toHaveBeenCalledWith(entity, entity2);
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

    describe('compareSexo', () => {
      it('should forward to sexoService', () => {
        const entity = { id: 22712 };
        const entity2 = { id: 16622 };
        vi.spyOn(sexoService, 'compareSexo');
        comp.compareSexo(entity, entity2);
        expect(sexoService.compareSexo).toHaveBeenCalledWith(entity, entity2);
      });
    });

    describe('compareAspectoDoRecemNascido', () => {
      it('should forward to aspectoDoRecemNascidoService', () => {
        const entity = { id: 17137 };
        const entity2 = { id: 6782 };
        vi.spyOn(aspectoDoRecemNascidoService, 'compareAspectoDoRecemNascido');
        comp.compareAspectoDoRecemNascido(entity, entity2);
        expect(aspectoDoRecemNascidoService.compareAspectoDoRecemNascido).toHaveBeenCalledWith(entity, entity2);
      });
    });
  });
});
