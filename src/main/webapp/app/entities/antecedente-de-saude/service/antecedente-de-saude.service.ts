import { HttpClient, HttpResponse, httpResource } from '@angular/common/http';
import { Service, computed, inject, signal } from '@angular/core';

import { Observable } from 'rxjs';

import { serverApiUrl } from 'app/config';
import { createRequestOption } from 'app/core/request';
import { IAntecedenteDeSaude, NewAntecedenteDeSaude } from '../antecedente-de-saude.model';

export type PartialUpdateAntecedenteDeSaude = Partial<IAntecedenteDeSaude> & Pick<IAntecedenteDeSaude, 'id'>;

@Service()
export class AntecedenteDeSaudesService {
  readonly antecedenteDeSaudesParams = signal<
    Record<string, string | number | boolean | readonly (string | number | boolean)[]> | undefined
  >(undefined);
  readonly antecedenteDeSaudesResource = httpResource<IAntecedenteDeSaude[]>(() => {
    const params = this.antecedenteDeSaudesParams();
    if (!params) {
      return undefined;
    }
    return { url: this.resourceUrl, params };
  });
  /**
   * This signal holds the list of antecedenteDeSaude that have been fetched. It is updated when the antecedenteDeSaudesResource emits a new value.
   * In case of error while fetching the antecedenteDeSaudes, the signal is set to an empty array.
   */
  readonly antecedenteDeSaudes = computed(() =>
    this.antecedenteDeSaudesResource.hasValue() ? this.antecedenteDeSaudesResource.value() : [],
  );
  protected readonly resourceUrl = `${serverApiUrl}api/antecedente-de-saudes`;
}

@Service()
export class AntecedenteDeSaudeService extends AntecedenteDeSaudesService {
  protected readonly http = inject(HttpClient);

  create(antecedenteDeSaude: NewAntecedenteDeSaude): Observable<IAntecedenteDeSaude> {
    return this.http.post<IAntecedenteDeSaude>(this.resourceUrl, antecedenteDeSaude);
  }

  update(antecedenteDeSaude: IAntecedenteDeSaude): Observable<IAntecedenteDeSaude> {
    return this.http.put<IAntecedenteDeSaude>(
      `${this.resourceUrl}/${encodeURIComponent(this.getAntecedenteDeSaudeIdentifier(antecedenteDeSaude))}`,
      antecedenteDeSaude,
    );
  }

  partialUpdate(antecedenteDeSaude: PartialUpdateAntecedenteDeSaude): Observable<IAntecedenteDeSaude> {
    return this.http.patch<IAntecedenteDeSaude>(
      `${this.resourceUrl}/${encodeURIComponent(this.getAntecedenteDeSaudeIdentifier(antecedenteDeSaude))}`,
      antecedenteDeSaude,
    );
  }

  find(id: number): Observable<IAntecedenteDeSaude> {
    return this.http.get<IAntecedenteDeSaude>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  query(req?: any): Observable<HttpResponse<IAntecedenteDeSaude[]>> {
    const options = createRequestOption(req);
    return this.http.get<IAntecedenteDeSaude[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  delete(id: number): Observable<undefined> {
    return this.http.delete<undefined>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  getAntecedenteDeSaudeIdentifier(antecedenteDeSaude: Pick<IAntecedenteDeSaude, 'id'>): number {
    return antecedenteDeSaude.id;
  }

  compareAntecedenteDeSaude(o1: Pick<IAntecedenteDeSaude, 'id'> | null, o2: Pick<IAntecedenteDeSaude, 'id'> | null): boolean {
    return o1 && o2 ? this.getAntecedenteDeSaudeIdentifier(o1) === this.getAntecedenteDeSaudeIdentifier(o2) : o1 === o2;
  }

  addAntecedenteDeSaudeToCollectionIfMissing<Type extends Pick<IAntecedenteDeSaude, 'id'>>(
    antecedenteDeSaudeCollection: Type[],
    ...antecedenteDeSaudesToCheck: (Type | null | undefined)[]
  ): Type[] {
    const antecedenteDeSaudes: Type[] = antecedenteDeSaudesToCheck.filter(
      antecedenteDeSaudeItem => antecedenteDeSaudeItem !== null && antecedenteDeSaudeItem !== undefined,
    );
    if (antecedenteDeSaudes.length > 0) {
      const antecedenteDeSaudeCollectionIdentifiers = antecedenteDeSaudeCollection.map(antecedenteDeSaudeItem =>
        this.getAntecedenteDeSaudeIdentifier(antecedenteDeSaudeItem),
      );
      const antecedenteDeSaudesToAdd = antecedenteDeSaudes.filter(antecedenteDeSaudeItem => {
        const antecedenteDeSaudeIdentifier = this.getAntecedenteDeSaudeIdentifier(antecedenteDeSaudeItem);
        if (antecedenteDeSaudeCollectionIdentifiers.includes(antecedenteDeSaudeIdentifier)) {
          return false;
        }
        antecedenteDeSaudeCollectionIdentifiers.push(antecedenteDeSaudeIdentifier);
        return true;
      });
      return [...antecedenteDeSaudesToAdd, ...antecedenteDeSaudeCollection];
    }
    return antecedenteDeSaudeCollection;
  }
}
