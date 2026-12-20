import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { IIndicacaoDeCesarea } from '../indicacao-de-cesarea.model';
import { sampleWithFullData, sampleWithNewData, sampleWithPartialData, sampleWithRequiredData } from '../indicacao-de-cesarea.test-samples';

import { IndicacaoDeCesareaService } from './indicacao-de-cesarea.service';

const requireRestSample: IIndicacaoDeCesarea = {
  ...sampleWithRequiredData,
};

describe('IndicacaoDeCesarea Service', () => {
  let service: IndicacaoDeCesareaService;
  let httpMock: HttpTestingController;
  let expectedResult: IIndicacaoDeCesarea | IIndicacaoDeCesarea[] | boolean | null;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClientTesting()],
    });
    expectedResult = null;
    service = TestBed.inject(IndicacaoDeCesareaService);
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

    it('should create a IndicacaoDeCesarea', () => {
      const indicacaoDeCesarea = { ...sampleWithNewData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.create(indicacaoDeCesarea).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'POST' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should update a IndicacaoDeCesarea', () => {
      const indicacaoDeCesarea = { ...sampleWithRequiredData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.update(indicacaoDeCesarea).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PUT' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should partial update a IndicacaoDeCesarea', () => {
      const patchObject = { ...sampleWithPartialData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PATCH' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should return a list of IndicacaoDeCesarea', () => {
      const returnedFromService = { ...requireRestSample };

      const expected = { ...sampleWithRequiredData };

      service.query().subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush([returnedFromService]);
      expect(expectedResult).toMatchObject([expected]);
    });

    it('should delete a IndicacaoDeCesarea', () => {
      service.delete(123).subscribe();

      const requests = httpMock.match({ method: 'DELETE' });
      expect(requests).toHaveLength(1);
    });

    describe('addIndicacaoDeCesareaToCollectionIfMissing', () => {
      it('should add a IndicacaoDeCesarea to an empty array', () => {
        const indicacaoDeCesarea: IIndicacaoDeCesarea = sampleWithRequiredData;
        expectedResult = service.addIndicacaoDeCesareaToCollectionIfMissing([], indicacaoDeCesarea);
        expect(expectedResult).toEqual([indicacaoDeCesarea]);
      });

      it('should not add a IndicacaoDeCesarea to an array that contains it', () => {
        const indicacaoDeCesarea: IIndicacaoDeCesarea = sampleWithRequiredData;
        const indicacaoDeCesareaCollection: IIndicacaoDeCesarea[] = [
          {
            ...indicacaoDeCesarea,
          },
          sampleWithPartialData,
        ];
        expectedResult = service.addIndicacaoDeCesareaToCollectionIfMissing(indicacaoDeCesareaCollection, indicacaoDeCesarea);
        expect(expectedResult).toHaveLength(2);
      });

      it("should add a IndicacaoDeCesarea to an array that doesn't contain it", () => {
        const indicacaoDeCesarea: IIndicacaoDeCesarea = sampleWithRequiredData;
        const indicacaoDeCesareaCollection: IIndicacaoDeCesarea[] = [sampleWithPartialData];
        expectedResult = service.addIndicacaoDeCesareaToCollectionIfMissing(indicacaoDeCesareaCollection, indicacaoDeCesarea);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(indicacaoDeCesarea);
      });

      it('should add only unique IndicacaoDeCesarea to an array', () => {
        const indicacaoDeCesareaArray: IIndicacaoDeCesarea[] = [sampleWithRequiredData, sampleWithPartialData, sampleWithFullData];
        const indicacaoDeCesareaCollection: IIndicacaoDeCesarea[] = [sampleWithRequiredData];
        expectedResult = service.addIndicacaoDeCesareaToCollectionIfMissing(indicacaoDeCesareaCollection, ...indicacaoDeCesareaArray);
        expect(expectedResult).toHaveLength(3);
      });

      it('should accept varargs', () => {
        const indicacaoDeCesarea: IIndicacaoDeCesarea = sampleWithRequiredData;
        const indicacaoDeCesarea2: IIndicacaoDeCesarea = sampleWithPartialData;
        expectedResult = service.addIndicacaoDeCesareaToCollectionIfMissing([], indicacaoDeCesarea, indicacaoDeCesarea2);
        expect(expectedResult).toEqual([indicacaoDeCesarea, indicacaoDeCesarea2]);
      });

      it('should accept null and undefined values', () => {
        const indicacaoDeCesarea: IIndicacaoDeCesarea = sampleWithRequiredData;
        expectedResult = service.addIndicacaoDeCesareaToCollectionIfMissing([], null, indicacaoDeCesarea, undefined);
        expect(expectedResult).toEqual([indicacaoDeCesarea]);
      });

      it('should return initial array if no IndicacaoDeCesarea is added', () => {
        const indicacaoDeCesareaCollection: IIndicacaoDeCesarea[] = [sampleWithRequiredData];
        expectedResult = service.addIndicacaoDeCesareaToCollectionIfMissing(indicacaoDeCesareaCollection, undefined, null);
        expect(expectedResult).toEqual(indicacaoDeCesareaCollection);
      });
    });

    describe('compareIndicacaoDeCesarea', () => {
      it('should return true if both entities are null', () => {
        const entity1 = null;
        const entity2 = null;

        const compareResult = service.compareIndicacaoDeCesarea(entity1, entity2);

        expect(compareResult).toEqual(true);
      });

      it('should return false if one entity is null', () => {
        const entity1 = { id: 7884 };
        const entity2 = null;

        const compareResult1 = service.compareIndicacaoDeCesarea(entity1, entity2);
        const compareResult2 = service.compareIndicacaoDeCesarea(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return false if primaryKey differs', () => {
        const entity1 = { id: 7884 };
        const entity2 = { id: 13632 };

        const compareResult1 = service.compareIndicacaoDeCesarea(entity1, entity2);
        const compareResult2 = service.compareIndicacaoDeCesarea(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return true if primaryKey matches', () => {
        const entity1 = { id: 7884 };
        const entity2 = { id: 7884 };

        const compareResult1 = service.compareIndicacaoDeCesarea(entity1, entity2);
        const compareResult2 = service.compareIndicacaoDeCesarea(entity2, entity1);

        expect(compareResult1).toEqual(true);
        expect(compareResult2).toEqual(true);
      });
    });
  });

  afterEach(() => {
    httpMock.verify();
  });
});
