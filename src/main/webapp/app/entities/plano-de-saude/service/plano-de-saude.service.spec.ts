import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { IPlanoDeSaude } from '../plano-de-saude.model';
import { sampleWithFullData, sampleWithNewData, sampleWithPartialData, sampleWithRequiredData } from '../plano-de-saude.test-samples';

import { PlanoDeSaudeService } from './plano-de-saude.service';

const requireRestSample: IPlanoDeSaude = {
  ...sampleWithRequiredData,
};

describe('PlanoDeSaude Service', () => {
  let service: PlanoDeSaudeService;
  let httpMock: HttpTestingController;
  let expectedResult: IPlanoDeSaude | IPlanoDeSaude[] | boolean | null;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClientTesting()],
    });
    expectedResult = null;
    service = TestBed.inject(PlanoDeSaudeService);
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

    it('should create a PlanoDeSaude', () => {
      const planoDeSaude = { ...sampleWithNewData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.create(planoDeSaude).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'POST' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should update a PlanoDeSaude', () => {
      const planoDeSaude = { ...sampleWithRequiredData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.update(planoDeSaude).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PUT' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should partial update a PlanoDeSaude', () => {
      const patchObject = { ...sampleWithPartialData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PATCH' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should return a list of PlanoDeSaude', () => {
      const returnedFromService = { ...requireRestSample };

      const expected = { ...sampleWithRequiredData };

      service.query().subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush([returnedFromService]);
      expect(expectedResult).toMatchObject([expected]);
    });

    it('should delete a PlanoDeSaude', () => {
      service.delete(123).subscribe();

      const requests = httpMock.match({ method: 'DELETE' });
      expect(requests).toHaveLength(1);
    });

    describe('addPlanoDeSaudeToCollectionIfMissing', () => {
      it('should add a PlanoDeSaude to an empty array', () => {
        const planoDeSaude: IPlanoDeSaude = sampleWithRequiredData;
        expectedResult = service.addPlanoDeSaudeToCollectionIfMissing([], planoDeSaude);
        expect(expectedResult).toEqual([planoDeSaude]);
      });

      it('should not add a PlanoDeSaude to an array that contains it', () => {
        const planoDeSaude: IPlanoDeSaude = sampleWithRequiredData;
        const planoDeSaudeCollection: IPlanoDeSaude[] = [
          {
            ...planoDeSaude,
          },
          sampleWithPartialData,
        ];
        expectedResult = service.addPlanoDeSaudeToCollectionIfMissing(planoDeSaudeCollection, planoDeSaude);
        expect(expectedResult).toHaveLength(2);
      });

      it("should add a PlanoDeSaude to an array that doesn't contain it", () => {
        const planoDeSaude: IPlanoDeSaude = sampleWithRequiredData;
        const planoDeSaudeCollection: IPlanoDeSaude[] = [sampleWithPartialData];
        expectedResult = service.addPlanoDeSaudeToCollectionIfMissing(planoDeSaudeCollection, planoDeSaude);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(planoDeSaude);
      });

      it('should add only unique PlanoDeSaude to an array', () => {
        const planoDeSaudeArray: IPlanoDeSaude[] = [sampleWithRequiredData, sampleWithPartialData, sampleWithFullData];
        const planoDeSaudeCollection: IPlanoDeSaude[] = [sampleWithRequiredData];
        expectedResult = service.addPlanoDeSaudeToCollectionIfMissing(planoDeSaudeCollection, ...planoDeSaudeArray);
        expect(expectedResult).toHaveLength(3);
      });

      it('should accept varargs', () => {
        const planoDeSaude: IPlanoDeSaude = sampleWithRequiredData;
        const planoDeSaude2: IPlanoDeSaude = sampleWithPartialData;
        expectedResult = service.addPlanoDeSaudeToCollectionIfMissing([], planoDeSaude, planoDeSaude2);
        expect(expectedResult).toEqual([planoDeSaude, planoDeSaude2]);
      });

      it('should accept null and undefined values', () => {
        const planoDeSaude: IPlanoDeSaude = sampleWithRequiredData;
        expectedResult = service.addPlanoDeSaudeToCollectionIfMissing([], null, planoDeSaude, undefined);
        expect(expectedResult).toEqual([planoDeSaude]);
      });

      it('should return initial array if no PlanoDeSaude is added', () => {
        const planoDeSaudeCollection: IPlanoDeSaude[] = [sampleWithRequiredData];
        expectedResult = service.addPlanoDeSaudeToCollectionIfMissing(planoDeSaudeCollection, undefined, null);
        expect(expectedResult).toEqual(planoDeSaudeCollection);
      });
    });

    describe('comparePlanoDeSaude', () => {
      it('should return true if both entities are null', () => {
        const entity1 = null;
        const entity2 = null;

        const compareResult = service.comparePlanoDeSaude(entity1, entity2);

        expect(compareResult).toEqual(true);
      });

      it('should return false if one entity is null', () => {
        const entity1 = { id: 22315 };
        const entity2 = null;

        const compareResult1 = service.comparePlanoDeSaude(entity1, entity2);
        const compareResult2 = service.comparePlanoDeSaude(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return false if primaryKey differs', () => {
        const entity1 = { id: 22315 };
        const entity2 = { id: 31728 };

        const compareResult1 = service.comparePlanoDeSaude(entity1, entity2);
        const compareResult2 = service.comparePlanoDeSaude(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return true if primaryKey matches', () => {
        const entity1 = { id: 22315 };
        const entity2 = { id: 22315 };

        const compareResult1 = service.comparePlanoDeSaude(entity1, entity2);
        const compareResult2 = service.comparePlanoDeSaude(entity2, entity1);

        expect(compareResult1).toEqual(true);
        expect(compareResult2).toEqual(true);
      });
    });
  });

  afterEach(() => {
    httpMock.verify();
  });
});
