import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { ILocalDeNascimento } from '../local-de-nascimento.model';
import { sampleWithFullData, sampleWithNewData, sampleWithPartialData, sampleWithRequiredData } from '../local-de-nascimento.test-samples';

import { LocalDeNascimentoService } from './local-de-nascimento.service';

const requireRestSample: ILocalDeNascimento = {
  ...sampleWithRequiredData,
};

describe('LocalDeNascimento Service', () => {
  let service: LocalDeNascimentoService;
  let httpMock: HttpTestingController;
  let expectedResult: ILocalDeNascimento | ILocalDeNascimento[] | boolean | null;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClientTesting()],
    });
    expectedResult = null;
    service = TestBed.inject(LocalDeNascimentoService);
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

    it('should create a LocalDeNascimento', () => {
      const localDeNascimento = { ...sampleWithNewData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.create(localDeNascimento).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'POST' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should update a LocalDeNascimento', () => {
      const localDeNascimento = { ...sampleWithRequiredData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.update(localDeNascimento).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PUT' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should partial update a LocalDeNascimento', () => {
      const patchObject = { ...sampleWithPartialData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PATCH' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should return a list of LocalDeNascimento', () => {
      const returnedFromService = { ...requireRestSample };

      const expected = { ...sampleWithRequiredData };

      service.query().subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush([returnedFromService]);
      expect(expectedResult).toMatchObject([expected]);
    });

    it('should delete a LocalDeNascimento', () => {
      service.delete(123).subscribe();

      const requests = httpMock.match({ method: 'DELETE' });
      expect(requests).toHaveLength(1);
    });

    describe('addLocalDeNascimentoToCollectionIfMissing', () => {
      it('should add a LocalDeNascimento to an empty array', () => {
        const localDeNascimento: ILocalDeNascimento = sampleWithRequiredData;
        expectedResult = service.addLocalDeNascimentoToCollectionIfMissing([], localDeNascimento);
        expect(expectedResult).toEqual([localDeNascimento]);
      });

      it('should not add a LocalDeNascimento to an array that contains it', () => {
        const localDeNascimento: ILocalDeNascimento = sampleWithRequiredData;
        const localDeNascimentoCollection: ILocalDeNascimento[] = [
          {
            ...localDeNascimento,
          },
          sampleWithPartialData,
        ];
        expectedResult = service.addLocalDeNascimentoToCollectionIfMissing(localDeNascimentoCollection, localDeNascimento);
        expect(expectedResult).toHaveLength(2);
      });

      it("should add a LocalDeNascimento to an array that doesn't contain it", () => {
        const localDeNascimento: ILocalDeNascimento = sampleWithRequiredData;
        const localDeNascimentoCollection: ILocalDeNascimento[] = [sampleWithPartialData];
        expectedResult = service.addLocalDeNascimentoToCollectionIfMissing(localDeNascimentoCollection, localDeNascimento);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(localDeNascimento);
      });

      it('should add only unique LocalDeNascimento to an array', () => {
        const localDeNascimentoArray: ILocalDeNascimento[] = [sampleWithRequiredData, sampleWithPartialData, sampleWithFullData];
        const localDeNascimentoCollection: ILocalDeNascimento[] = [sampleWithRequiredData];
        expectedResult = service.addLocalDeNascimentoToCollectionIfMissing(localDeNascimentoCollection, ...localDeNascimentoArray);
        expect(expectedResult).toHaveLength(3);
      });

      it('should accept varargs', () => {
        const localDeNascimento: ILocalDeNascimento = sampleWithRequiredData;
        const localDeNascimento2: ILocalDeNascimento = sampleWithPartialData;
        expectedResult = service.addLocalDeNascimentoToCollectionIfMissing([], localDeNascimento, localDeNascimento2);
        expect(expectedResult).toEqual([localDeNascimento, localDeNascimento2]);
      });

      it('should accept null and undefined values', () => {
        const localDeNascimento: ILocalDeNascimento = sampleWithRequiredData;
        expectedResult = service.addLocalDeNascimentoToCollectionIfMissing([], null, localDeNascimento, undefined);
        expect(expectedResult).toEqual([localDeNascimento]);
      });

      it('should return initial array if no LocalDeNascimento is added', () => {
        const localDeNascimentoCollection: ILocalDeNascimento[] = [sampleWithRequiredData];
        expectedResult = service.addLocalDeNascimentoToCollectionIfMissing(localDeNascimentoCollection, undefined, null);
        expect(expectedResult).toEqual(localDeNascimentoCollection);
      });
    });

    describe('compareLocalDeNascimento', () => {
      it('should return true if both entities are null', () => {
        const entity1 = null;
        const entity2 = null;

        const compareResult = service.compareLocalDeNascimento(entity1, entity2);

        expect(compareResult).toEqual(true);
      });

      it('should return false if one entity is null', () => {
        const entity1 = { id: 12043 };
        const entity2 = null;

        const compareResult1 = service.compareLocalDeNascimento(entity1, entity2);
        const compareResult2 = service.compareLocalDeNascimento(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return false if primaryKey differs', () => {
        const entity1 = { id: 12043 };
        const entity2 = { id: 4712 };

        const compareResult1 = service.compareLocalDeNascimento(entity1, entity2);
        const compareResult2 = service.compareLocalDeNascimento(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return true if primaryKey matches', () => {
        const entity1 = { id: 12043 };
        const entity2 = { id: 12043 };

        const compareResult1 = service.compareLocalDeNascimento(entity1, entity2);
        const compareResult2 = service.compareLocalDeNascimento(entity2, entity1);

        expect(compareResult1).toEqual(true);
        expect(compareResult2).toEqual(true);
      });
    });
  });

  afterEach(() => {
    httpMock.verify();
  });
});
