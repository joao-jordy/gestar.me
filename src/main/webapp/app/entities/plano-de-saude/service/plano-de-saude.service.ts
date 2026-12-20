import { HttpClient, HttpResponse, httpResource } from '@angular/common/http';
import { Service, computed, inject, signal } from '@angular/core';

import { Observable } from 'rxjs';

import { serverApiUrl } from 'app/config';
import { createRequestOption } from 'app/core/request';
import { IPlanoDeSaude, NewPlanoDeSaude } from '../plano-de-saude.model';

export type PartialUpdatePlanoDeSaude = Partial<IPlanoDeSaude> & Pick<IPlanoDeSaude, 'id'>;

@Service()
export class PlanoDeSaudesService {
  readonly planoDeSaudesParams = signal<Record<string, string | number | boolean | readonly (string | number | boolean)[]> | undefined>(
    undefined,
  );
  readonly planoDeSaudesResource = httpResource<IPlanoDeSaude[]>(() => {
    const params = this.planoDeSaudesParams();
    if (!params) {
      return undefined;
    }
    return { url: this.resourceUrl, params };
  });
  /**
   * This signal holds the list of planoDeSaude that have been fetched. It is updated when the planoDeSaudesResource emits a new value.
   * In case of error while fetching the planoDeSaudes, the signal is set to an empty array.
   */
  readonly planoDeSaudes = computed(() => (this.planoDeSaudesResource.hasValue() ? this.planoDeSaudesResource.value() : []));
  protected readonly resourceUrl = `${serverApiUrl}api/plano-de-saudes`;
}

@Service()
export class PlanoDeSaudeService extends PlanoDeSaudesService {
  protected readonly http = inject(HttpClient);

  create(planoDeSaude: NewPlanoDeSaude): Observable<IPlanoDeSaude> {
    return this.http.post<IPlanoDeSaude>(this.resourceUrl, planoDeSaude);
  }

  update(planoDeSaude: IPlanoDeSaude): Observable<IPlanoDeSaude> {
    return this.http.put<IPlanoDeSaude>(
      `${this.resourceUrl}/${encodeURIComponent(this.getPlanoDeSaudeIdentifier(planoDeSaude))}`,
      planoDeSaude,
    );
  }

  partialUpdate(planoDeSaude: PartialUpdatePlanoDeSaude): Observable<IPlanoDeSaude> {
    return this.http.patch<IPlanoDeSaude>(
      `${this.resourceUrl}/${encodeURIComponent(this.getPlanoDeSaudeIdentifier(planoDeSaude))}`,
      planoDeSaude,
    );
  }

  find(id: number): Observable<IPlanoDeSaude> {
    return this.http.get<IPlanoDeSaude>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  query(req?: any): Observable<HttpResponse<IPlanoDeSaude[]>> {
    const options = createRequestOption(req);
    return this.http.get<IPlanoDeSaude[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  delete(id: number): Observable<undefined> {
    return this.http.delete<undefined>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  getPlanoDeSaudeIdentifier(planoDeSaude: Pick<IPlanoDeSaude, 'id'>): number {
    return planoDeSaude.id;
  }

  comparePlanoDeSaude(o1: Pick<IPlanoDeSaude, 'id'> | null, o2: Pick<IPlanoDeSaude, 'id'> | null): boolean {
    return o1 && o2 ? this.getPlanoDeSaudeIdentifier(o1) === this.getPlanoDeSaudeIdentifier(o2) : o1 === o2;
  }

  addPlanoDeSaudeToCollectionIfMissing<Type extends Pick<IPlanoDeSaude, 'id'>>(
    planoDeSaudeCollection: Type[],
    ...planoDeSaudesToCheck: (Type | null | undefined)[]
  ): Type[] {
    const planoDeSaudes: Type[] = planoDeSaudesToCheck.filter(
      planoDeSaudeItem => planoDeSaudeItem !== null && planoDeSaudeItem !== undefined,
    );
    if (planoDeSaudes.length > 0) {
      const planoDeSaudeCollectionIdentifiers = planoDeSaudeCollection.map(planoDeSaudeItem =>
        this.getPlanoDeSaudeIdentifier(planoDeSaudeItem),
      );
      const planoDeSaudesToAdd = planoDeSaudes.filter(planoDeSaudeItem => {
        const planoDeSaudeIdentifier = this.getPlanoDeSaudeIdentifier(planoDeSaudeItem);
        if (planoDeSaudeCollectionIdentifiers.includes(planoDeSaudeIdentifier)) {
          return false;
        }
        planoDeSaudeCollectionIdentifiers.push(planoDeSaudeIdentifier);
        return true;
      });
      return [...planoDeSaudesToAdd, ...planoDeSaudeCollection];
    }
    return planoDeSaudeCollection;
  }
}
