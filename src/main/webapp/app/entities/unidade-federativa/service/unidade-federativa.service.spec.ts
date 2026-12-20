import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { IUnidadeFederativa } from '../unidade-federativa.model';
import { sampleWithFullData, sampleWithNewData, sampleWithPartialData, sampleWithRequiredData } from '../unidade-federativa.test-samples';

import { UnidadeFederativaService } from './unidade-federativa.service';

const requireRestSample: IUnidadeFederativa = {
  ...sampleWithRequiredData,
};

describe('UnidadeFederativa Service', () => {
  let service: UnidadeFederativaService;
  let httpMock: HttpTestingController;
  let expectedResult: IUnidadeFederativa | IUnidadeFederativa[] | boolean | null;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClientTesting()],
    });
    expectedResult = null;
    service = TestBed.inject(UnidadeFederativaService);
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

    it('should create a UnidadeFederativa', () => {
      const unidadeFederativa = { ...sampleWithNewData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.create(unidadeFederativa).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'POST' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should update a UnidadeFederativa', () => {
      const unidadeFederativa = { ...sampleWithRequiredData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.update(unidadeFederativa).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PUT' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should partial update a UnidadeFederativa', () => {
      const patchObject = { ...sampleWithPartialData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PATCH' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should return a list of UnidadeFederativa', () => {
      const returnedFromService = { ...requireRestSample };

      const expected = { ...sampleWithRequiredData };

      service.query().subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush([returnedFromService]);
      expect(expectedResult).toMatchObject([expected]);
    });

    it('should delete a UnidadeFederativa', () => {
      service.delete(123).subscribe();

      const requests = httpMock.match({ method: 'DELETE' });
      expect(requests).toHaveLength(1);
    });

    describe('addUnidadeFederativaToCollectionIfMissing', () => {
      it('should add a UnidadeFederativa to an empty array', () => {
        const unidadeFederativa: IUnidadeFederativa = sampleWithRequiredData;
        expectedResult = service.addUnidadeFederativaToCollectionIfMissing([], unidadeFederativa);
        expect(expectedResult).toEqual([unidadeFederativa]);
      });

      it('should not add a UnidadeFederativa to an array that contains it', () => {
        const unidadeFederativa: IUnidadeFederativa = sampleWithRequiredData;
        const unidadeFederativaCollection: IUnidadeFederativa[] = [
          {
            ...unidadeFederativa,
          },
          sampleWithPartialData,
        ];
        expectedResult = service.addUnidadeFederativaToCollectionIfMissing(unidadeFederativaCollection, unidadeFederativa);
        expect(expectedResult).toHaveLength(2);
      });

      it("should add a UnidadeFederativa to an array that doesn't contain it", () => {
        const unidadeFederativa: IUnidadeFederativa = sampleWithRequiredData;
        const unidadeFederativaCollection: IUnidadeFederativa[] = [sampleWithPartialData];
        expectedResult = service.addUnidadeFederativaToCollectionIfMissing(unidadeFederativaCollection, unidadeFederativa);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(unidadeFederativa);
      });

      it('should add only unique UnidadeFederativa to an array', () => {
        const unidadeFederativaArray: IUnidadeFederativa[] = [sampleWithRequiredData, sampleWithPartialData, sampleWithFullData];
        const unidadeFederativaCollection: IUnidadeFederativa[] = [sampleWithRequiredData];
        expectedResult = service.addUnidadeFederativaToCollectionIfMissing(unidadeFederativaCollection, ...unidadeFederativaArray);
        expect(expectedResult).toHaveLength(3);
      });

      it('should accept varargs', () => {
        const unidadeFederativa: IUnidadeFederativa = sampleWithRequiredData;
        const unidadeFederativa2: IUnidadeFederativa = sampleWithPartialData;
        expectedResult = service.addUnidadeFederativaToCollectionIfMissing([], unidadeFederativa, unidadeFederativa2);
        expect(expectedResult).toEqual([unidadeFederativa, unidadeFederativa2]);
      });

      it('should accept null and undefined values', () => {
        const unidadeFederativa: IUnidadeFederativa = sampleWithRequiredData;
        expectedResult = service.addUnidadeFederativaToCollectionIfMissing([], null, unidadeFederativa, undefined);
        expect(expectedResult).toEqual([unidadeFederativa]);
      });

      it('should return initial array if no UnidadeFederativa is added', () => {
        const unidadeFederativaCollection: IUnidadeFederativa[] = [sampleWithRequiredData];
        expectedResult = service.addUnidadeFederativaToCollectionIfMissing(unidadeFederativaCollection, undefined, null);
        expect(expectedResult).toEqual(unidadeFederativaCollection);
      });
    });

    describe('compareUnidadeFederativa', () => {
      it('should return true if both entities are null', () => {
        const entity1 = null;
        const entity2 = null;

        const compareResult = service.compareUnidadeFederativa(entity1, entity2);

        expect(compareResult).toEqual(true);
      });

      it('should return false if one entity is null', () => {
        const entity1 = { id: 6530 };
        const entity2 = null;

        const compareResult1 = service.compareUnidadeFederativa(entity1, entity2);
        const compareResult2 = service.compareUnidadeFederativa(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return false if primaryKey differs', () => {
        const entity1 = { id: 6530 };
        const entity2 = { id: 17677 };

        const compareResult1 = service.compareUnidadeFederativa(entity1, entity2);
        const compareResult2 = service.compareUnidadeFederativa(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return true if primaryKey matches', () => {
        const entity1 = { id: 6530 };
        const entity2 = { id: 6530 };

        const compareResult1 = service.compareUnidadeFederativa(entity1, entity2);
        const compareResult2 = service.compareUnidadeFederativa(entity2, entity1);

        expect(compareResult1).toEqual(true);
        expect(compareResult2).toEqual(true);
      });
    });
  });

  afterEach(() => {
    httpMock.verify();
  });
});
