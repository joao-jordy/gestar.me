import { HttpClient, HttpResponse, httpResource } from '@angular/common/http';
import { Service, computed, inject, signal } from '@angular/core';

import { Observable } from 'rxjs';

import { serverApiUrl } from 'app/config';
import { createRequestOption } from 'app/core/request';
import { ITipoSanguineo, NewTipoSanguineo } from '../tipo-sanguineo.model';

export type PartialUpdateTipoSanguineo = Partial<ITipoSanguineo> & Pick<ITipoSanguineo, 'id'>;

@Service()
export class TipoSanguineosService {
  readonly tipoSanguineosParams = signal<Record<string, string | number | boolean | readonly (string | number | boolean)[]> | undefined>(
    undefined,
  );
  readonly tipoSanguineosResource = httpResource<ITipoSanguineo[]>(() => {
    const params = this.tipoSanguineosParams();
    if (!params) {
      return undefined;
    }
    return { url: this.resourceUrl, params };
  });
  /**
   * This signal holds the list of tipoSanguineo that have been fetched. It is updated when the tipoSanguineosResource emits a new value.
   * In case of error while fetching the tipoSanguineos, the signal is set to an empty array.
   */
  readonly tipoSanguineos = computed(() => (this.tipoSanguineosResource.hasValue() ? this.tipoSanguineosResource.value() : []));
  protected readonly resourceUrl = `${serverApiUrl}api/tipo-sanguineos`;
}

@Service()
export class TipoSanguineoService extends TipoSanguineosService {
  protected readonly http = inject(HttpClient);

  create(tipoSanguineo: NewTipoSanguineo): Observable<ITipoSanguineo> {
    return this.http.post<ITipoSanguineo>(this.resourceUrl, tipoSanguineo);
  }

  update(tipoSanguineo: ITipoSanguineo): Observable<ITipoSanguineo> {
    return this.http.put<ITipoSanguineo>(
      `${this.resourceUrl}/${encodeURIComponent(this.getTipoSanguineoIdentifier(tipoSanguineo))}`,
      tipoSanguineo,
    );
  }

  partialUpdate(tipoSanguineo: PartialUpdateTipoSanguineo): Observable<ITipoSanguineo> {
    return this.http.patch<ITipoSanguineo>(
      `${this.resourceUrl}/${encodeURIComponent(this.getTipoSanguineoIdentifier(tipoSanguineo))}`,
      tipoSanguineo,
    );
  }

  find(id: number): Observable<ITipoSanguineo> {
    return this.http.get<ITipoSanguineo>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  query(req?: any): Observable<HttpResponse<ITipoSanguineo[]>> {
    const options = createRequestOption(req);
    return this.http.get<ITipoSanguineo[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  delete(id: number): Observable<undefined> {
    return this.http.delete<undefined>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  getTipoSanguineoIdentifier(tipoSanguineo: Pick<ITipoSanguineo, 'id'>): number {
    return tipoSanguineo.id;
  }

  compareTipoSanguineo(o1: Pick<ITipoSanguineo, 'id'> | null, o2: Pick<ITipoSanguineo, 'id'> | null): boolean {
    return o1 && o2 ? this.getTipoSanguineoIdentifier(o1) === this.getTipoSanguineoIdentifier(o2) : o1 === o2;
  }

  addTipoSanguineoToCollectionIfMissing<Type extends Pick<ITipoSanguineo, 'id'>>(
    tipoSanguineoCollection: Type[],
    ...tipoSanguineosToCheck: (Type | null | undefined)[]
  ): Type[] {
    const tipoSanguineos: Type[] = tipoSanguineosToCheck.filter(
      tipoSanguineoItem => tipoSanguineoItem !== null && tipoSanguineoItem !== undefined,
    );
    if (tipoSanguineos.length > 0) {
      const tipoSanguineoCollectionIdentifiers = tipoSanguineoCollection.map(tipoSanguineoItem =>
        this.getTipoSanguineoIdentifier(tipoSanguineoItem),
      );
      const tipoSanguineosToAdd = tipoSanguineos.filter(tipoSanguineoItem => {
        const tipoSanguineoIdentifier = this.getTipoSanguineoIdentifier(tipoSanguineoItem);
        if (tipoSanguineoCollectionIdentifiers.includes(tipoSanguineoIdentifier)) {
          return false;
        }
        tipoSanguineoCollectionIdentifiers.push(tipoSanguineoIdentifier);
        return true;
      });
      return [...tipoSanguineosToAdd, ...tipoSanguineoCollection];
    }
    return tipoSanguineoCollection;
  }
}
