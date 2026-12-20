import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { IGestante } from '../gestante.model';
import { sampleWithFullData, sampleWithNewData, sampleWithPartialData, sampleWithRequiredData } from '../gestante.test-samples';

import { GestanteService, RestGestante } from './gestante.service';

const requireRestSample: RestGestante = {
  ...sampleWithRequiredData,
  dataDeCadastro: sampleWithRequiredData.dataDeCadastro?.toJSON(),
  dataDeNascimento: sampleWithRequiredData.dataDeNascimento?.toJSON(),
};

describe('Gestante Service', () => {
  let service: GestanteService;
  let httpMock: HttpTestingController;
  let expectedResult: IGestante | IGestante[] | boolean | null;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClientTesting()],
    });
    expectedResult = null;
    service = TestBed.inject(GestanteService);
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

    it('should create a Gestante', () => {
      const gestante = { ...sampleWithNewData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.create(gestante).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'POST' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should update a Gestante', () => {
      const gestante = { ...sampleWithRequiredData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.update(gestante).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PUT' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should partial update a Gestante', () => {
      const patchObject = { ...sampleWithPartialData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PATCH' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should return a list of Gestante', () => {
      const returnedFromService = { ...requireRestSample };

      const expected = { ...sampleWithRequiredData };

      service.query().subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush([returnedFromService]);
      expect(expectedResult).toMatchObject([expected]);
    });

    it('should delete a Gestante', () => {
      service.delete(123).subscribe();

      const requests = httpMock.match({ method: 'DELETE' });
      expect(requests).toHaveLength(1);
    });

    describe('addGestanteToCollectionIfMissing', () => {
      it('should add a Gestante to an empty array', () => {
        const gestante: IGestante = sampleWithRequiredData;
        expectedResult = service.addGestanteToCollectionIfMissing([], gestante);
        expect(expectedResult).toEqual([gestante]);
      });

      it('should not add a Gestante to an array that contains it', () => {
        const gestante: IGestante = sampleWithRequiredData;
        const gestanteCollection: IGestante[] = [
          {
            ...gestante,
          },
          sampleWithPartialData,
        ];
        expectedResult = service.addGestanteToCollectionIfMissing(gestanteCollection, gestante);
        expect(expectedResult).toHaveLength(2);
      });

      it("should add a Gestante to an array that doesn't contain it", () => {
        const gestante: IGestante = sampleWithRequiredData;
        const gestanteCollection: IGestante[] = [sampleWithPartialData];
        expectedResult = service.addGestanteToCollectionIfMissing(gestanteCollection, gestante);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(gestante);
      });

      it('should add only unique Gestante to an array', () => {
        const gestanteArray: IGestante[] = [sampleWithRequiredData, sampleWithPartialData, sampleWithFullData];
        const gestanteCollection: IGestante[] = [sampleWithRequiredData];
        expectedResult = service.addGestanteToCollectionIfMissing(gestanteCollection, ...gestanteArray);
        expect(expectedResult).toHaveLength(3);
      });

      it('should accept varargs', () => {
        const gestante: IGestante = sampleWithRequiredData;
        const gestante2: IGestante = sampleWithPartialData;
        expectedResult = service.addGestanteToCollectionIfMissing([], gestante, gestante2);
        expect(expectedResult).toEqual([gestante, gestante2]);
      });

      it('should accept null and undefined values', () => {
        const gestante: IGestante = sampleWithRequiredData;
        expectedResult = service.addGestanteToCollectionIfMissing([], null, gestante, undefined);
        expect(expectedResult).toEqual([gestante]);
      });

      it('should return initial array if no Gestante is added', () => {
        const gestanteCollection: IGestante[] = [sampleWithRequiredData];
        expectedResult = service.addGestanteToCollectionIfMissing(gestanteCollection, undefined, null);
        expect(expectedResult).toEqual(gestanteCollection);
      });
    });

    describe('compareGestante', () => {
      it('should return true if both entities are null', () => {
        const entity1 = null;
        const entity2 = null;

        const compareResult = service.compareGestante(entity1, entity2);

        expect(compareResult).toEqual(true);
      });

      it('should return false if one entity is null', () => {
        const entity1 = { id: 1203 };
        const entity2 = null;

        const compareResult1 = service.compareGestante(entity1, entity2);
        const compareResult2 = service.compareGestante(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return false if primaryKey differs', () => {
        const entity1 = { id: 1203 };
        const entity2 = { id: 15972 };

        const compareResult1 = service.compareGestante(entity1, entity2);
        const compareResult2 = service.compareGestante(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return true if primaryKey matches', () => {
        const entity1 = { id: 1203 };
        const entity2 = { id: 1203 };

        const compareResult1 = service.compareGestante(entity1, entity2);
        const compareResult2 = service.compareGestante(entity2, entity1);

        expect(compareResult1).toEqual(true);
        expect(compareResult2).toEqual(true);
      });
    });
  });

  afterEach(() => {
    httpMock.verify();
  });
});
