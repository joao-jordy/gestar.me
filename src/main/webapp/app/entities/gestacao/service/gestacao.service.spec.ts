import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { IGestacao } from '../gestacao.model';
import { sampleWithFullData, sampleWithNewData, sampleWithPartialData, sampleWithRequiredData } from '../gestacao.test-samples';

import { GestacaoService, RestGestacao } from './gestacao.service';

const requireRestSample: RestGestacao = {
  ...sampleWithRequiredData,
  dataUltimaMenstruacao: sampleWithRequiredData.dataUltimaMenstruacao?.toJSON(),
  dataDePartoProvavel: sampleWithRequiredData.dataDePartoProvavel?.toJSON(),
  dataDePartoUltrassom: sampleWithRequiredData.dataDePartoUltrassom?.toJSON(),
};

describe('Gestacao Service', () => {
  let service: GestacaoService;
  let httpMock: HttpTestingController;
  let expectedResult: IGestacao | IGestacao[] | boolean | null;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClientTesting()],
    });
    expectedResult = null;
    service = TestBed.inject(GestacaoService);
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

    it('should create a Gestacao', () => {
      const gestacao = { ...sampleWithNewData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.create(gestacao).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'POST' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should update a Gestacao', () => {
      const gestacao = { ...sampleWithRequiredData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.update(gestacao).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PUT' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should partial update a Gestacao', () => {
      const patchObject = { ...sampleWithPartialData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PATCH' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should return a list of Gestacao', () => {
      const returnedFromService = { ...requireRestSample };

      const expected = { ...sampleWithRequiredData };

      service.query().subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush([returnedFromService]);
      expect(expectedResult).toMatchObject([expected]);
    });

    it('should delete a Gestacao', () => {
      service.delete(123).subscribe();

      const requests = httpMock.match({ method: 'DELETE' });
      expect(requests).toHaveLength(1);
    });

    describe('addGestacaoToCollectionIfMissing', () => {
      it('should add a Gestacao to an empty array', () => {
        const gestacao: IGestacao = sampleWithRequiredData;
        expectedResult = service.addGestacaoToCollectionIfMissing([], gestacao);
        expect(expectedResult).toEqual([gestacao]);
      });

      it('should not add a Gestacao to an array that contains it', () => {
        const gestacao: IGestacao = sampleWithRequiredData;
        const gestacaoCollection: IGestacao[] = [
          {
            ...gestacao,
          },
          sampleWithPartialData,
        ];
        expectedResult = service.addGestacaoToCollectionIfMissing(gestacaoCollection, gestacao);
        expect(expectedResult).toHaveLength(2);
      });

      it("should add a Gestacao to an array that doesn't contain it", () => {
        const gestacao: IGestacao = sampleWithRequiredData;
        const gestacaoCollection: IGestacao[] = [sampleWithPartialData];
        expectedResult = service.addGestacaoToCollectionIfMissing(gestacaoCollection, gestacao);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(gestacao);
      });

      it('should add only unique Gestacao to an array', () => {
        const gestacaoArray: IGestacao[] = [sampleWithRequiredData, sampleWithPartialData, sampleWithFullData];
        const gestacaoCollection: IGestacao[] = [sampleWithRequiredData];
        expectedResult = service.addGestacaoToCollectionIfMissing(gestacaoCollection, ...gestacaoArray);
        expect(expectedResult).toHaveLength(3);
      });

      it('should accept varargs', () => {
        const gestacao: IGestacao = sampleWithRequiredData;
        const gestacao2: IGestacao = sampleWithPartialData;
        expectedResult = service.addGestacaoToCollectionIfMissing([], gestacao, gestacao2);
        expect(expectedResult).toEqual([gestacao, gestacao2]);
      });

      it('should accept null and undefined values', () => {
        const gestacao: IGestacao = sampleWithRequiredData;
        expectedResult = service.addGestacaoToCollectionIfMissing([], null, gestacao, undefined);
        expect(expectedResult).toEqual([gestacao]);
      });

      it('should return initial array if no Gestacao is added', () => {
        const gestacaoCollection: IGestacao[] = [sampleWithRequiredData];
        expectedResult = service.addGestacaoToCollectionIfMissing(gestacaoCollection, undefined, null);
        expect(expectedResult).toEqual(gestacaoCollection);
      });
    });

    describe('compareGestacao', () => {
      it('should return true if both entities are null', () => {
        const entity1 = null;
        const entity2 = null;

        const compareResult = service.compareGestacao(entity1, entity2);

        expect(compareResult).toEqual(true);
      });

      it('should return false if one entity is null', () => {
        const entity1 = { id: 8948 };
        const entity2 = null;

        const compareResult1 = service.compareGestacao(entity1, entity2);
        const compareResult2 = service.compareGestacao(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return false if primaryKey differs', () => {
        const entity1 = { id: 8948 };
        const entity2 = { id: 7782 };

        const compareResult1 = service.compareGestacao(entity1, entity2);
        const compareResult2 = service.compareGestacao(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return true if primaryKey matches', () => {
        const entity1 = { id: 8948 };
        const entity2 = { id: 8948 };

        const compareResult1 = service.compareGestacao(entity1, entity2);
        const compareResult2 = service.compareGestacao(entity2, entity1);

        expect(compareResult1).toEqual(true);
        expect(compareResult2).toEqual(true);
      });
    });
  });

  afterEach(() => {
    httpMock.verify();
  });
});
