import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { IRegistroDeParto } from '../registro-de-parto.model';
import { sampleWithFullData, sampleWithNewData, sampleWithPartialData, sampleWithRequiredData } from '../registro-de-parto.test-samples';

import { RegistroDePartoService, RestRegistroDeParto } from './registro-de-parto.service';

const requireRestSample: RestRegistroDeParto = {
  ...sampleWithRequiredData,
  dataDoParto: sampleWithRequiredData.dataDoParto?.toJSON(),
};

describe('RegistroDeParto Service', () => {
  let service: RegistroDePartoService;
  let httpMock: HttpTestingController;
  let expectedResult: IRegistroDeParto | IRegistroDeParto[] | boolean | null;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClientTesting()],
    });
    expectedResult = null;
    service = TestBed.inject(RegistroDePartoService);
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

    it('should create a RegistroDeParto', () => {
      const registroDeParto = { ...sampleWithNewData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.create(registroDeParto).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'POST' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should update a RegistroDeParto', () => {
      const registroDeParto = { ...sampleWithRequiredData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.update(registroDeParto).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PUT' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should partial update a RegistroDeParto', () => {
      const patchObject = { ...sampleWithPartialData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PATCH' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should return a list of RegistroDeParto', () => {
      const returnedFromService = { ...requireRestSample };

      const expected = { ...sampleWithRequiredData };

      service.query().subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush([returnedFromService]);
      expect(expectedResult).toMatchObject([expected]);
    });

    it('should delete a RegistroDeParto', () => {
      service.delete(123).subscribe();

      const requests = httpMock.match({ method: 'DELETE' });
      expect(requests).toHaveLength(1);
    });

    describe('addRegistroDePartoToCollectionIfMissing', () => {
      it('should add a RegistroDeParto to an empty array', () => {
        const registroDeParto: IRegistroDeParto = sampleWithRequiredData;
        expectedResult = service.addRegistroDePartoToCollectionIfMissing([], registroDeParto);
        expect(expectedResult).toEqual([registroDeParto]);
      });

      it('should not add a RegistroDeParto to an array that contains it', () => {
        const registroDeParto: IRegistroDeParto = sampleWithRequiredData;
        const registroDePartoCollection: IRegistroDeParto[] = [
          {
            ...registroDeParto,
          },
          sampleWithPartialData,
        ];
        expectedResult = service.addRegistroDePartoToCollectionIfMissing(registroDePartoCollection, registroDeParto);
        expect(expectedResult).toHaveLength(2);
      });

      it("should add a RegistroDeParto to an array that doesn't contain it", () => {
        const registroDeParto: IRegistroDeParto = sampleWithRequiredData;
        const registroDePartoCollection: IRegistroDeParto[] = [sampleWithPartialData];
        expectedResult = service.addRegistroDePartoToCollectionIfMissing(registroDePartoCollection, registroDeParto);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(registroDeParto);
      });

      it('should add only unique RegistroDeParto to an array', () => {
        const registroDePartoArray: IRegistroDeParto[] = [sampleWithRequiredData, sampleWithPartialData, sampleWithFullData];
        const registroDePartoCollection: IRegistroDeParto[] = [sampleWithRequiredData];
        expectedResult = service.addRegistroDePartoToCollectionIfMissing(registroDePartoCollection, ...registroDePartoArray);
        expect(expectedResult).toHaveLength(3);
      });

      it('should accept varargs', () => {
        const registroDeParto: IRegistroDeParto = sampleWithRequiredData;
        const registroDeParto2: IRegistroDeParto = sampleWithPartialData;
        expectedResult = service.addRegistroDePartoToCollectionIfMissing([], registroDeParto, registroDeParto2);
        expect(expectedResult).toEqual([registroDeParto, registroDeParto2]);
      });

      it('should accept null and undefined values', () => {
        const registroDeParto: IRegistroDeParto = sampleWithRequiredData;
        expectedResult = service.addRegistroDePartoToCollectionIfMissing([], null, registroDeParto, undefined);
        expect(expectedResult).toEqual([registroDeParto]);
      });

      it('should return initial array if no RegistroDeParto is added', () => {
        const registroDePartoCollection: IRegistroDeParto[] = [sampleWithRequiredData];
        expectedResult = service.addRegistroDePartoToCollectionIfMissing(registroDePartoCollection, undefined, null);
        expect(expectedResult).toEqual(registroDePartoCollection);
      });
    });

    describe('compareRegistroDeParto', () => {
      it('should return true if both entities are null', () => {
        const entity1 = null;
        const entity2 = null;

        const compareResult = service.compareRegistroDeParto(entity1, entity2);

        expect(compareResult).toEqual(true);
      });

      it('should return false if one entity is null', () => {
        const entity1 = { id: 13256 };
        const entity2 = null;

        const compareResult1 = service.compareRegistroDeParto(entity1, entity2);
        const compareResult2 = service.compareRegistroDeParto(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return false if primaryKey differs', () => {
        const entity1 = { id: 13256 };
        const entity2 = { id: 1634 };

        const compareResult1 = service.compareRegistroDeParto(entity1, entity2);
        const compareResult2 = service.compareRegistroDeParto(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return true if primaryKey matches', () => {
        const entity1 = { id: 13256 };
        const entity2 = { id: 13256 };

        const compareResult1 = service.compareRegistroDeParto(entity1, entity2);
        const compareResult2 = service.compareRegistroDeParto(entity2, entity1);

        expect(compareResult1).toEqual(true);
        expect(compareResult2).toEqual(true);
      });
    });
  });

  afterEach(() => {
    httpMock.verify();
  });
});
