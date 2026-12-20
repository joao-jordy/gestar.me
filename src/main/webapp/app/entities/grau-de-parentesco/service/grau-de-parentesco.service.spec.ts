import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { IGrauDeParentesco } from '../grau-de-parentesco.model';
import { sampleWithFullData, sampleWithNewData, sampleWithPartialData, sampleWithRequiredData } from '../grau-de-parentesco.test-samples';

import { GrauDeParentescoService } from './grau-de-parentesco.service';

const requireRestSample: IGrauDeParentesco = {
  ...sampleWithRequiredData,
};

describe('GrauDeParentesco Service', () => {
  let service: GrauDeParentescoService;
  let httpMock: HttpTestingController;
  let expectedResult: IGrauDeParentesco | IGrauDeParentesco[] | boolean | null;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClientTesting()],
    });
    expectedResult = null;
    service = TestBed.inject(GrauDeParentescoService);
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

    it('should create a GrauDeParentesco', () => {
      const grauDeParentesco = { ...sampleWithNewData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.create(grauDeParentesco).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'POST' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should update a GrauDeParentesco', () => {
      const grauDeParentesco = { ...sampleWithRequiredData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.update(grauDeParentesco).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PUT' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should partial update a GrauDeParentesco', () => {
      const patchObject = { ...sampleWithPartialData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PATCH' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should return a list of GrauDeParentesco', () => {
      const returnedFromService = { ...requireRestSample };

      const expected = { ...sampleWithRequiredData };

      service.query().subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush([returnedFromService]);
      expect(expectedResult).toMatchObject([expected]);
    });

    it('should delete a GrauDeParentesco', () => {
      service.delete(123).subscribe();

      const requests = httpMock.match({ method: 'DELETE' });
      expect(requests).toHaveLength(1);
    });

    describe('addGrauDeParentescoToCollectionIfMissing', () => {
      it('should add a GrauDeParentesco to an empty array', () => {
        const grauDeParentesco: IGrauDeParentesco = sampleWithRequiredData;
        expectedResult = service.addGrauDeParentescoToCollectionIfMissing([], grauDeParentesco);
        expect(expectedResult).toEqual([grauDeParentesco]);
      });

      it('should not add a GrauDeParentesco to an array that contains it', () => {
        const grauDeParentesco: IGrauDeParentesco = sampleWithRequiredData;
        const grauDeParentescoCollection: IGrauDeParentesco[] = [
          {
            ...grauDeParentesco,
          },
          sampleWithPartialData,
        ];
        expectedResult = service.addGrauDeParentescoToCollectionIfMissing(grauDeParentescoCollection, grauDeParentesco);
        expect(expectedResult).toHaveLength(2);
      });

      it("should add a GrauDeParentesco to an array that doesn't contain it", () => {
        const grauDeParentesco: IGrauDeParentesco = sampleWithRequiredData;
        const grauDeParentescoCollection: IGrauDeParentesco[] = [sampleWithPartialData];
        expectedResult = service.addGrauDeParentescoToCollectionIfMissing(grauDeParentescoCollection, grauDeParentesco);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(grauDeParentesco);
      });

      it('should add only unique GrauDeParentesco to an array', () => {
        const grauDeParentescoArray: IGrauDeParentesco[] = [sampleWithRequiredData, sampleWithPartialData, sampleWithFullData];
        const grauDeParentescoCollection: IGrauDeParentesco[] = [sampleWithRequiredData];
        expectedResult = service.addGrauDeParentescoToCollectionIfMissing(grauDeParentescoCollection, ...grauDeParentescoArray);
        expect(expectedResult).toHaveLength(3);
      });

      it('should accept varargs', () => {
        const grauDeParentesco: IGrauDeParentesco = sampleWithRequiredData;
        const grauDeParentesco2: IGrauDeParentesco = sampleWithPartialData;
        expectedResult = service.addGrauDeParentescoToCollectionIfMissing([], grauDeParentesco, grauDeParentesco2);
        expect(expectedResult).toEqual([grauDeParentesco, grauDeParentesco2]);
      });

      it('should accept null and undefined values', () => {
        const grauDeParentesco: IGrauDeParentesco = sampleWithRequiredData;
        expectedResult = service.addGrauDeParentescoToCollectionIfMissing([], null, grauDeParentesco, undefined);
        expect(expectedResult).toEqual([grauDeParentesco]);
      });

      it('should return initial array if no GrauDeParentesco is added', () => {
        const grauDeParentescoCollection: IGrauDeParentesco[] = [sampleWithRequiredData];
        expectedResult = service.addGrauDeParentescoToCollectionIfMissing(grauDeParentescoCollection, undefined, null);
        expect(expectedResult).toEqual(grauDeParentescoCollection);
      });
    });

    describe('compareGrauDeParentesco', () => {
      it('should return true if both entities are null', () => {
        const entity1 = null;
        const entity2 = null;

        const compareResult = service.compareGrauDeParentesco(entity1, entity2);

        expect(compareResult).toEqual(true);
      });

      it('should return false if one entity is null', () => {
        const entity1 = { id: 19789 };
        const entity2 = null;

        const compareResult1 = service.compareGrauDeParentesco(entity1, entity2);
        const compareResult2 = service.compareGrauDeParentesco(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return false if primaryKey differs', () => {
        const entity1 = { id: 19789 };
        const entity2 = { id: 19912 };

        const compareResult1 = service.compareGrauDeParentesco(entity1, entity2);
        const compareResult2 = service.compareGrauDeParentesco(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return true if primaryKey matches', () => {
        const entity1 = { id: 19789 };
        const entity2 = { id: 19789 };

        const compareResult1 = service.compareGrauDeParentesco(entity1, entity2);
        const compareResult2 = service.compareGrauDeParentesco(entity2, entity1);

        expect(compareResult1).toEqual(true);
        expect(compareResult2).toEqual(true);
      });
    });
  });

  afterEach(() => {
    httpMock.verify();
  });
});
