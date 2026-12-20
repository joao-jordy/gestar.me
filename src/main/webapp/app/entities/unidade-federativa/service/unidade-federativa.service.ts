import { HttpClient, HttpResponse, httpResource } from '@angular/common/http';
import { Service, computed, inject, signal } from '@angular/core';

import { Observable } from 'rxjs';

import { serverApiUrl } from 'app/config';
import { createRequestOption } from 'app/core/request';
import { IUnidadeFederativa, NewUnidadeFederativa } from '../unidade-federativa.model';

export type PartialUpdateUnidadeFederativa = Partial<IUnidadeFederativa> & Pick<IUnidadeFederativa, 'id'>;

@Service()
export class UnidadeFederativasService {
  readonly unidadeFederativasParams = signal<
    Record<string, string | number | boolean | readonly (string | number | boolean)[]> | undefined
  >(undefined);
  readonly unidadeFederativasResource = httpResource<IUnidadeFederativa[]>(() => {
    const params = this.unidadeFederativasParams();
    if (!params) {
      return undefined;
    }
    return { url: this.resourceUrl, params };
  });
  /**
   * This signal holds the list of unidadeFederativa that have been fetched. It is updated when the unidadeFederativasResource emits a new value.
   * In case of error while fetching the unidadeFederativas, the signal is set to an empty array.
   */
  readonly unidadeFederativas = computed(() => (this.unidadeFederativasResource.hasValue() ? this.unidadeFederativasResource.value() : []));
  protected readonly resourceUrl = `${serverApiUrl}api/unidade-federativas`;
}

@Service()
export class UnidadeFederativaService extends UnidadeFederativasService {
  protected readonly http = inject(HttpClient);

  create(unidadeFederativa: NewUnidadeFederativa): Observable<IUnidadeFederativa> {
    return this.http.post<IUnidadeFederativa>(this.resourceUrl, unidadeFederativa);
  }

  update(unidadeFederativa: IUnidadeFederativa): Observable<IUnidadeFederativa> {
    return this.http.put<IUnidadeFederativa>(
      `${this.resourceUrl}/${encodeURIComponent(this.getUnidadeFederativaIdentifier(unidadeFederativa))}`,
      unidadeFederativa,
    );
  }

  partialUpdate(unidadeFederativa: PartialUpdateUnidadeFederativa): Observable<IUnidadeFederativa> {
    return this.http.patch<IUnidadeFederativa>(
      `${this.resourceUrl}/${encodeURIComponent(this.getUnidadeFederativaIdentifier(unidadeFederativa))}`,
      unidadeFederativa,
    );
  }

  find(id: number): Observable<IUnidadeFederativa> {
    return this.http.get<IUnidadeFederativa>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  query(req?: any): Observable<HttpResponse<IUnidadeFederativa[]>> {
    const options = createRequestOption(req);
    return this.http.get<IUnidadeFederativa[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  delete(id: number): Observable<undefined> {
    return this.http.delete<undefined>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  getUnidadeFederativaIdentifier(unidadeFederativa: Pick<IUnidadeFederativa, 'id'>): number {
    return unidadeFederativa.id;
  }

  compareUnidadeFederativa(o1: Pick<IUnidadeFederativa, 'id'> | null, o2: Pick<IUnidadeFederativa, 'id'> | null): boolean {
    return o1 && o2 ? this.getUnidadeFederativaIdentifier(o1) === this.getUnidadeFederativaIdentifier(o2) : o1 === o2;
  }

  addUnidadeFederativaToCollectionIfMissing<Type extends Pick<IUnidadeFederativa, 'id'>>(
    unidadeFederativaCollection: Type[],
    ...unidadeFederativasToCheck: (Type | null | undefined)[]
  ): Type[] {
    const unidadeFederativas: Type[] = unidadeFederativasToCheck.filter(
      unidadeFederativaItem => unidadeFederativaItem !== null && unidadeFederativaItem !== undefined,
    );
    if (unidadeFederativas.length > 0) {
      const unidadeFederativaCollectionIdentifiers = unidadeFederativaCollection.map(unidadeFederativaItem =>
        this.getUnidadeFederativaIdentifier(unidadeFederativaItem),
      );
      const unidadeFederativasToAdd = unidadeFederativas.filter(unidadeFederativaItem => {
        const unidadeFederativaIdentifier = this.getUnidadeFederativaIdentifier(unidadeFederativaItem);
        if (unidadeFederativaCollectionIdentifiers.includes(unidadeFederativaIdentifier)) {
          return false;
        }
        unidadeFederativaCollectionIdentifiers.push(unidadeFederativaIdentifier);
        return true;
      });
      return [...unidadeFederativasToAdd, ...unidadeFederativaCollection];
    }
    return unidadeFederativaCollection;
  }
}
