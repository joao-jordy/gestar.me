import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { IIntercorrenciaDoParto } from '../intercorrencia-do-parto.model';
import {
  sampleWithFullData,
  sampleWithNewData,
  sampleWithPartialData,
  sampleWithRequiredData,
} from '../intercorrencia-do-parto.test-samples';

import { IntercorrenciaDoPartoService } from './intercorrencia-do-parto.service';

const requireRestSample: IIntercorrenciaDoParto = {
  ...sampleWithRequiredData,
};

describe('IntercorrenciaDoParto Service', () => {
  let service: IntercorrenciaDoPartoService;
  let httpMock: HttpTestingController;
  let expectedResult: IIntercorrenciaDoParto | IIntercorrenciaDoParto[] | boolean | null;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClientTesting()],
    });
    expectedResult = null;
    service = TestBed.inject(IntercorrenciaDoPartoService);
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

    it('should create a IntercorrenciaDoParto', () => {
      const intercorrenciaDoParto = { ...sampleWithNewData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.create(intercorrenciaDoParto).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'POST' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should update a IntercorrenciaDoParto', () => {
      const intercorrenciaDoParto = { ...sampleWithRequiredData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.update(intercorrenciaDoParto).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PUT' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should partial update a IntercorrenciaDoParto', () => {
      const patchObject = { ...sampleWithPartialData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PATCH' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should return a list of IntercorrenciaDoParto', () => {
      const returnedFromService = { ...requireRestSample };

      const expected = { ...sampleWithRequiredData };

      service.query().subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush([returnedFromService]);
      expect(expectedResult).toMatchObject([expected]);
    });

    it('should delete a IntercorrenciaDoParto', () => {
      service.delete(123).subscribe();

      const requests = httpMock.match({ method: 'DELETE' });
      expect(requests).toHaveLength(1);
    });

    describe('addIntercorrenciaDoPartoToCollectionIfMissing', () => {
      it('should add a IntercorrenciaDoParto to an empty array', () => {
        const intercorrenciaDoParto: IIntercorrenciaDoParto = sampleWithRequiredData;
        expectedResult = service.addIntercorrenciaDoPartoToCollectionIfMissing([], intercorrenciaDoParto);
        expect(expectedResult).toEqual([intercorrenciaDoParto]);
      });

      it('should not add a IntercorrenciaDoParto to an array that contains it', () => {
        const intercorrenciaDoParto: IIntercorrenciaDoParto = sampleWithRequiredData;
        const intercorrenciaDoPartoCollection: IIntercorrenciaDoParto[] = [
          {
            ...intercorrenciaDoParto,
          },
          sampleWithPartialData,
        ];
        expectedResult = service.addIntercorrenciaDoPartoToCollectionIfMissing(intercorrenciaDoPartoCollection, intercorrenciaDoParto);
        expect(expectedResult).toHaveLength(2);
      });

      it("should add a IntercorrenciaDoParto to an array that doesn't contain it", () => {
        const intercorrenciaDoParto: IIntercorrenciaDoParto = sampleWithRequiredData;
        const intercorrenciaDoPartoCollection: IIntercorrenciaDoParto[] = [sampleWithPartialData];
        expectedResult = service.addIntercorrenciaDoPartoToCollectionIfMissing(intercorrenciaDoPartoCollection, intercorrenciaDoParto);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(intercorrenciaDoParto);
      });

      it('should add only unique IntercorrenciaDoParto to an array', () => {
        const intercorrenciaDoPartoArray: IIntercorrenciaDoParto[] = [sampleWithRequiredData, sampleWithPartialData, sampleWithFullData];
        const intercorrenciaDoPartoCollection: IIntercorrenciaDoParto[] = [sampleWithRequiredData];
        expectedResult = service.addIntercorrenciaDoPartoToCollectionIfMissing(
          intercorrenciaDoPartoCollection,
          ...intercorrenciaDoPartoArray,
        );
        expect(expectedResult).toHaveLength(3);
      });

      it('should accept varargs', () => {
        const intercorrenciaDoParto: IIntercorrenciaDoParto = sampleWithRequiredData;
        const intercorrenciaDoParto2: IIntercorrenciaDoParto = sampleWithPartialData;
        expectedResult = service.addIntercorrenciaDoPartoToCollectionIfMissing([], intercorrenciaDoParto, intercorrenciaDoParto2);
        expect(expectedResult).toEqual([intercorrenciaDoParto, intercorrenciaDoParto2]);
      });

      it('should accept null and undefined values', () => {
        const intercorrenciaDoParto: IIntercorrenciaDoParto = sampleWithRequiredData;
        expectedResult = service.addIntercorrenciaDoPartoToCollectionIfMissing([], null, intercorrenciaDoParto, undefined);
        expect(expectedResult).toEqual([intercorrenciaDoParto]);
      });

      it('should return initial array if no IntercorrenciaDoParto is added', () => {
        const intercorrenciaDoPartoCollection: IIntercorrenciaDoParto[] = [sampleWithRequiredData];
        expectedResult = service.addIntercorrenciaDoPartoToCollectionIfMissing(intercorrenciaDoPartoCollection, undefined, null);
        expect(expectedResult).toEqual(intercorrenciaDoPartoCollection);
      });
    });

    describe('compareIntercorrenciaDoParto', () => {
      it('should return true if both entities are null', () => {
        const entity1 = null;
        const entity2 = null;

        const compareResult = service.compareIntercorrenciaDoParto(entity1, entity2);

        expect(compareResult).toEqual(true);
      });

      it('should return false if one entity is null', () => {
        const entity1 = { id: 18540 };
        const entity2 = null;

        const compareResult1 = service.compareIntercorrenciaDoParto(entity1, entity2);
        const compareResult2 = service.compareIntercorrenciaDoParto(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return false if primaryKey differs', () => {
        const entity1 = { id: 18540 };
        const entity2 = { id: 31141 };

        const compareResult1 = service.compareIntercorrenciaDoParto(entity1, entity2);
        const compareResult2 = service.compareIntercorrenciaDoParto(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return true if primaryKey matches', () => {
        const entity1 = { id: 18540 };
        const entity2 = { id: 18540 };

        const compareResult1 = service.compareIntercorrenciaDoParto(entity1, entity2);
        const compareResult2 = service.compareIntercorrenciaDoParto(entity2, entity1);

        expect(compareResult1).toEqual(true);
        expect(compareResult2).toEqual(true);
      });
    });
  });

  afterEach(() => {
    httpMock.verify();
  });
});
