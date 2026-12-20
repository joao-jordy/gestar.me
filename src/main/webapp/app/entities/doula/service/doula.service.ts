import { HttpClient, HttpResponse, httpResource } from '@angular/common/http';
import { Service, computed, inject, signal } from '@angular/core';

import { Observable } from 'rxjs';

import { serverApiUrl } from 'app/config';
import { createRequestOption } from 'app/core/request';
import { IDoula, NewDoula } from '../doula.model';

export type PartialUpdateDoula = Partial<IDoula> & Pick<IDoula, 'id'>;

@Service()
export class DoulasService {
  readonly doulasParams = signal<Record<string, string | number | boolean | readonly (string | number | boolean)[]> | undefined>(undefined);
  readonly doulasResource = httpResource<IDoula[]>(() => {
    const params = this.doulasParams();
    if (!params) {
      return undefined;
    }
    return { url: this.resourceUrl, params };
  });
  /**
   * This signal holds the list of doula that have been fetched. It is updated when the doulasResource emits a new value.
   * In case of error while fetching the doulas, the signal is set to an empty array.
   */
  readonly doulas = computed(() => (this.doulasResource.hasValue() ? this.doulasResource.value() : []));
  protected readonly resourceUrl = `${serverApiUrl}api/doulas`;
}

@Service()
export class DoulaService extends DoulasService {
  protected readonly http = inject(HttpClient);

  create(doula: NewDoula): Observable<IDoula> {
    return this.http.post<IDoula>(this.resourceUrl, doula);
  }

  update(doula: IDoula): Observable<IDoula> {
    return this.http.put<IDoula>(`${this.resourceUrl}/${encodeURIComponent(this.getDoulaIdentifier(doula))}`, doula);
  }

  partialUpdate(doula: PartialUpdateDoula): Observable<IDoula> {
    return this.http.patch<IDoula>(`${this.resourceUrl}/${encodeURIComponent(this.getDoulaIdentifier(doula))}`, doula);
  }

  find(id: number): Observable<IDoula> {
    return this.http.get<IDoula>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  query(req?: any): Observable<HttpResponse<IDoula[]>> {
    const options = createRequestOption(req);
    return this.http.get<IDoula[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  delete(id: number): Observable<undefined> {
    return this.http.delete<undefined>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  getDoulaIdentifier(doula: Pick<IDoula, 'id'>): number {
    return doula.id;
  }

  compareDoula(o1: Pick<IDoula, 'id'> | null, o2: Pick<IDoula, 'id'> | null): boolean {
    return o1 && o2 ? this.getDoulaIdentifier(o1) === this.getDoulaIdentifier(o2) : o1 === o2;
  }

  addDoulaToCollectionIfMissing<Type extends Pick<IDoula, 'id'>>(
    doulaCollection: Type[],
    ...doulasToCheck: (Type | null | undefined)[]
  ): Type[] {
    const doulas: Type[] = doulasToCheck.filter(doulaItem => doulaItem !== null && doulaItem !== undefined);
    if (doulas.length > 0) {
      const doulaCollectionIdentifiers = doulaCollection.map(doulaItem => this.getDoulaIdentifier(doulaItem));
      const doulasToAdd = doulas.filter(doulaItem => {
        const doulaIdentifier = this.getDoulaIdentifier(doulaItem);
        if (doulaCollectionIdentifiers.includes(doulaIdentifier)) {
          return false;
        }
        doulaCollectionIdentifiers.push(doulaIdentifier);
        return true;
      });
      return [...doulasToAdd, ...doulaCollection];
    }
    return doulaCollection;
  }
}
