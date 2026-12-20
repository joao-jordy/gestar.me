import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { ISexo } from '../sexo.model';
import { sampleWithFullData, sampleWithNewData, sampleWithPartialData, sampleWithRequiredData } from '../sexo.test-samples';

import { SexoService } from './sexo.service';

const requireRestSample: ISexo = {
  ...sampleWithRequiredData,
};

describe('Sexo Service', () => {
  let service: SexoService;
  let httpMock: HttpTestingController;
  let expectedResult: ISexo | ISexo[] | boolean | null;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClientTesting()],
    });
    expectedResult = null;
    service = TestBed.inject(SexoService);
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

    it('should create a Sexo', () => {
      const sexo = { ...sampleWithNewData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.create(sexo).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'POST' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should update a Sexo', () => {
      const sexo = { ...sampleWithRequiredData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.update(sexo).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PUT' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should partial update a Sexo', () => {
      const patchObject = { ...sampleWithPartialData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PATCH' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should return a list of Sexo', () => {
      const returnedFromService = { ...requireRestSample };

      const expected = { ...sampleWithRequiredData };

      service.query().subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush([returnedFromService]);
      expect(expectedResult).toMatchObject([expected]);
    });

    it('should delete a Sexo', () => {
      service.delete(123).subscribe();

      const requests = httpMock.match({ method: 'DELETE' });
      expect(requests).toHaveLength(1);
    });

    describe('addSexoToCollectionIfMissing', () => {
      it('should add a Sexo to an empty array', () => {
        const sexo: ISexo = sampleWithRequiredData;
        expectedResult = service.addSexoToCollectionIfMissing([], sexo);
        expect(expectedResult).toEqual([sexo]);
      });

      it('should not add a Sexo to an array that contains it', () => {
        const sexo: ISexo = sampleWithRequiredData;
        const sexoCollection: ISexo[] = [
          {
            ...sexo,
          },
          sampleWithPartialData,
        ];
        expectedResult = service.addSexoToCollectionIfMissing(sexoCollection, sexo);
        expect(expectedResult).toHaveLength(2);
      });

      it("should add a Sexo to an array that doesn't contain it", () => {
        const sexo: ISexo = sampleWithRequiredData;
        const sexoCollection: ISexo[] = [sampleWithPartialData];
        expectedResult = service.addSexoToCollectionIfMissing(sexoCollection, sexo);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(sexo);
      });

      it('should add only unique Sexo to an array', () => {
        const sexoArray: ISexo[] = [sampleWithRequiredData, sampleWithPartialData, sampleWithFullData];
        const sexoCollection: ISexo[] = [sampleWithRequiredData];
        expectedResult = service.addSexoToCollectionIfMissing(sexoCollection, ...sexoArray);
        expect(expectedResult).toHaveLength(3);
      });

      it('should accept varargs', () => {
        const sexo: ISexo = sampleWithRequiredData;
        const sexo2: ISexo = sampleWithPartialData;
        expectedResult = service.addSexoToCollectionIfMissing([], sexo, sexo2);
        expect(expectedResult).toEqual([sexo, sexo2]);
      });

      it('should accept null and undefined values', () => {
        const sexo: ISexo = sampleWithRequiredData;
        expectedResult = service.addSexoToCollectionIfMissing([], null, sexo, undefined);
        expect(expectedResult).toEqual([sexo]);
      });

      it('should return initial array if no Sexo is added', () => {
        const sexoCollection: ISexo[] = [sampleWithRequiredData];
        expectedResult = service.addSexoToCollectionIfMissing(sexoCollection, undefined, null);
        expect(expectedResult).toEqual(sexoCollection);
      });
    });

    describe('compareSexo', () => {
      it('should return true if both entities are null', () => {
        const entity1 = null;
        const entity2 = null;

        const compareResult = service.compareSexo(entity1, entity2);

        expect(compareResult).toEqual(true);
      });

      it('should return false if one entity is null', () => {
        const entity1 = { id: 22712 };
        const entity2 = null;

        const compareResult1 = service.compareSexo(entity1, entity2);
        const compareResult2 = service.compareSexo(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return false if primaryKey differs', () => {
        const entity1 = { id: 22712 };
        const entity2 = { id: 16622 };

        const compareResult1 = service.compareSexo(entity1, entity2);
        const compareResult2 = service.compareSexo(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return true if primaryKey matches', () => {
        const entity1 = { id: 22712 };
        const entity2 = { id: 22712 };

        const compareResult1 = service.compareSexo(entity1, entity2);
        const compareResult2 = service.compareSexo(entity2, entity1);

        expect(compareResult1).toEqual(true);
        expect(compareResult2).toEqual(true);
      });
    });
  });

  afterEach(() => {
    httpMock.verify();
  });
});
