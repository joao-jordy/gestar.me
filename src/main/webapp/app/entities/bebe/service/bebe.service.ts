import { HttpClient, HttpResponse, httpResource } from '@angular/common/http';
import { Service, computed, inject, signal } from '@angular/core';

import { Observable } from 'rxjs';

import { serverApiUrl } from 'app/config';
import { createRequestOption } from 'app/core/request';
import { IBebe, NewBebe } from '../bebe.model';

export type PartialUpdateBebe = Partial<IBebe> & Pick<IBebe, 'id'>;

@Service()
export class BebesService {
  readonly bebesParams = signal<Record<string, string | number | boolean | readonly (string | number | boolean)[]> | undefined>(undefined);
  readonly bebesResource = httpResource<IBebe[]>(() => {
    const params = this.bebesParams();
    if (!params) {
      return undefined;
    }
    return { url: this.resourceUrl, params };
  });
  /**
   * This signal holds the list of bebe that have been fetched. It is updated when the bebesResource emits a new value.
   * In case of error while fetching the bebes, the signal is set to an empty array.
   */
  readonly bebes = computed(() => (this.bebesResource.hasValue() ? this.bebesResource.value() : []));
  protected readonly resourceUrl = `${serverApiUrl}api/bebes`;
}

@Service()
export class BebeService extends BebesService {
  protected readonly http = inject(HttpClient);

  create(bebe: NewBebe): Observable<IBebe> {
    return this.http.post<IBebe>(this.resourceUrl, bebe);
  }

  update(bebe: IBebe): Observable<IBebe> {
    return this.http.put<IBebe>(`${this.resourceUrl}/${encodeURIComponent(this.getBebeIdentifier(bebe))}`, bebe);
  }

  partialUpdate(bebe: PartialUpdateBebe): Observable<IBebe> {
    return this.http.patch<IBebe>(`${this.resourceUrl}/${encodeURIComponent(this.getBebeIdentifier(bebe))}`, bebe);
  }

  find(id: number): Observable<IBebe> {
    return this.http.get<IBebe>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  query(req?: any): Observable<HttpResponse<IBebe[]>> {
    const options = createRequestOption(req);
    return this.http.get<IBebe[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  delete(id: number): Observable<undefined> {
    return this.http.delete<undefined>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  getBebeIdentifier(bebe: Pick<IBebe, 'id'>): number {
    return bebe.id;
  }

  compareBebe(o1: Pick<IBebe, 'id'> | null, o2: Pick<IBebe, 'id'> | null): boolean {
    return o1 && o2 ? this.getBebeIdentifier(o1) === this.getBebeIdentifier(o2) : o1 === o2;
  }

  addBebeToCollectionIfMissing<Type extends Pick<IBebe, 'id'>>(
    bebeCollection: Type[],
    ...bebesToCheck: (Type | null | undefined)[]
  ): Type[] {
    const bebes: Type[] = bebesToCheck.filter(bebeItem => bebeItem !== null && bebeItem !== undefined);
    if (bebes.length > 0) {
      const bebeCollectionIdentifiers = bebeCollection.map(bebeItem => this.getBebeIdentifier(bebeItem));
      const bebesToAdd = bebes.filter(bebeItem => {
        const bebeIdentifier = this.getBebeIdentifier(bebeItem);
        if (bebeCollectionIdentifiers.includes(bebeIdentifier)) {
          return false;
        }
        bebeCollectionIdentifiers.push(bebeIdentifier);
        return true;
      });
      return [...bebesToAdd, ...bebeCollection];
    }
    return bebeCollection;
  }
}
