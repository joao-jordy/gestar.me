import { beforeEach, describe, expect, it, vi } from 'vitest';
import { HttpResponse } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';

import { provideTranslateService } from '@ngx-translate/core';
import { Subject, from, of } from 'rxjs';

import { IAvaliacaoDaGestacao } from 'app/entities/avaliacao-da-gestacao/avaliacao-da-gestacao.model';
import { AvaliacaoDaGestacaoService } from 'app/entities/avaliacao-da-gestacao/service/avaliacao-da-gestacao.service';
import { IGrauDeParentesco } from 'app/entities/grau-de-parentesco/grau-de-parentesco.model';
import { GrauDeParentescoService } from 'app/entities/grau-de-parentesco/service/grau-de-parentesco.service';
import { IAntecedenteDeSaude } from '../antecedente-de-saude.model';
import { AntecedenteDeSaudeService } from '../service/antecedente-de-saude.service';

import { AntecedenteDeSaudeFormService } from './antecedente-de-saude-form.service';
import { AntecedenteDeSaudeUpdate } from './antecedente-de-saude-update';

describe('AntecedenteDeSaude Management Update Component', () => {
  let comp: AntecedenteDeSaudeUpdate;
  let fixture: ComponentFixture<AntecedenteDeSaudeUpdate>;
  let activatedRoute: ActivatedRoute;
  let antecedenteDeSaudeFormService: AntecedenteDeSaudeFormService;
  let antecedenteDeSaudeService: AntecedenteDeSaudeService;
  let grauDeParentescoService: GrauDeParentescoService;
  let avaliacaoDaGestacaoService: AvaliacaoDaGestacaoService;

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

    fixture = TestBed.createComponent(AntecedenteDeSaudeUpdate);
    activatedRoute = TestBed.inject(ActivatedRoute);
    antecedenteDeSaudeFormService = TestBed.inject(AntecedenteDeSaudeFormService);
    antecedenteDeSaudeService = TestBed.inject(AntecedenteDeSaudeService);
    grauDeParentescoService = TestBed.inject(GrauDeParentescoService);
    avaliacaoDaGestacaoService = TestBed.inject(AvaliacaoDaGestacaoService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('should call GrauDeParentesco query and add missing value', () => {
      const antecedenteDeSaude: IAntecedenteDeSaude = { id: 31311 };
      const grauDeParentesco: IGrauDeParentesco = { id: 19789 };
      antecedenteDeSaude.grauDeParentesco = grauDeParentesco;

      const grauDeParentescoCollection: IGrauDeParentesco[] = [{ id: 19789 }];
      vi.spyOn(grauDeParentescoService, 'query').mockReturnValue(of(new HttpResponse({ body: grauDeParentescoCollection })));
      const additionalGrauDeParentescos = [grauDeParentesco];
      const expectedCollection: IGrauDeParentesco[] = [...additionalGrauDeParentescos, ...grauDeParentescoCollection];
      vi.spyOn(grauDeParentescoService, 'addGrauDeParentescoToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ antecedenteDeSaude });
      comp.ngOnInit();

      expect(grauDeParentescoService.query).toHaveBeenCalled();
      expect(grauDeParentescoService.addGrauDeParentescoToCollectionIfMissing).toHaveBeenCalledWith(
        grauDeParentescoCollection,
        ...additionalGrauDeParentescos.map(i => expect.objectContaining(i) as typeof i),
      );
      expect(comp.grauDeParentescosSharedCollection()).toEqual(expectedCollection);
    });

    it('should call AvaliacaoDaGestacao query and add missing value', () => {
      const antecedenteDeSaude: IAntecedenteDeSaude = { id: 31311 };
      const avaliacaoDaGestacaos: IAvaliacaoDaGestacao[] = [{ id: 26044 }];
      antecedenteDeSaude.avaliacaoDaGestacaos = avaliacaoDaGestacaos;

      const avaliacaoDaGestacaoCollection: IAvaliacaoDaGestacao[] = [{ id: 26044 }];
      vi.spyOn(avaliacaoDaGestacaoService, 'query').mockReturnValue(of(new HttpResponse({ body: avaliacaoDaGestacaoCollection })));
      const additionalAvaliacaoDaGestacaos = [...avaliacaoDaGestacaos];
      const expectedCollection: IAvaliacaoDaGestacao[] = [...additionalAvaliacaoDaGestacaos, ...avaliacaoDaGestacaoCollection];
      vi.spyOn(avaliacaoDaGestacaoService, 'addAvaliacaoDaGestacaoToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ antecedenteDeSaude });
      comp.ngOnInit();

      expect(avaliacaoDaGestacaoService.query).toHaveBeenCalled();
      expect(avaliacaoDaGestacaoService.addAvaliacaoDaGestacaoToCollectionIfMissing).toHaveBeenCalledWith(
        avaliacaoDaGestacaoCollection,
        ...additionalAvaliacaoDaGestacaos.map(i => expect.objectContaining(i) as typeof i),
      );
      expect(comp.avaliacaoDaGestacaosSharedCollection()).toEqual(expectedCollection);
    });

    it('should update editForm', () => {
      const antecedenteDeSaude: IAntecedenteDeSaude = { id: 31311 };
      const grauDeParentesco: IGrauDeParentesco = { id: 19789 };
      antecedenteDeSaude.grauDeParentesco = grauDeParentesco;
      const avaliacaoDaGestacao: IAvaliacaoDaGestacao = { id: 26044 };
      antecedenteDeSaude.avaliacaoDaGestacaos = [avaliacaoDaGestacao];

      activatedRoute.data = of({ antecedenteDeSaude });
      comp.ngOnInit();

      expect(comp.grauDeParentescosSharedCollection()).toContainEqual(grauDeParentesco);
      expect(comp.avaliacaoDaGestacaosSharedCollection()).toContainEqual(avaliacaoDaGestacao);
      expect(comp.antecedenteDeSaude).toEqual(antecedenteDeSaude);
    });
  });

  describe('save', () => {
    it('should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<IAntecedenteDeSaude>();
      const antecedenteDeSaude = { id: 5447 };
      vi.spyOn(antecedenteDeSaudeFormService, 'getAntecedenteDeSaude').mockReturnValue(antecedenteDeSaude);
      vi.spyOn(antecedenteDeSaudeService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ antecedenteDeSaude });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(antecedenteDeSaude);
      saveSubject.complete();

      // THEN
      expect(antecedenteDeSaudeFormService.getAntecedenteDeSaude).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(antecedenteDeSaudeService.update).toHaveBeenCalledWith(expect.objectContaining(antecedenteDeSaude));
      expect(comp.isSaving()).toEqual(false);
    });

    it('should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<IAntecedenteDeSaude>();
      const antecedenteDeSaude = { id: 5447 };
      vi.spyOn(antecedenteDeSaudeFormService, 'getAntecedenteDeSaude').mockReturnValue({ id: null });
      vi.spyOn(antecedenteDeSaudeService, 'create').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ antecedenteDeSaude: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(antecedenteDeSaude);
      saveSubject.complete();

      // THEN
      expect(antecedenteDeSaudeFormService.getAntecedenteDeSaude).toHaveBeenCalled();
      expect(antecedenteDeSaudeService.create).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<IAntecedenteDeSaude>();
      const antecedenteDeSaude = { id: 5447 };
      vi.spyOn(antecedenteDeSaudeService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ antecedenteDeSaude });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(antecedenteDeSaudeService.update).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });

  describe('Compare relationships', () => {
    describe('compareGrauDeParentesco', () => {
      it('should forward to grauDeParentescoService', () => {
        const entity = { id: 19789 };
        const entity2 = { id: 19912 };
        vi.spyOn(grauDeParentescoService, 'compareGrauDeParentesco');
        comp.compareGrauDeParentesco(entity, entity2);
        expect(grauDeParentescoService.compareGrauDeParentesco).toHaveBeenCalledWith(entity, entity2);
      });
    });

    describe('compareAvaliacaoDaGestacao', () => {
      it('should forward to avaliacaoDaGestacaoService', () => {
        const entity = { id: 26044 };
        const entity2 = { id: 1990 };
        vi.spyOn(avaliacaoDaGestacaoService, 'compareAvaliacaoDaGestacao');
        comp.compareAvaliacaoDaGestacao(entity, entity2);
        expect(avaliacaoDaGestacaoService.compareAvaliacaoDaGestacao).toHaveBeenCalledWith(entity, entity2);
      });
    });
  });
});
