import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { IBebe } from '../bebe.model';
import { sampleWithFullData, sampleWithNewData, sampleWithPartialData, sampleWithRequiredData } from '../bebe.test-samples';

import { BebeService } from './bebe.service';

const requireRestSample: IBebe = {
  ...sampleWithRequiredData,
};

describe('Bebe Service', () => {
  let service: BebeService;
  let httpMock: HttpTestingController;
  let expectedResult: IBebe | IBebe[] | boolean | null;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClientTesting()],
    });
    expectedResult = null;
    service = TestBed.inject(BebeService);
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

    it('should create a Bebe', () => {
      const bebe = { ...sampleWithNewData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.create(bebe).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'POST' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should update a Bebe', () => {
      const bebe = { ...sampleWithRequiredData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.update(bebe).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PUT' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should partial update a Bebe', () => {
      const patchObject = { ...sampleWithPartialData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PATCH' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should return a list of Bebe', () => {
      const returnedFromService = { ...requireRestSample };

      const expected = { ...sampleWithRequiredData };

      service.query().subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush([returnedFromService]);
      expect(expectedResult).toMatchObject([expected]);
    });

    it('should delete a Bebe', () => {
      service.delete(123).subscribe();

      const requests = httpMock.match({ method: 'DELETE' });
      expect(requests).toHaveLength(1);
    });

    describe('addBebeToCollectionIfMissing', () => {
      it('should add a Bebe to an empty array', () => {
        const bebe: IBebe = sampleWithRequiredData;
        expectedResult = service.addBebeToCollectionIfMissing([], bebe);
        expect(expectedResult).toEqual([bebe]);
      });

      it('should not add a Bebe to an array that contains it', () => {
        const bebe: IBebe = sampleWithRequiredData;
        const bebeCollection: IBebe[] = [
          {
            ...bebe,
          },
          sampleWithPartialData,
        ];
        expectedResult = service.addBebeToCollectionIfMissing(bebeCollection, bebe);
        expect(expectedResult).toHaveLength(2);
      });

      it("should add a Bebe to an array that doesn't contain it", () => {
        const bebe: IBebe = sampleWithRequiredData;
        const bebeCollection: IBebe[] = [sampleWithPartialData];
        expectedResult = service.addBebeToCollectionIfMissing(bebeCollection, bebe);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(bebe);
      });

      it('should add only unique Bebe to an array', () => {
        const bebeArray: IBebe[] = [sampleWithRequiredData, sampleWithPartialData, sampleWithFullData];
        const bebeCollection: IBebe[] = [sampleWithRequiredData];
        expectedResult = service.addBebeToCollectionIfMissing(bebeCollection, ...bebeArray);
        expect(expectedResult).toHaveLength(3);
      });

      it('should accept varargs', () => {
        const bebe: IBebe = sampleWithRequiredData;
        const bebe2: IBebe = sampleWithPartialData;
        expectedResult = service.addBebeToCollectionIfMissing([], bebe, bebe2);
        expect(expectedResult).toEqual([bebe, bebe2]);
      });

      it('should accept null and undefined values', () => {
        const bebe: IBebe = sampleWithRequiredData;
        expectedResult = service.addBebeToCollectionIfMissing([], null, bebe, undefined);
        expect(expectedResult).toEqual([bebe]);
      });

      it('should return initial array if no Bebe is added', () => {
        const bebeCollection: IBebe[] = [sampleWithRequiredData];
        expectedResult = service.addBebeToCollectionIfMissing(bebeCollection, undefined, null);
        expect(expectedResult).toEqual(bebeCollection);
      });
    });

    describe('compareBebe', () => {
      it('should return true if both entities are null', () => {
        const entity1 = null;
        const entity2 = null;

        const compareResult = service.compareBebe(entity1, entity2);

        expect(compareResult).toEqual(true);
      });

      it('should return false if one entity is null', () => {
        const entity1 = { id: 30257 };
        const entity2 = null;

        const compareResult1 = service.compareBebe(entity1, entity2);
        const compareResult2 = service.compareBebe(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return false if primaryKey differs', () => {
        const entity1 = { id: 30257 };
        const entity2 = { id: 1820 };

        const compareResult1 = service.compareBebe(entity1, entity2);
        const compareResult2 = service.compareBebe(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return true if primaryKey matches', () => {
        const entity1 = { id: 30257 };
        const entity2 = { id: 30257 };

        const compareResult1 = service.compareBebe(entity1, entity2);
        const compareResult2 = service.compareBebe(entity2, entity1);

        expect(compareResult1).toEqual(true);
        expect(compareResult2).toEqual(true);
      });
    });
  });

  afterEach(() => {
    httpMock.verify();
  });
});
