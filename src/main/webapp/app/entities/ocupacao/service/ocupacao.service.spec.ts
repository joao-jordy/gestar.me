import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { IOcupacao } from '../ocupacao.model';
import { sampleWithFullData, sampleWithNewData, sampleWithPartialData, sampleWithRequiredData } from '../ocupacao.test-samples';

import { OcupacaoService } from './ocupacao.service';

const requireRestSample: IOcupacao = {
  ...sampleWithRequiredData,
};

describe('Ocupacao Service', () => {
  let service: OcupacaoService;
  let httpMock: HttpTestingController;
  let expectedResult: IOcupacao | IOcupacao[] | boolean | null;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClientTesting()],
    });
    expectedResult = null;
    service = TestBed.inject(OcupacaoService);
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

    it('should create a Ocupacao', () => {
      const ocupacao = { ...sampleWithNewData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.create(ocupacao).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'POST' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should update a Ocupacao', () => {
      const ocupacao = { ...sampleWithRequiredData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.update(ocupacao).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PUT' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should partial update a Ocupacao', () => {
      const patchObject = { ...sampleWithPartialData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PATCH' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should return a list of Ocupacao', () => {
      const returnedFromService = { ...requireRestSample };

      const expected = { ...sampleWithRequiredData };

      service.query().subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush([returnedFromService]);
      expect(expectedResult).toMatchObject([expected]);
    });

    it('should delete a Ocupacao', () => {
      service.delete(123).subscribe();

      const requests = httpMock.match({ method: 'DELETE' });
      expect(requests).toHaveLength(1);
    });

    describe('addOcupacaoToCollectionIfMissing', () => {
      it('should add a Ocupacao to an empty array', () => {
        const ocupacao: IOcupacao = sampleWithRequiredData;
        expectedResult = service.addOcupacaoToCollectionIfMissing([], ocupacao);
        expect(expectedResult).toEqual([ocupacao]);
      });

      it('should not add a Ocupacao to an array that contains it', () => {
        const ocupacao: IOcupacao = sampleWithRequiredData;
        const ocupacaoCollection: IOcupacao[] = [
          {
            ...ocupacao,
          },
          sampleWithPartialData,
        ];
        expectedResult = service.addOcupacaoToCollectionIfMissing(ocupacaoCollection, ocupacao);
        expect(expectedResult).toHaveLength(2);
      });

      it("should add a Ocupacao to an array that doesn't contain it", () => {
        const ocupacao: IOcupacao = sampleWithRequiredData;
        const ocupacaoCollection: IOcupacao[] = [sampleWithPartialData];
        expectedResult = service.addOcupacaoToCollectionIfMissing(ocupacaoCollection, ocupacao);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(ocupacao);
      });

      it('should add only unique Ocupacao to an array', () => {
        const ocupacaoArray: IOcupacao[] = [sampleWithRequiredData, sampleWithPartialData, sampleWithFullData];
        const ocupacaoCollection: IOcupacao[] = [sampleWithRequiredData];
        expectedResult = service.addOcupacaoToCollectionIfMissing(ocupacaoCollection, ...ocupacaoArray);
        expect(expectedResult).toHaveLength(3);
      });

      it('should accept varargs', () => {
        const ocupacao: IOcupacao = sampleWithRequiredData;
        const ocupacao2: IOcupacao = sampleWithPartialData;
        expectedResult = service.addOcupacaoToCollectionIfMissing([], ocupacao, ocupacao2);
        expect(expectedResult).toEqual([ocupacao, ocupacao2]);
      });

      it('should accept null and undefined values', () => {
        const ocupacao: IOcupacao = sampleWithRequiredData;
        expectedResult = service.addOcupacaoToCollectionIfMissing([], null, ocupacao, undefined);
        expect(expectedResult).toEqual([ocupacao]);
      });

      it('should return initial array if no Ocupacao is added', () => {
        const ocupacaoCollection: IOcupacao[] = [sampleWithRequiredData];
        expectedResult = service.addOcupacaoToCollectionIfMissing(ocupacaoCollection, undefined, null);
        expect(expectedResult).toEqual(ocupacaoCollection);
      });
    });

    describe('compareOcupacao', () => {
      it('should return true if both entities are null', () => {
        const entity1 = null;
        const entity2 = null;

        const compareResult = service.compareOcupacao(entity1, entity2);

        expect(compareResult).toEqual(true);
      });

      it('should return false if one entity is null', () => {
        const entity1 = { id: 28162 };
        const entity2 = null;

        const compareResult1 = service.compareOcupacao(entity1, entity2);
        const compareResult2 = service.compareOcupacao(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return false if primaryKey differs', () => {
        const entity1 = { id: 28162 };
        const entity2 = { id: 19186 };

        const compareResult1 = service.compareOcupacao(entity1, entity2);
        const compareResult2 = service.compareOcupacao(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return true if primaryKey matches', () => {
        const entity1 = { id: 28162 };
        const entity2 = { id: 28162 };

        const compareResult1 = service.compareOcupacao(entity1, entity2);
        const compareResult2 = service.compareOcupacao(entity2, entity1);

        expect(compareResult1).toEqual(true);
        expect(compareResult2).toEqual(true);
      });
    });
  });

  afterEach(() => {
    httpMock.verify();
  });
});
