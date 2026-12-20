import { HttpClient, HttpResponse, httpResource } from '@angular/common/http';
import { Service, computed, inject, signal } from '@angular/core';

import { Observable } from 'rxjs';

import { serverApiUrl } from 'app/config';
import { createRequestOption } from 'app/core/request';
import { IOcupacao, NewOcupacao } from '../ocupacao.model';

export type PartialUpdateOcupacao = Partial<IOcupacao> & Pick<IOcupacao, 'id'>;

@Service()
export class OcupacaosService {
  readonly ocupacaosParams = signal<Record<string, string | number | boolean | readonly (string | number | boolean)[]> | undefined>(
    undefined,
  );
  readonly ocupacaosResource = httpResource<IOcupacao[]>(() => {
    const params = this.ocupacaosParams();
    if (!params) {
      return undefined;
    }
    return { url: this.resourceUrl, params };
  });
  /**
   * This signal holds the list of ocupacao that have been fetched. It is updated when the ocupacaosResource emits a new value.
   * In case of error while fetching the ocupacaos, the signal is set to an empty array.
   */
  readonly ocupacaos = computed(() => (this.ocupacaosResource.hasValue() ? this.ocupacaosResource.value() : []));
  protected readonly resourceUrl = `${serverApiUrl}api/ocupacaos`;
}

@Service()
export class OcupacaoService extends OcupacaosService {
  protected readonly http = inject(HttpClient);

  create(ocupacao: NewOcupacao): Observable<IOcupacao> {
    return this.http.post<IOcupacao>(this.resourceUrl, ocupacao);
  }

  update(ocupacao: IOcupacao): Observable<IOcupacao> {
    return this.http.put<IOcupacao>(`${this.resourceUrl}/${encodeURIComponent(this.getOcupacaoIdentifier(ocupacao))}`, ocupacao);
  }

  partialUpdate(ocupacao: PartialUpdateOcupacao): Observable<IOcupacao> {
    return this.http.patch<IOcupacao>(`${this.resourceUrl}/${encodeURIComponent(this.getOcupacaoIdentifier(ocupacao))}`, ocupacao);
  }

  find(id: number): Observable<IOcupacao> {
    return this.http.get<IOcupacao>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  query(req?: any): Observable<HttpResponse<IOcupacao[]>> {
    const options = createRequestOption(req);
    return this.http.get<IOcupacao[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  delete(id: number): Observable<undefined> {
    return this.http.delete<undefined>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  getOcupacaoIdentifier(ocupacao: Pick<IOcupacao, 'id'>): number {
    return ocupacao.id;
  }

  compareOcupacao(o1: Pick<IOcupacao, 'id'> | null, o2: Pick<IOcupacao, 'id'> | null): boolean {
    return o1 && o2 ? this.getOcupacaoIdentifier(o1) === this.getOcupacaoIdentifier(o2) : o1 === o2;
  }

  addOcupacaoToCollectionIfMissing<Type extends Pick<IOcupacao, 'id'>>(
    ocupacaoCollection: Type[],
    ...ocupacaosToCheck: (Type | null | undefined)[]
  ): Type[] {
    const ocupacaos: Type[] = ocupacaosToCheck.filter(ocupacaoItem => ocupacaoItem !== null && ocupacaoItem !== undefined);
    if (ocupacaos.length > 0) {
      const ocupacaoCollectionIdentifiers = ocupacaoCollection.map(ocupacaoItem => this.getOcupacaoIdentifier(ocupacaoItem));
      const ocupacaosToAdd = ocupacaos.filter(ocupacaoItem => {
        const ocupacaoIdentifier = this.getOcupacaoIdentifier(ocupacaoItem);
        if (ocupacaoCollectionIdentifiers.includes(ocupacaoIdentifier)) {
          return false;
        }
        ocupacaoCollectionIdentifiers.push(ocupacaoIdentifier);
        return true;
      });
      return [...ocupacaosToAdd, ...ocupacaoCollection];
    }
    return ocupacaoCollection;
  }
}
