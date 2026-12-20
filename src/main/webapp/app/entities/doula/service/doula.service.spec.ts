import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { IDoula } from '../doula.model';
import { sampleWithFullData, sampleWithNewData, sampleWithPartialData, sampleWithRequiredData } from '../doula.test-samples';

import { DoulaService } from './doula.service';

const requireRestSample: IDoula = {
  ...sampleWithRequiredData,
};

describe('Doula Service', () => {
  let service: DoulaService;
  let httpMock: HttpTestingController;
  let expectedResult: IDoula | IDoula[] | boolean | null;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClientTesting()],
    });
    expectedResult = null;
    service = TestBed.inject(DoulaService);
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

    it('should create a Doula', () => {
      const doula = { ...sampleWithNewData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.create(doula).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'POST' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should update a Doula', () => {
      const doula = { ...sampleWithRequiredData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.update(doula).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PUT' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should partial update a Doula', () => {
      const patchObject = { ...sampleWithPartialData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PATCH' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should return a list of Doula', () => {
      const returnedFromService = { ...requireRestSample };

      const expected = { ...sampleWithRequiredData };

      service.query().subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush([returnedFromService]);
      expect(expectedResult).toMatchObject([expected]);
    });

    it('should delete a Doula', () => {
      service.delete(123).subscribe();

      const requests = httpMock.match({ method: 'DELETE' });
      expect(requests).toHaveLength(1);
    });

    describe('addDoulaToCollectionIfMissing', () => {
      it('should add a Doula to an empty array', () => {
        const doula: IDoula = sampleWithRequiredData;
        expectedResult = service.addDoulaToCollectionIfMissing([], doula);
        expect(expectedResult).toEqual([doula]);
      });

      it('should not add a Doula to an array that contains it', () => {
        const doula: IDoula = sampleWithRequiredData;
        const doulaCollection: IDoula[] = [
          {
            ...doula,
          },
          sampleWithPartialData,
        ];
        expectedResult = service.addDoulaToCollectionIfMissing(doulaCollection, doula);
        expect(expectedResult).toHaveLength(2);
      });

      it("should add a Doula to an array that doesn't contain it", () => {
        const doula: IDoula = sampleWithRequiredData;
        const doulaCollection: IDoula[] = [sampleWithPartialData];
        expectedResult = service.addDoulaToCollectionIfMissing(doulaCollection, doula);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(doula);
      });

      it('should add only unique Doula to an array', () => {
        const doulaArray: IDoula[] = [sampleWithRequiredData, sampleWithPartialData, sampleWithFullData];
        const doulaCollection: IDoula[] = [sampleWithRequiredData];
        expectedResult = service.addDoulaToCollectionIfMissing(doulaCollection, ...doulaArray);
        expect(expectedResult).toHaveLength(3);
      });

      it('should accept varargs', () => {
        const doula: IDoula = sampleWithRequiredData;
        const doula2: IDoula = sampleWithPartialData;
        expectedResult = service.addDoulaToCollectionIfMissing([], doula, doula2);
        expect(expectedResult).toEqual([doula, doula2]);
      });

      it('should accept null and undefined values', () => {
        const doula: IDoula = sampleWithRequiredData;
        expectedResult = service.addDoulaToCollectionIfMissing([], null, doula, undefined);
        expect(expectedResult).toEqual([doula]);
      });

      it('should return initial array if no Doula is added', () => {
        const doulaCollection: IDoula[] = [sampleWithRequiredData];
        expectedResult = service.addDoulaToCollectionIfMissing(doulaCollection, undefined, null);
        expect(expectedResult).toEqual(doulaCollection);
      });
    });

    describe('compareDoula', () => {
      it('should return true if both entities are null', () => {
        const entity1 = null;
        const entity2 = null;

        const compareResult = service.compareDoula(entity1, entity2);

        expect(compareResult).toEqual(true);
      });

      it('should return false if one entity is null', () => {
        const entity1 = { id: 359 };
        const entity2 = null;

        const compareResult1 = service.compareDoula(entity1, entity2);
        const compareResult2 = service.compareDoula(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return false if primaryKey differs', () => {
        const entity1 = { id: 359 };
        const entity2 = { id: 4238 };

        const compareResult1 = service.compareDoula(entity1, entity2);
        const compareResult2 = service.compareDoula(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return true if primaryKey matches', () => {
        const entity1 = { id: 359 };
        const entity2 = { id: 359 };

        const compareResult1 = service.compareDoula(entity1, entity2);
        const compareResult2 = service.compareDoula(entity2, entity1);

        expect(compareResult1).toEqual(true);
        expect(compareResult2).toEqual(true);
      });
    });
  });

  afterEach(() => {
    httpMock.verify();
  });
});
