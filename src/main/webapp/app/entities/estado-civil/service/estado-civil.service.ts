import { HttpClient, HttpResponse, httpResource } from '@angular/common/http';
import { Service, computed, inject, signal } from '@angular/core';

import { Observable } from 'rxjs';

import { serverApiUrl } from 'app/config';
import { createRequestOption } from 'app/core/request';
import { IEstadoCivil, NewEstadoCivil } from '../estado-civil.model';

export type PartialUpdateEstadoCivil = Partial<IEstadoCivil> & Pick<IEstadoCivil, 'id'>;

@Service()
export class EstadoCivilsService {
  readonly estadoCivilsParams = signal<Record<string, string | number | boolean | readonly (string | number | boolean)[]> | undefined>(
    undefined,
  );
  readonly estadoCivilsResource = httpResource<IEstadoCivil[]>(() => {
    const params = this.estadoCivilsParams();
    if (!params) {
      return undefined;
    }
    return { url: this.resourceUrl, params };
  });
  /**
   * This signal holds the list of estadoCivil that have been fetched. It is updated when the estadoCivilsResource emits a new value.
   * In case of error while fetching the estadoCivils, the signal is set to an empty array.
   */
  readonly estadoCivils = computed(() => (this.estadoCivilsResource.hasValue() ? this.estadoCivilsResource.value() : []));
  protected readonly resourceUrl = `${serverApiUrl}api/estado-civils`;
}

@Service()
export class EstadoCivilService extends EstadoCivilsService {
  protected readonly http = inject(HttpClient);

  create(estadoCivil: NewEstadoCivil): Observable<IEstadoCivil> {
    return this.http.post<IEstadoCivil>(this.resourceUrl, estadoCivil);
  }

  update(estadoCivil: IEstadoCivil): Observable<IEstadoCivil> {
    return this.http.put<IEstadoCivil>(
      `${this.resourceUrl}/${encodeURIComponent(this.getEstadoCivilIdentifier(estadoCivil))}`,
      estadoCivil,
    );
  }

  partialUpdate(estadoCivil: PartialUpdateEstadoCivil): Observable<IEstadoCivil> {
    return this.http.patch<IEstadoCivil>(
      `${this.resourceUrl}/${encodeURIComponent(this.getEstadoCivilIdentifier(estadoCivil))}`,
      estadoCivil,
    );
  }

  find(id: number): Observable<IEstadoCivil> {
    return this.http.get<IEstadoCivil>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  query(req?: any): Observable<HttpResponse<IEstadoCivil[]>> {
    const options = createRequestOption(req);
    return this.http.get<IEstadoCivil[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  delete(id: number): Observable<undefined> {
    return this.http.delete<undefined>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  getEstadoCivilIdentifier(estadoCivil: Pick<IEstadoCivil, 'id'>): number {
    return estadoCivil.id;
  }

  compareEstadoCivil(o1: Pick<IEstadoCivil, 'id'> | null, o2: Pick<IEstadoCivil, 'id'> | null): boolean {
    return o1 && o2 ? this.getEstadoCivilIdentifier(o1) === this.getEstadoCivilIdentifier(o2) : o1 === o2;
  }

  addEstadoCivilToCollectionIfMissing<Type extends Pick<IEstadoCivil, 'id'>>(
    estadoCivilCollection: Type[],
    ...estadoCivilsToCheck: (Type | null | undefined)[]
  ): Type[] {
    const estadoCivils: Type[] = estadoCivilsToCheck.filter(estadoCivilItem => estadoCivilItem !== null && estadoCivilItem !== undefined);
    if (estadoCivils.length > 0) {
      const estadoCivilCollectionIdentifiers = estadoCivilCollection.map(estadoCivilItem => this.getEstadoCivilIdentifier(estadoCivilItem));
      const estadoCivilsToAdd = estadoCivils.filter(estadoCivilItem => {
        const estadoCivilIdentifier = this.getEstadoCivilIdentifier(estadoCivilItem);
        if (estadoCivilCollectionIdentifiers.includes(estadoCivilIdentifier)) {
          return false;
        }
        estadoCivilCollectionIdentifiers.push(estadoCivilIdentifier);
        return true;
      });
      return [...estadoCivilsToAdd, ...estadoCivilCollection];
    }
    return estadoCivilCollection;
  }
}
