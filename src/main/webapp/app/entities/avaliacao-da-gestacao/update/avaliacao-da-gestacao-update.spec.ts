import { beforeEach, describe, expect, it, vi } from 'vitest';
import { HttpResponse } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';

import { provideTranslateService } from '@ngx-translate/core';
import { Subject, from, of } from 'rxjs';

import { IAntecedenteDeSaude } from 'app/entities/antecedente-de-saude/antecedente-de-saude.model';
import { AntecedenteDeSaudeService } from 'app/entities/antecedente-de-saude/service/antecedente-de-saude.service';
import { IGestacao } from 'app/entities/gestacao/gestacao.model';
import { GestacaoService } from 'app/entities/gestacao/service/gestacao.service';
import { IAvaliacaoDaGestacao } from '../avaliacao-da-gestacao.model';
import { AvaliacaoDaGestacaoService } from '../service/avaliacao-da-gestacao.service';

import { AvaliacaoDaGestacaoFormService } from './avaliacao-da-gestacao-form.service';
import { AvaliacaoDaGestacaoUpdate } from './avaliacao-da-gestacao-update';

describe('AvaliacaoDaGestacao Management Update Component', () => {
  let comp: AvaliacaoDaGestacaoUpdate;
  let fixture: ComponentFixture<AvaliacaoDaGestacaoUpdate>;
  let activatedRoute: ActivatedRoute;
  let avaliacaoDaGestacaoFormService: AvaliacaoDaGestacaoFormService;
  let avaliacaoDaGestacaoService: AvaliacaoDaGestacaoService;
  let gestacaoService: GestacaoService;
  let antecedenteDeSaudeService: AntecedenteDeSaudeService;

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

    fixture = TestBed.createComponent(AvaliacaoDaGestacaoUpdate);
    activatedRoute = TestBed.inject(ActivatedRoute);
    avaliacaoDaGestacaoFormService = TestBed.inject(AvaliacaoDaGestacaoFormService);
    avaliacaoDaGestacaoService = TestBed.inject(AvaliacaoDaGestacaoService);
    gestacaoService = TestBed.inject(GestacaoService);
    antecedenteDeSaudeService = TestBed.inject(AntecedenteDeSaudeService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('should call gestacao query and add missing value', () => {
      const avaliacaoDaGestacao: IAvaliacaoDaGestacao = { id: 1990 };
      const gestacao: IGestacao = { id: 8948 };
      avaliacaoDaGestacao.gestacao = gestacao;

      const gestacaoCollection: IGestacao[] = [{ id: 8948 }];
      vi.spyOn(gestacaoService, 'query').mockReturnValue(of(new HttpResponse({ body: gestacaoCollection })));
      const expectedCollection: IGestacao[] = [gestacao, ...gestacaoCollection];
      vi.spyOn(gestacaoService, 'addGestacaoToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ avaliacaoDaGestacao });
      comp.ngOnInit();

      expect(gestacaoService.query).toHaveBeenCalled();
      expect(gestacaoService.addGestacaoToCollectionIfMissing).toHaveBeenCalledWith(gestacaoCollection, gestacao);
      expect(comp.gestacaosCollection()).toEqual(expectedCollection);
    });

    it('should call AntecedenteDeSaude query and add missing value', () => {
      const avaliacaoDaGestacao: IAvaliacaoDaGestacao = { id: 1990 };
      const antecedenteDeSaudes: IAntecedenteDeSaude[] = [{ id: 5447 }];
      avaliacaoDaGestacao.antecedenteDeSaudes = antecedenteDeSaudes;

      const antecedenteDeSaudeCollection: IAntecedenteDeSaude[] = [{ id: 5447 }];
      vi.spyOn(antecedenteDeSaudeService, 'query').mockReturnValue(of(new HttpResponse({ body: antecedenteDeSaudeCollection })));
      const additionalAntecedenteDeSaudes = [...antecedenteDeSaudes];
      const expectedCollection: IAntecedenteDeSaude[] = [...additionalAntecedenteDeSaudes, ...antecedenteDeSaudeCollection];
      vi.spyOn(antecedenteDeSaudeService, 'addAntecedenteDeSaudeToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ avaliacaoDaGestacao });
      comp.ngOnInit();

      expect(antecedenteDeSaudeService.query).toHaveBeenCalled();
      expect(antecedenteDeSaudeService.addAntecedenteDeSaudeToCollectionIfMissing).toHaveBeenCalledWith(
        antecedenteDeSaudeCollection,
        ...additionalAntecedenteDeSaudes.map(i => expect.objectContaining(i) as typeof i),
      );
      expect(comp.antecedenteDeSaudesSharedCollection()).toEqual(expectedCollection);
    });

    it('should update editForm', () => {
      const avaliacaoDaGestacao: IAvaliacaoDaGestacao = { id: 1990 };
      const gestacao: IGestacao = { id: 8948 };
      avaliacaoDaGestacao.gestacao = gestacao;
      const antecedenteDeSaude: IAntecedenteDeSaude = { id: 5447 };
      avaliacaoDaGestacao.antecedenteDeSaudes = [antecedenteDeSaude];

      activatedRoute.data = of({ avaliacaoDaGestacao });
      comp.ngOnInit();

      expect(comp.gestacaosCollection()).toContainEqual(gestacao);
      expect(comp.antecedenteDeSaudesSharedCollection()).toContainEqual(antecedenteDeSaude);
      expect(comp.avaliacaoDaGestacao).toEqual(avaliacaoDaGestacao);
    });
  });

  describe('save', () => {
    it('should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<IAvaliacaoDaGestacao>();
      const avaliacaoDaGestacao = { id: 26044 };
      vi.spyOn(avaliacaoDaGestacaoFormService, 'getAvaliacaoDaGestacao').mockReturnValue(avaliacaoDaGestacao);
      vi.spyOn(avaliacaoDaGestacaoService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ avaliacaoDaGestacao });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(avaliacaoDaGestacao);
      saveSubject.complete();

      // THEN
      expect(avaliacaoDaGestacaoFormService.getAvaliacaoDaGestacao).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(avaliacaoDaGestacaoService.update).toHaveBeenCalledWith(expect.objectContaining(avaliacaoDaGestacao));
      expect(comp.isSaving()).toEqual(false);
    });

    it('should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<IAvaliacaoDaGestacao>();
      const avaliacaoDaGestacao = { id: 26044 };
      vi.spyOn(avaliacaoDaGestacaoFormService, 'getAvaliacaoDaGestacao').mockReturnValue({ id: null });
      vi.spyOn(avaliacaoDaGestacaoService, 'create').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ avaliacaoDaGestacao: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(avaliacaoDaGestacao);
      saveSubject.complete();

      // THEN
      expect(avaliacaoDaGestacaoFormService.getAvaliacaoDaGestacao).toHaveBeenCalled();
      expect(avaliacaoDaGestacaoService.create).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<IAvaliacaoDaGestacao>();
      const avaliacaoDaGestacao = { id: 26044 };
      vi.spyOn(avaliacaoDaGestacaoService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ avaliacaoDaGestacao });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(avaliacaoDaGestacaoService.update).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });

  describe('Compare relationships', () => {
    describe('compareGestacao', () => {
      it('should forward to gestacaoService', () => {
        const entity = { id: 8948 };
        const entity2 = { id: 7782 };
        vi.spyOn(gestacaoService, 'compareGestacao');
        comp.compareGestacao(entity, entity2);
        expect(gestacaoService.compareGestacao).toHaveBeenCalledWith(entity, entity2);
      });
    });

    describe('compareAntecedenteDeSaude', () => {
      it('should forward to antecedenteDeSaudeService', () => {
        const entity = { id: 5447 };
        const entity2 = { id: 31311 };
        vi.spyOn(antecedenteDeSaudeService, 'compareAntecedenteDeSaude');
        comp.compareAntecedenteDeSaude(entity, entity2);
        expect(antecedenteDeSaudeService.compareAntecedenteDeSaude).toHaveBeenCalledWith(entity, entity2);
      });
    });
  });
});
