import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { IPosicaoDeParto } from '../posicao-de-parto.model';
import { sampleWithFullData, sampleWithNewData, sampleWithPartialData, sampleWithRequiredData } from '../posicao-de-parto.test-samples';

import { PosicaoDePartoService } from './posicao-de-parto.service';

const requireRestSample: IPosicaoDeParto = {
  ...sampleWithRequiredData,
};

describe('PosicaoDeParto Service', () => {
  let service: PosicaoDePartoService;
  let httpMock: HttpTestingController;
  let expectedResult: IPosicaoDeParto | IPosicaoDeParto[] | boolean | null;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClientTesting()],
    });
    expectedResult = null;
    service = TestBed.inject(PosicaoDePartoService);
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

    it('should create a PosicaoDeParto', () => {
      const posicaoDeParto = { ...sampleWithNewData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.create(posicaoDeParto).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'POST' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should update a PosicaoDeParto', () => {
      const posicaoDeParto = { ...sampleWithRequiredData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.update(posicaoDeParto).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PUT' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should partial update a PosicaoDeParto', () => {
      const patchObject = { ...sampleWithPartialData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PATCH' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should return a list of PosicaoDeParto', () => {
      const returnedFromService = { ...requireRestSample };

      const expected = { ...sampleWithRequiredData };

      service.query().subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush([returnedFromService]);
      expect(expectedResult).toMatchObject([expected]);
    });

    it('should delete a PosicaoDeParto', () => {
      service.delete(123).subscribe();

      const requests = httpMock.match({ method: 'DELETE' });
      expect(requests).toHaveLength(1);
    });

    describe('addPosicaoDePartoToCollectionIfMissing', () => {
      it('should add a PosicaoDeParto to an empty array', () => {
        const posicaoDeParto: IPosicaoDeParto = sampleWithRequiredData;
        expectedResult = service.addPosicaoDePartoToCollectionIfMissing([], posicaoDeParto);
        expect(expectedResult).toEqual([posicaoDeParto]);
      });

      it('should not add a PosicaoDeParto to an array that contains it', () => {
        const posicaoDeParto: IPosicaoDeParto = sampleWithRequiredData;
        const posicaoDePartoCollection: IPosicaoDeParto[] = [
          {
            ...posicaoDeParto,
          },
          sampleWithPartialData,
        ];
        expectedResult = service.addPosicaoDePartoToCollectionIfMissing(posicaoDePartoCollection, posicaoDeParto);
        expect(expectedResult).toHaveLength(2);
      });

      it("should add a PosicaoDeParto to an array that doesn't contain it", () => {
        const posicaoDeParto: IPosicaoDeParto = sampleWithRequiredData;
        const posicaoDePartoCollection: IPosicaoDeParto[] = [sampleWithPartialData];
        expectedResult = service.addPosicaoDePartoToCollectionIfMissing(posicaoDePartoCollection, posicaoDeParto);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(posicaoDeParto);
      });

      it('should add only unique PosicaoDeParto to an array', () => {
        const posicaoDePartoArray: IPosicaoDeParto[] = [sampleWithRequiredData, sampleWithPartialData, sampleWithFullData];
        const posicaoDePartoCollection: IPosicaoDeParto[] = [sampleWithRequiredData];
        expectedResult = service.addPosicaoDePartoToCollectionIfMissing(posicaoDePartoCollection, ...posicaoDePartoArray);
        expect(expectedResult).toHaveLength(3);
      });

      it('should accept varargs', () => {
        const posicaoDeParto: IPosicaoDeParto = sampleWithRequiredData;
        const posicaoDeParto2: IPosicaoDeParto = sampleWithPartialData;
        expectedResult = service.addPosicaoDePartoToCollectionIfMissing([], posicaoDeParto, posicaoDeParto2);
        expect(expectedResult).toEqual([posicaoDeParto, posicaoDeParto2]);
      });

      it('should accept null and undefined values', () => {
        const posicaoDeParto: IPosicaoDeParto = sampleWithRequiredData;
        expectedResult = service.addPosicaoDePartoToCollectionIfMissing([], null, posicaoDeParto, undefined);
        expect(expectedResult).toEqual([posicaoDeParto]);
      });

      it('should return initial array if no PosicaoDeParto is added', () => {
        const posicaoDePartoCollection: IPosicaoDeParto[] = [sampleWithRequiredData];
        expectedResult = service.addPosicaoDePartoToCollectionIfMissing(posicaoDePartoCollection, undefined, null);
        expect(expectedResult).toEqual(posicaoDePartoCollection);
      });
    });

    describe('comparePosicaoDeParto', () => {
      it('should return true if both entities are null', () => {
        const entity1 = null;
        const entity2 = null;

        const compareResult = service.comparePosicaoDeParto(entity1, entity2);

        expect(compareResult).toEqual(true);
      });

      it('should return false if one entity is null', () => {
        const entity1 = { id: 20996 };
        const entity2 = null;

        const compareResult1 = service.comparePosicaoDeParto(entity1, entity2);
        const compareResult2 = service.comparePosicaoDeParto(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return false if primaryKey differs', () => {
        const entity1 = { id: 20996 };
        const entity2 = { id: 18549 };

        const compareResult1 = service.comparePosicaoDeParto(entity1, entity2);
        const compareResult2 = service.comparePosicaoDeParto(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return true if primaryKey matches', () => {
        const entity1 = { id: 20996 };
        const entity2 = { id: 20996 };

        const compareResult1 = service.comparePosicaoDeParto(entity1, entity2);
        const compareResult2 = service.comparePosicaoDeParto(entity2, entity1);

        expect(compareResult1).toEqual(true);
        expect(compareResult2).toEqual(true);
      });
    });
  });

  afterEach(() => {
    httpMock.verify();
  });
});
