import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { IEstadoCivil } from '../estado-civil.model';
import { sampleWithFullData, sampleWithNewData, sampleWithPartialData, sampleWithRequiredData } from '../estado-civil.test-samples';

import { EstadoCivilService } from './estado-civil.service';

const requireRestSample: IEstadoCivil = {
  ...sampleWithRequiredData,
};

describe('EstadoCivil Service', () => {
  let service: EstadoCivilService;
  let httpMock: HttpTestingController;
  let expectedResult: IEstadoCivil | IEstadoCivil[] | boolean | null;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClientTesting()],
    });
    expectedResult = null;
    service = TestBed.inject(EstadoCivilService);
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

    it('should create a EstadoCivil', () => {
      const estadoCivil = { ...sampleWithNewData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.create(estadoCivil).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'POST' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should update a EstadoCivil', () => {
      const estadoCivil = { ...sampleWithRequiredData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.update(estadoCivil).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PUT' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should partial update a EstadoCivil', () => {
      const patchObject = { ...sampleWithPartialData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PATCH' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should return a list of EstadoCivil', () => {
      const returnedFromService = { ...requireRestSample };

      const expected = { ...sampleWithRequiredData };

      service.query().subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush([returnedFromService]);
      expect(expectedResult).toMatchObject([expected]);
    });

    it('should delete a EstadoCivil', () => {
      service.delete(123).subscribe();

      const requests = httpMock.match({ method: 'DELETE' });
      expect(requests).toHaveLength(1);
    });

    describe('addEstadoCivilToCollectionIfMissing', () => {
      it('should add a EstadoCivil to an empty array', () => {
        const estadoCivil: IEstadoCivil = sampleWithRequiredData;
        expectedResult = service.addEstadoCivilToCollectionIfMissing([], estadoCivil);
        expect(expectedResult).toEqual([estadoCivil]);
      });

      it('should not add a EstadoCivil to an array that contains it', () => {
        const estadoCivil: IEstadoCivil = sampleWithRequiredData;
        const estadoCivilCollection: IEstadoCivil[] = [
          {
            ...estadoCivil,
          },
          sampleWithPartialData,
        ];
        expectedResult = service.addEstadoCivilToCollectionIfMissing(estadoCivilCollection, estadoCivil);
        expect(expectedResult).toHaveLength(2);
      });

      it("should add a EstadoCivil to an array that doesn't contain it", () => {
        const estadoCivil: IEstadoCivil = sampleWithRequiredData;
        const estadoCivilCollection: IEstadoCivil[] = [sampleWithPartialData];
        expectedResult = service.addEstadoCivilToCollectionIfMissing(estadoCivilCollection, estadoCivil);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(estadoCivil);
      });

      it('should add only unique EstadoCivil to an array', () => {
        const estadoCivilArray: IEstadoCivil[] = [sampleWithRequiredData, sampleWithPartialData, sampleWithFullData];
        const estadoCivilCollection: IEstadoCivil[] = [sampleWithRequiredData];
        expectedResult = service.addEstadoCivilToCollectionIfMissing(estadoCivilCollection, ...estadoCivilArray);
        expect(expectedResult).toHaveLength(3);
      });

      it('should accept varargs', () => {
        const estadoCivil: IEstadoCivil = sampleWithRequiredData;
        const estadoCivil2: IEstadoCivil = sampleWithPartialData;
        expectedResult = service.addEstadoCivilToCollectionIfMissing([], estadoCivil, estadoCivil2);
        expect(expectedResult).toEqual([estadoCivil, estadoCivil2]);
      });

      it('should accept null and undefined values', () => {
        const estadoCivil: IEstadoCivil = sampleWithRequiredData;
        expectedResult = service.addEstadoCivilToCollectionIfMissing([], null, estadoCivil, undefined);
        expect(expectedResult).toEqual([estadoCivil]);
      });

      it('should return initial array if no EstadoCivil is added', () => {
        const estadoCivilCollection: IEstadoCivil[] = [sampleWithRequiredData];
        expectedResult = service.addEstadoCivilToCollectionIfMissing(estadoCivilCollection, undefined, null);
        expect(expectedResult).toEqual(estadoCivilCollection);
      });
    });

    describe('compareEstadoCivil', () => {
      it('should return true if both entities are null', () => {
        const entity1 = null;
        const entity2 = null;

        const compareResult = service.compareEstadoCivil(entity1, entity2);

        expect(compareResult).toEqual(true);
      });

      it('should return false if one entity is null', () => {
        const entity1 = { id: 13935 };
        const entity2 = null;

        const compareResult1 = service.compareEstadoCivil(entity1, entity2);
        const compareResult2 = service.compareEstadoCivil(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return false if primaryKey differs', () => {
        const entity1 = { id: 13935 };
        const entity2 = { id: 6149 };

        const compareResult1 = service.compareEstadoCivil(entity1, entity2);
        const compareResult2 = service.compareEstadoCivil(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return true if primaryKey matches', () => {
        const entity1 = { id: 13935 };
        const entity2 = { id: 13935 };

        const compareResult1 = service.compareEstadoCivil(entity1, entity2);
        const compareResult2 = service.compareEstadoCivil(entity2, entity1);

        expect(compareResult1).toEqual(true);
        expect(compareResult2).toEqual(true);
      });
    });
  });

  afterEach(() => {
    httpMock.verify();
  });
});
