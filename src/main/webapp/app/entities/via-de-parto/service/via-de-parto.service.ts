import { HttpClient, HttpResponse, httpResource } from '@angular/common/http';
import { Service, computed, inject, signal } from '@angular/core';

import { Observable } from 'rxjs';

import { serverApiUrl } from 'app/config';
import { createRequestOption } from 'app/core/request';
import { IViaDeParto, NewViaDeParto } from '../via-de-parto.model';

export type PartialUpdateViaDeParto = Partial<IViaDeParto> & Pick<IViaDeParto, 'id'>;

@Service()
export class ViaDePartosService {
  readonly viaDePartosParams = signal<Record<string, string | number | boolean | readonly (string | number | boolean)[]> | undefined>(
    undefined,
  );
  readonly viaDePartosResource = httpResource<IViaDeParto[]>(() => {
    const params = this.viaDePartosParams();
    if (!params) {
      return undefined;
    }
    return { url: this.resourceUrl, params };
  });
  /**
   * This signal holds the list of viaDeParto that have been fetched. It is updated when the viaDePartosResource emits a new value.
   * In case of error while fetching the viaDePartos, the signal is set to an empty array.
   */
  readonly viaDePartos = computed(() => (this.viaDePartosResource.hasValue() ? this.viaDePartosResource.value() : []));
  protected readonly resourceUrl = `${serverApiUrl}api/via-de-partos`;
}

@Service()
export class ViaDePartoService extends ViaDePartosService {
  protected readonly http = inject(HttpClient);

  create(viaDeParto: NewViaDeParto): Observable<IViaDeParto> {
    return this.http.post<IViaDeParto>(this.resourceUrl, viaDeParto);
  }

  update(viaDeParto: IViaDeParto): Observable<IViaDeParto> {
    return this.http.put<IViaDeParto>(`${this.resourceUrl}/${encodeURIComponent(this.getViaDePartoIdentifier(viaDeParto))}`, viaDeParto);
  }

  partialUpdate(viaDeParto: PartialUpdateViaDeParto): Observable<IViaDeParto> {
    return this.http.patch<IViaDeParto>(`${this.resourceUrl}/${encodeURIComponent(this.getViaDePartoIdentifier(viaDeParto))}`, viaDeParto);
  }

  find(id: number): Observable<IViaDeParto> {
    return this.http.get<IViaDeParto>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  query(req?: any): Observable<HttpResponse<IViaDeParto[]>> {
    const options = createRequestOption(req);
    return this.http.get<IViaDeParto[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  delete(id: number): Observable<undefined> {
    return this.http.delete<undefined>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  getViaDePartoIdentifier(viaDeParto: Pick<IViaDeParto, 'id'>): number {
    return viaDeParto.id;
  }

  compareViaDeParto(o1: Pick<IViaDeParto, 'id'> | null, o2: Pick<IViaDeParto, 'id'> | null): boolean {
    return o1 && o2 ? this.getViaDePartoIdentifier(o1) === this.getViaDePartoIdentifier(o2) : o1 === o2;
  }

  addViaDePartoToCollectionIfMissing<Type extends Pick<IViaDeParto, 'id'>>(
    viaDePartoCollection: Type[],
    ...viaDePartosToCheck: (Type | null | undefined)[]
  ): Type[] {
    const viaDePartos: Type[] = viaDePartosToCheck.filter(viaDePartoItem => viaDePartoItem !== null && viaDePartoItem !== undefined);
    if (viaDePartos.length > 0) {
      const viaDePartoCollectionIdentifiers = viaDePartoCollection.map(viaDePartoItem => this.getViaDePartoIdentifier(viaDePartoItem));
      const viaDePartosToAdd = viaDePartos.filter(viaDePartoItem => {
        const viaDePartoIdentifier = this.getViaDePartoIdentifier(viaDePartoItem);
        if (viaDePartoCollectionIdentifiers.includes(viaDePartoIdentifier)) {
          return false;
        }
        viaDePartoCollectionIdentifiers.push(viaDePartoIdentifier);
        return true;
      });
      return [...viaDePartosToAdd, ...viaDePartoCollection];
    }
    return viaDePartoCollection;
  }
}
