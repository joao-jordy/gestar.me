import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { IViaDeParto } from '../via-de-parto.model';
import { sampleWithFullData, sampleWithNewData, sampleWithPartialData, sampleWithRequiredData } from '../via-de-parto.test-samples';

import { ViaDePartoService } from './via-de-parto.service';

const requireRestSample: IViaDeParto = {
  ...sampleWithRequiredData,
};

describe('ViaDeParto Service', () => {
  let service: ViaDePartoService;
  let httpMock: HttpTestingController;
  let expectedResult: IViaDeParto | IViaDeParto[] | boolean | null;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClientTesting()],
    });
    expectedResult = null;
    service = TestBed.inject(ViaDePartoService);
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

    it('should create a ViaDeParto', () => {
      const viaDeParto = { ...sampleWithNewData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.create(viaDeParto).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'POST' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should update a ViaDeParto', () => {
      const viaDeParto = { ...sampleWithRequiredData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.update(viaDeParto).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PUT' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should partial update a ViaDeParto', () => {
      const patchObject = { ...sampleWithPartialData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PATCH' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should return a list of ViaDeParto', () => {
      const returnedFromService = { ...requireRestSample };

      const expected = { ...sampleWithRequiredData };

      service.query().subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush([returnedFromService]);
      expect(expectedResult).toMatchObject([expected]);
    });

    it('should delete a ViaDeParto', () => {
      service.delete(123).subscribe();

      const requests = httpMock.match({ method: 'DELETE' });
      expect(requests).toHaveLength(1);
    });

    describe('addViaDePartoToCollectionIfMissing', () => {
      it('should add a ViaDeParto to an empty array', () => {
        const viaDeParto: IViaDeParto = sampleWithRequiredData;
        expectedResult = service.addViaDePartoToCollectionIfMissing([], viaDeParto);
        expect(expectedResult).toEqual([viaDeParto]);
      });

      it('should not add a ViaDeParto to an array that contains it', () => {
        const viaDeParto: IViaDeParto = sampleWithRequiredData;
        const viaDePartoCollection: IViaDeParto[] = [
          {
            ...viaDeParto,
          },
          sampleWithPartialData,
        ];
        expectedResult = service.addViaDePartoToCollectionIfMissing(viaDePartoCollection, viaDeParto);
        expect(expectedResult).toHaveLength(2);
      });

      it("should add a ViaDeParto to an array that doesn't contain it", () => {
        const viaDeParto: IViaDeParto = sampleWithRequiredData;
        const viaDePartoCollection: IViaDeParto[] = [sampleWithPartialData];
        expectedResult = service.addViaDePartoToCollectionIfMissing(viaDePartoCollection, viaDeParto);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(viaDeParto);
      });

      it('should add only unique ViaDeParto to an array', () => {
        const viaDePartoArray: IViaDeParto[] = [sampleWithRequiredData, sampleWithPartialData, sampleWithFullData];
        const viaDePartoCollection: IViaDeParto[] = [sampleWithRequiredData];
        expectedResult = service.addViaDePartoToCollectionIfMissing(viaDePartoCollection, ...viaDePartoArray);
        expect(expectedResult).toHaveLength(3);
      });

      it('should accept varargs', () => {
        const viaDeParto: IViaDeParto = sampleWithRequiredData;
        const viaDeParto2: IViaDeParto = sampleWithPartialData;
        expectedResult = service.addViaDePartoToCollectionIfMissing([], viaDeParto, viaDeParto2);
        expect(expectedResult).toEqual([viaDeParto, viaDeParto2]);
      });

      it('should accept null and undefined values', () => {
        const viaDeParto: IViaDeParto = sampleWithRequiredData;
        expectedResult = service.addViaDePartoToCollectionIfMissing([], null, viaDeParto, undefined);
        expect(expectedResult).toEqual([viaDeParto]);
      });

      it('should return initial array if no ViaDeParto is added', () => {
        const viaDePartoCollection: IViaDeParto[] = [sampleWithRequiredData];
        expectedResult = service.addViaDePartoToCollectionIfMissing(viaDePartoCollection, undefined, null);
        expect(expectedResult).toEqual(viaDePartoCollection);
      });
    });

    describe('compareViaDeParto', () => {
      it('should return true if both entities are null', () => {
        const entity1 = null;
        const entity2 = null;

        const compareResult = service.compareViaDeParto(entity1, entity2);

        expect(compareResult).toEqual(true);
      });

      it('should return false if one entity is null', () => {
        const entity1 = { id: 28887 };
        const entity2 = null;

        const compareResult1 = service.compareViaDeParto(entity1, entity2);
        const compareResult2 = service.compareViaDeParto(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return false if primaryKey differs', () => {
        const entity1 = { id: 28887 };
        const entity2 = { id: 22253 };

        const compareResult1 = service.compareViaDeParto(entity1, entity2);
        const compareResult2 = service.compareViaDeParto(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return true if primaryKey matches', () => {
        const entity1 = { id: 28887 };
        const entity2 = { id: 28887 };

        const compareResult1 = service.compareViaDeParto(entity1, entity2);
        const compareResult2 = service.compareViaDeParto(entity2, entity1);

        expect(compareResult1).toEqual(true);
        expect(compareResult2).toEqual(true);
      });
    });
  });

  afterEach(() => {
    httpMock.verify();
  });
});
