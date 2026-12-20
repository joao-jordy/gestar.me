import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { INivelDeEscolaridade } from '../nivel-de-escolaridade.model';
import {
  sampleWithFullData,
  sampleWithNewData,
  sampleWithPartialData,
  sampleWithRequiredData,
} from '../nivel-de-escolaridade.test-samples';

import { NivelDeEscolaridadeService } from './nivel-de-escolaridade.service';

const requireRestSample: INivelDeEscolaridade = {
  ...sampleWithRequiredData,
};

describe('NivelDeEscolaridade Service', () => {
  let service: NivelDeEscolaridadeService;
  let httpMock: HttpTestingController;
  let expectedResult: INivelDeEscolaridade | INivelDeEscolaridade[] | boolean | null;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClientTesting()],
    });
    expectedResult = null;
    service = TestBed.inject(NivelDeEscolaridadeService);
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

    it('should create a NivelDeEscolaridade', () => {
      const nivelDeEscolaridade = { ...sampleWithNewData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.create(nivelDeEscolaridade).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'POST' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should update a NivelDeEscolaridade', () => {
      const nivelDeEscolaridade = { ...sampleWithRequiredData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.update(nivelDeEscolaridade).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PUT' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should partial update a NivelDeEscolaridade', () => {
      const patchObject = { ...sampleWithPartialData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PATCH' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should return a list of NivelDeEscolaridade', () => {
      const returnedFromService = { ...requireRestSample };

      const expected = { ...sampleWithRequiredData };

      service.query().subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush([returnedFromService]);
      expect(expectedResult).toMatchObject([expected]);
    });

    it('should delete a NivelDeEscolaridade', () => {
      service.delete(123).subscribe();

      const requests = httpMock.match({ method: 'DELETE' });
      expect(requests).toHaveLength(1);
    });

    describe('addNivelDeEscolaridadeToCollectionIfMissing', () => {
      it('should add a NivelDeEscolaridade to an empty array', () => {
        const nivelDeEscolaridade: INivelDeEscolaridade = sampleWithRequiredData;
        expectedResult = service.addNivelDeEscolaridadeToCollectionIfMissing([], nivelDeEscolaridade);
        expect(expectedResult).toEqual([nivelDeEscolaridade]);
      });

      it('should not add a NivelDeEscolaridade to an array that contains it', () => {
        const nivelDeEscolaridade: INivelDeEscolaridade = sampleWithRequiredData;
        const nivelDeEscolaridadeCollection: INivelDeEscolaridade[] = [
          {
            ...nivelDeEscolaridade,
          },
          sampleWithPartialData,
        ];
        expectedResult = service.addNivelDeEscolaridadeToCollectionIfMissing(nivelDeEscolaridadeCollection, nivelDeEscolaridade);
        expect(expectedResult).toHaveLength(2);
      });

      it("should add a NivelDeEscolaridade to an array that doesn't contain it", () => {
        const nivelDeEscolaridade: INivelDeEscolaridade = sampleWithRequiredData;
        const nivelDeEscolaridadeCollection: INivelDeEscolaridade[] = [sampleWithPartialData];
        expectedResult = service.addNivelDeEscolaridadeToCollectionIfMissing(nivelDeEscolaridadeCollection, nivelDeEscolaridade);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(nivelDeEscolaridade);
      });

      it('should add only unique NivelDeEscolaridade to an array', () => {
        const nivelDeEscolaridadeArray: INivelDeEscolaridade[] = [sampleWithRequiredData, sampleWithPartialData, sampleWithFullData];
        const nivelDeEscolaridadeCollection: INivelDeEscolaridade[] = [sampleWithRequiredData];
        expectedResult = service.addNivelDeEscolaridadeToCollectionIfMissing(nivelDeEscolaridadeCollection, ...nivelDeEscolaridadeArray);
        expect(expectedResult).toHaveLength(3);
      });

      it('should accept varargs', () => {
        const nivelDeEscolaridade: INivelDeEscolaridade = sampleWithRequiredData;
        const nivelDeEscolaridade2: INivelDeEscolaridade = sampleWithPartialData;
        expectedResult = service.addNivelDeEscolaridadeToCollectionIfMissing([], nivelDeEscolaridade, nivelDeEscolaridade2);
        expect(expectedResult).toEqual([nivelDeEscolaridade, nivelDeEscolaridade2]);
      });

      it('should accept null and undefined values', () => {
        const nivelDeEscolaridade: INivelDeEscolaridade = sampleWithRequiredData;
        expectedResult = service.addNivelDeEscolaridadeToCollectionIfMissing([], null, nivelDeEscolaridade, undefined);
        expect(expectedResult).toEqual([nivelDeEscolaridade]);
      });

      it('should return initial array if no NivelDeEscolaridade is added', () => {
        const nivelDeEscolaridadeCollection: INivelDeEscolaridade[] = [sampleWithRequiredData];
        expectedResult = service.addNivelDeEscolaridadeToCollectionIfMissing(nivelDeEscolaridadeCollection, undefined, null);
        expect(expectedResult).toEqual(nivelDeEscolaridadeCollection);
      });
    });

    describe('compareNivelDeEscolaridade', () => {
      it('should return true if both entities are null', () => {
        const entity1 = null;
        const entity2 = null;

        const compareResult = service.compareNivelDeEscolaridade(entity1, entity2);

        expect(compareResult).toEqual(true);
      });

      it('should return false if one entity is null', () => {
        const entity1 = { id: 15347 };
        const entity2 = null;

        const compareResult1 = service.compareNivelDeEscolaridade(entity1, entity2);
        const compareResult2 = service.compareNivelDeEscolaridade(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return false if primaryKey differs', () => {
        const entity1 = { id: 15347 };
        const entity2 = { id: 10382 };

        const compareResult1 = service.compareNivelDeEscolaridade(entity1, entity2);
        const compareResult2 = service.compareNivelDeEscolaridade(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return true if primaryKey matches', () => {
        const entity1 = { id: 15347 };
        const entity2 = { id: 15347 };

        const compareResult1 = service.compareNivelDeEscolaridade(entity1, entity2);
        const compareResult2 = service.compareNivelDeEscolaridade(entity2, entity1);

        expect(compareResult1).toEqual(true);
        expect(compareResult2).toEqual(true);
      });
    });
  });

  afterEach(() => {
    httpMock.verify();
  });
});
