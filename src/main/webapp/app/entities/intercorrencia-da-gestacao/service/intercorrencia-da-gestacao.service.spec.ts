import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { IIntercorrenciaDaGestacao } from '../intercorrencia-da-gestacao.model';
import {
  sampleWithFullData,
  sampleWithNewData,
  sampleWithPartialData,
  sampleWithRequiredData,
} from '../intercorrencia-da-gestacao.test-samples';

import { IntercorrenciaDaGestacaoService } from './intercorrencia-da-gestacao.service';

const requireRestSample: IIntercorrenciaDaGestacao = {
  ...sampleWithRequiredData,
};

describe('IntercorrenciaDaGestacao Service', () => {
  let service: IntercorrenciaDaGestacaoService;
  let httpMock: HttpTestingController;
  let expectedResult: IIntercorrenciaDaGestacao | IIntercorrenciaDaGestacao[] | boolean | null;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClientTesting()],
    });
    expectedResult = null;
    service = TestBed.inject(IntercorrenciaDaGestacaoService);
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

    it('should create a IntercorrenciaDaGestacao', () => {
      const intercorrenciaDaGestacao = { ...sampleWithNewData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.create(intercorrenciaDaGestacao).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'POST' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should update a IntercorrenciaDaGestacao', () => {
      const intercorrenciaDaGestacao = { ...sampleWithRequiredData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.update(intercorrenciaDaGestacao).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PUT' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should partial update a IntercorrenciaDaGestacao', () => {
      const patchObject = { ...sampleWithPartialData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PATCH' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should return a list of IntercorrenciaDaGestacao', () => {
      const returnedFromService = { ...requireRestSample };

      const expected = { ...sampleWithRequiredData };

      service.query().subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush([returnedFromService]);
      expect(expectedResult).toMatchObject([expected]);
    });

    it('should delete a IntercorrenciaDaGestacao', () => {
      service.delete(123).subscribe();

      const requests = httpMock.match({ method: 'DELETE' });
      expect(requests).toHaveLength(1);
    });

    describe('addIntercorrenciaDaGestacaoToCollectionIfMissing', () => {
      it('should add a IntercorrenciaDaGestacao to an empty array', () => {
        const intercorrenciaDaGestacao: IIntercorrenciaDaGestacao = sampleWithRequiredData;
        expectedResult = service.addIntercorrenciaDaGestacaoToCollectionIfMissing([], intercorrenciaDaGestacao);
        expect(expectedResult).toEqual([intercorrenciaDaGestacao]);
      });

      it('should not add a IntercorrenciaDaGestacao to an array that contains it', () => {
        const intercorrenciaDaGestacao: IIntercorrenciaDaGestacao = sampleWithRequiredData;
        const intercorrenciaDaGestacaoCollection: IIntercorrenciaDaGestacao[] = [
          {
            ...intercorrenciaDaGestacao,
          },
          sampleWithPartialData,
        ];
        expectedResult = service.addIntercorrenciaDaGestacaoToCollectionIfMissing(
          intercorrenciaDaGestacaoCollection,
          intercorrenciaDaGestacao,
        );
        expect(expectedResult).toHaveLength(2);
      });

      it("should add a IntercorrenciaDaGestacao to an array that doesn't contain it", () => {
        const intercorrenciaDaGestacao: IIntercorrenciaDaGestacao = sampleWithRequiredData;
        const intercorrenciaDaGestacaoCollection: IIntercorrenciaDaGestacao[] = [sampleWithPartialData];
        expectedResult = service.addIntercorrenciaDaGestacaoToCollectionIfMissing(
          intercorrenciaDaGestacaoCollection,
          intercorrenciaDaGestacao,
        );
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(intercorrenciaDaGestacao);
      });

      it('should add only unique IntercorrenciaDaGestacao to an array', () => {
        const intercorrenciaDaGestacaoArray: IIntercorrenciaDaGestacao[] = [
          sampleWithRequiredData,
          sampleWithPartialData,
          sampleWithFullData,
        ];
        const intercorrenciaDaGestacaoCollection: IIntercorrenciaDaGestacao[] = [sampleWithRequiredData];
        expectedResult = service.addIntercorrenciaDaGestacaoToCollectionIfMissing(
          intercorrenciaDaGestacaoCollection,
          ...intercorrenciaDaGestacaoArray,
        );
        expect(expectedResult).toHaveLength(3);
      });

      it('should accept varargs', () => {
        const intercorrenciaDaGestacao: IIntercorrenciaDaGestacao = sampleWithRequiredData;
        const intercorrenciaDaGestacao2: IIntercorrenciaDaGestacao = sampleWithPartialData;
        expectedResult = service.addIntercorrenciaDaGestacaoToCollectionIfMissing([], intercorrenciaDaGestacao, intercorrenciaDaGestacao2);
        expect(expectedResult).toEqual([intercorrenciaDaGestacao, intercorrenciaDaGestacao2]);
      });

      it('should accept null and undefined values', () => {
        const intercorrenciaDaGestacao: IIntercorrenciaDaGestacao = sampleWithRequiredData;
        expectedResult = service.addIntercorrenciaDaGestacaoToCollectionIfMissing([], null, intercorrenciaDaGestacao, undefined);
        expect(expectedResult).toEqual([intercorrenciaDaGestacao]);
      });

      it('should return initial array if no IntercorrenciaDaGestacao is added', () => {
        const intercorrenciaDaGestacaoCollection: IIntercorrenciaDaGestacao[] = [sampleWithRequiredData];
        expectedResult = service.addIntercorrenciaDaGestacaoToCollectionIfMissing(intercorrenciaDaGestacaoCollection, undefined, null);
        expect(expectedResult).toEqual(intercorrenciaDaGestacaoCollection);
      });
    });

    describe('compareIntercorrenciaDaGestacao', () => {
      it('should return true if both entities are null', () => {
        const entity1 = null;
        const entity2 = null;

        const compareResult = service.compareIntercorrenciaDaGestacao(entity1, entity2);

        expect(compareResult).toEqual(true);
      });

      it('should return false if one entity is null', () => {
        const entity1 = { id: 21632 };
        const entity2 = null;

        const compareResult1 = service.compareIntercorrenciaDaGestacao(entity1, entity2);
        const compareResult2 = service.compareIntercorrenciaDaGestacao(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return false if primaryKey differs', () => {
        const entity1 = { id: 21632 };
        const entity2 = { id: 2557 };

        const compareResult1 = service.compareIntercorrenciaDaGestacao(entity1, entity2);
        const compareResult2 = service.compareIntercorrenciaDaGestacao(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return true if primaryKey matches', () => {
        const entity1 = { id: 21632 };
        const entity2 = { id: 21632 };

        const compareResult1 = service.compareIntercorrenciaDaGestacao(entity1, entity2);
        const compareResult2 = service.compareIntercorrenciaDaGestacao(entity2, entity1);

        expect(compareResult1).toEqual(true);
        expect(compareResult2).toEqual(true);
      });
    });
  });

  afterEach(() => {
    httpMock.verify();
  });
});
