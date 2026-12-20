import { beforeEach, describe, expect, it, vi } from 'vitest';
import { HttpResponse } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';

import { provideTranslateService } from '@ngx-translate/core';
import { Subject, from, of } from 'rxjs';

import { IBebe } from 'app/entities/bebe/bebe.model';
import { BebeService } from 'app/entities/bebe/service/bebe.service';
import { IAspectoDoRecemNascido } from '../aspecto-do-recem-nascido.model';
import { AspectoDoRecemNascidoService } from '../service/aspecto-do-recem-nascido.service';

import { AspectoDoRecemNascidoFormService } from './aspecto-do-recem-nascido-form.service';
import { AspectoDoRecemNascidoUpdate } from './aspecto-do-recem-nascido-update';

describe('AspectoDoRecemNascido Management Update Component', () => {
  let comp: AspectoDoRecemNascidoUpdate;
  let fixture: ComponentFixture<AspectoDoRecemNascidoUpdate>;
  let activatedRoute: ActivatedRoute;
  let aspectoDoRecemNascidoFormService: AspectoDoRecemNascidoFormService;
  let aspectoDoRecemNascidoService: AspectoDoRecemNascidoService;
  let bebeService: BebeService;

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

    fixture = TestBed.createComponent(AspectoDoRecemNascidoUpdate);
    activatedRoute = TestBed.inject(ActivatedRoute);
    aspectoDoRecemNascidoFormService = TestBed.inject(AspectoDoRecemNascidoFormService);
    aspectoDoRecemNascidoService = TestBed.inject(AspectoDoRecemNascidoService);
    bebeService = TestBed.inject(BebeService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('should call Bebe query and add missing value', () => {
      const aspectoDoRecemNascido: IAspectoDoRecemNascido = { id: 6782 };
      const bebes: IBebe[] = [{ id: 30257 }];
      aspectoDoRecemNascido.bebes = bebes;

      const bebeCollection: IBebe[] = [{ id: 30257 }];
      vi.spyOn(bebeService, 'query').mockReturnValue(of(new HttpResponse({ body: bebeCollection })));
      const additionalBebes = [...bebes];
      const expectedCollection: IBebe[] = [...additionalBebes, ...bebeCollection];
      vi.spyOn(bebeService, 'addBebeToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ aspectoDoRecemNascido });
      comp.ngOnInit();

      expect(bebeService.query).toHaveBeenCalled();
      expect(bebeService.addBebeToCollectionIfMissing).toHaveBeenCalledWith(
        bebeCollection,
        ...additionalBebes.map(i => expect.objectContaining(i) as typeof i),
      );
      expect(comp.bebesSharedCollection()).toEqual(expectedCollection);
    });

    it('should update editForm', () => {
      const aspectoDoRecemNascido: IAspectoDoRecemNascido = { id: 6782 };
      const bebe: IBebe = { id: 30257 };
      aspectoDoRecemNascido.bebes = [bebe];

      activatedRoute.data = of({ aspectoDoRecemNascido });
      comp.ngOnInit();

      expect(comp.bebesSharedCollection()).toContainEqual(bebe);
      expect(comp.aspectoDoRecemNascido).toEqual(aspectoDoRecemNascido);
    });
  });

  describe('save', () => {
    it('should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<IAspectoDoRecemNascido>();
      const aspectoDoRecemNascido = { id: 17137 };
      vi.spyOn(aspectoDoRecemNascidoFormService, 'getAspectoDoRecemNascido').mockReturnValue(aspectoDoRecemNascido);
      vi.spyOn(aspectoDoRecemNascidoService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ aspectoDoRecemNascido });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(aspectoDoRecemNascido);
      saveSubject.complete();

      // THEN
      expect(aspectoDoRecemNascidoFormService.getAspectoDoRecemNascido).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(aspectoDoRecemNascidoService.update).toHaveBeenCalledWith(expect.objectContaining(aspectoDoRecemNascido));
      expect(comp.isSaving()).toEqual(false);
    });

    it('should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<IAspectoDoRecemNascido>();
      const aspectoDoRecemNascido = { id: 17137 };
      vi.spyOn(aspectoDoRecemNascidoFormService, 'getAspectoDoRecemNascido').mockReturnValue({ id: null });
      vi.spyOn(aspectoDoRecemNascidoService, 'create').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ aspectoDoRecemNascido: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(aspectoDoRecemNascido);
      saveSubject.complete();

      // THEN
      expect(aspectoDoRecemNascidoFormService.getAspectoDoRecemNascido).toHaveBeenCalled();
      expect(aspectoDoRecemNascidoService.create).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<IAspectoDoRecemNascido>();
      const aspectoDoRecemNascido = { id: 17137 };
      vi.spyOn(aspectoDoRecemNascidoService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ aspectoDoRecemNascido });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(aspectoDoRecemNascidoService.update).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });

  describe('Compare relationships', () => {
    describe('compareBebe', () => {
      it('should forward to bebeService', () => {
        const entity = { id: 30257 };
        const entity2 = { id: 1820 };
        vi.spyOn(bebeService, 'compareBebe');
        comp.compareBebe(entity, entity2);
        expect(bebeService.compareBebe).toHaveBeenCalledWith(entity, entity2);
      });
    });
  });
});
