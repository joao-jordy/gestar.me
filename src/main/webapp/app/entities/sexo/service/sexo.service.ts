import { HttpClient, HttpResponse, httpResource } from '@angular/common/http';
import { Service, computed, inject, signal } from '@angular/core';

import { Observable } from 'rxjs';

import { serverApiUrl } from 'app/config';
import { createRequestOption } from 'app/core/request';
import { ISexo, NewSexo } from '../sexo.model';

export type PartialUpdateSexo = Partial<ISexo> & Pick<ISexo, 'id'>;

@Service()
export class SexosService {
  readonly sexosParams = signal<Record<string, string | number | boolean | readonly (string | number | boolean)[]> | undefined>(undefined);
  readonly sexosResource = httpResource<ISexo[]>(() => {
    const params = this.sexosParams();
    if (!params) {
      return undefined;
    }
    return { url: this.resourceUrl, params };
  });
  /**
   * This signal holds the list of sexo that have been fetched. It is updated when the sexosResource emits a new value.
   * In case of error while fetching the sexos, the signal is set to an empty array.
   */
  readonly sexos = computed(() => (this.sexosResource.hasValue() ? this.sexosResource.value() : []));
  protected readonly resourceUrl = `${serverApiUrl}api/sexos`;
}

@Service()
export class SexoService extends SexosService {
  protected readonly http = inject(HttpClient);

  create(sexo: NewSexo): Observable<ISexo> {
    return this.http.post<ISexo>(this.resourceUrl, sexo);
  }

  update(sexo: ISexo): Observable<ISexo> {
    return this.http.put<ISexo>(`${this.resourceUrl}/${encodeURIComponent(this.getSexoIdentifier(sexo))}`, sexo);
  }

  partialUpdate(sexo: PartialUpdateSexo): Observable<ISexo> {
    return this.http.patch<ISexo>(`${this.resourceUrl}/${encodeURIComponent(this.getSexoIdentifier(sexo))}`, sexo);
  }

  find(id: number): Observable<ISexo> {
    return this.http.get<ISexo>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  query(req?: any): Observable<HttpResponse<ISexo[]>> {
    const options = createRequestOption(req);
    return this.http.get<ISexo[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  delete(id: number): Observable<undefined> {
    return this.http.delete<undefined>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  getSexoIdentifier(sexo: Pick<ISexo, 'id'>): number {
    return sexo.id;
  }

  compareSexo(o1: Pick<ISexo, 'id'> | null, o2: Pick<ISexo, 'id'> | null): boolean {
    return o1 && o2 ? this.getSexoIdentifier(o1) === this.getSexoIdentifier(o2) : o1 === o2;
  }

  addSexoToCollectionIfMissing<Type extends Pick<ISexo, 'id'>>(
    sexoCollection: Type[],
    ...sexosToCheck: (Type | null | undefined)[]
  ): Type[] {
    const sexos: Type[] = sexosToCheck.filter(sexoItem => sexoItem !== null && sexoItem !== undefined);
    if (sexos.length > 0) {
      const sexoCollectionIdentifiers = sexoCollection.map(sexoItem => this.getSexoIdentifier(sexoItem));
      const sexosToAdd = sexos.filter(sexoItem => {
        const sexoIdentifier = this.getSexoIdentifier(sexoItem);
        if (sexoCollectionIdentifiers.includes(sexoIdentifier)) {
          return false;
        }
        sexoCollectionIdentifiers.push(sexoIdentifier);
        return true;
      });
      return [...sexosToAdd, ...sexoCollection];
    }
    return sexoCollection;
  }
}
