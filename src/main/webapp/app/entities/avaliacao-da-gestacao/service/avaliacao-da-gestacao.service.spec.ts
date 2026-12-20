import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { IAvaliacaoDaGestacao } from '../avaliacao-da-gestacao.model';
import {
  sampleWithFullData,
  sampleWithNewData,
  sampleWithPartialData,
  sampleWithRequiredData,
} from '../avaliacao-da-gestacao.test-samples';

import { AvaliacaoDaGestacaoService, RestAvaliacaoDaGestacao } from './avaliacao-da-gestacao.service';

const requireRestSample: RestAvaliacaoDaGestacao = {
  ...sampleWithRequiredData,
  dataDaAvaliacao: sampleWithRequiredData.dataDaAvaliacao?.toJSON(),
};

describe('AvaliacaoDaGestacao Service', () => {
  let service: AvaliacaoDaGestacaoService;
  let httpMock: HttpTestingController;
  let expectedResult: IAvaliacaoDaGestacao | IAvaliacaoDaGestacao[] | boolean | null;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClientTesting()],
    });
    expectedResult = null;
    service = TestBed.inject(AvaliacaoDaGestacaoService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  describe('Service methods', () => {
    it('should find an element', () => {
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.find(123).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should create a AvaliacaoDaGestacao', () => {
      const avaliacaoDaGestacao = { ...sampleWithNewData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.create(avaliacaoDaGestacao).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'POST' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should update a AvaliacaoDaGestacao', () => {
      const avaliacaoDaGestacao = { ...sampleWithRequiredData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.update(avaliacaoDaGestacao).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PUT' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should partial update a AvaliacaoDaGestacao', () => {
      const patchObject = { ...sampleWithPartialData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PATCH' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should return a list of AvaliacaoDaGestacao', () => {
      const returnedFromService = { ...requireRestSample };

      const expected = { ...sampleWithRequiredData };

      service.query().subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush([returnedFromService]);
      expect(expectedResult).toMatchObject([expected]);
    });

    it('should delete a AvaliacaoDaGestacao', () => {
      service.delete(123).subscribe();

      const requests = httpMock.match({ method: 'DELETE' });
      expect(requests).toHaveLength(1);
    });

    describe('addAvaliacaoDaGestacaoToCollectionIfMissing', () => {
      it('should add a AvaliacaoDaGestacao to an empty array', () => {
        const avaliacaoDaGestacao: IAvaliacaoDaGestacao = sampleWithRequiredData;
        expectedResult = service.addAvaliacaoDaGestacaoToCollectionIfMissing([], avaliacaoDaGestacao);
        expect(expectedResult).toEqual([avaliacaoDaGestacao]);
      });

      it('should not add a AvaliacaoDaGestacao to an array that contains it', () => {
        const avaliacaoDaGestacao: IAvaliacaoDaGestacao = sampleWithRequiredData;
        const avaliacaoDaGestacaoCollection: IAvaliacaoDaGestacao[] = [
          {
            ...avaliacaoDaGestacao,
          },
          sampleWithPartialData,
        ];
        expectedResult = service.addAvaliacaoDaGestacaoToCollectionIfMissing(avaliacaoDaGestacaoCollection, avaliacaoDaGestacao);
        expect(expectedResult).toHaveLength(2);
      });

      it("should add a AvaliacaoDaGestacao to an array that doesn't contain it", () => {
        const avaliacaoDaGestacao: IAvaliacaoDaGestacao = sampleWithRequiredData;
        const avaliacaoDaGestacaoCollection: IAvaliacaoDaGestacao[] = [sampleWithPartialData];
        expectedResult = service.addAvaliacaoDaGestacaoToCollectionIfMissing(avaliacaoDaGestacaoCollection, avaliacaoDaGestacao);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(avaliacaoDaGestacao);
      });

      it('should add only unique AvaliacaoDaGestacao to an array', () => {
        const avaliacaoDaGestacaoArray: IAvaliacaoDaGestacao[] = [sampleWithRequiredData, sampleWithPartialData, sampleWithFullData];
        const avaliacaoDaGestacaoCollection: IAvaliacaoDaGestacao[] = [sampleWithRequiredData];
        expectedResult = service.addAvaliacaoDaGestacaoToCollectionIfMissing(avaliacaoDaGestacaoCollection, ...avaliacaoDaGestacaoArray);
        expect(expectedResult).toHaveLength(3);
      });

      it('should accept varargs', () => {
        const avaliacaoDaGestacao: IAvaliacaoDaGestacao = sampleWithRequiredData;
        const avaliacaoDaGestacao2: IAvaliacaoDaGestacao = sampleWithPartialData;
        expectedResult = service.addAvaliacaoDaGestacaoToCollectionIfMissing([], avaliacaoDaGestacao, avaliacaoDaGestacao2);
        expect(expectedResult).toEqual([avaliacaoDaGestacao, avaliacaoDaGestacao2]);
      });

      it('should accept null and undefined values', () => {
        const avaliacaoDaGestacao: IAvaliacaoDaGestacao = sampleWithRequiredData;
        expectedResult = service.addAvaliacaoDaGestacaoToCollectionIfMissing([], null, avaliacaoDaGestacao, undefined);
        expect(expectedResult).toEqual([avaliacaoDaGestacao]);
      });

      it('should return initial array if no AvaliacaoDaGestacao is added', () => {
        const avaliacaoDaGestacaoCollection: IAvaliacaoDaGestacao[] = [sampleWithRequiredData];
        expectedResult = service.addAvaliacaoDaGestacaoToCollectionIfMissing(avaliacaoDaGestacaoCollection, undefined, null);
        expect(expectedResult).toEqual(avaliacaoDaGestacaoCollection);
      });
    });

    describe('compareAvaliacaoDaGestacao', () => {
      it('should return true if both entities are null', () => {
        const entity1 = null;
        const entity2 = null;

        const compareResult = service.compareAvaliacaoDaGestacao(entity1, entity2);

        expect(compareResult).toEqual(true);
      });

      it('should return false if one entity is null', () => {
        const entity1 = { id: 26044 };
        const entity2 = null;

        const compareResult1 = service.compareAvaliacaoDaGestacao(entity1, entity2);
        const compareResult2 = service.compareAvaliacaoDaGestacao(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return false if primaryKey differs', () => {
        const entity1 = { id: 26044 };
        const entity2 = { id: 1990 };

        const compareResult1 = service.compareAvaliacaoDaGestacao(entity1, entity2);
        const compareResult2 = service.compareAvaliacaoDaGestacao(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return true if primaryKey matches', () => {
        const entity1 = { id: 26044 };
        const entity2 = { id: 26044 };

        const compareResult1 = service.compareAvaliacaoDaGestacao(entity1, entity2);
        const compareResult2 = service.compareAvaliacaoDaGestacao(entity2, entity1);

        expect(compareResult1).toEqual(true);
        expect(compareResult2).toEqual(true);
      });
    });
  });

  afterEach(() => {
    httpMock.verify();
  });
});
