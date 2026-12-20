import { HttpClient, HttpResponse, httpResource } from '@angular/common/http';
import { Service, computed, inject, signal } from '@angular/core';

import { Observable } from 'rxjs';

import { serverApiUrl } from 'app/config';
import { createRequestOption } from 'app/core/request';
import { IPosicaoDeParto, NewPosicaoDeParto } from '../posicao-de-parto.model';

export type PartialUpdatePosicaoDeParto = Partial<IPosicaoDeParto> & Pick<IPosicaoDeParto, 'id'>;

@Service()
export class PosicaoDePartosService {
  readonly posicaoDePartosParams = signal<Record<string, string | number | boolean | readonly (string | number | boolean)[]> | undefined>(
    undefined,
  );
  readonly posicaoDePartosResource = httpResource<IPosicaoDeParto[]>(() => {
    const params = this.posicaoDePartosParams();
    if (!params) {
      return undefined;
    }
    return { url: this.resourceUrl, params };
  });
  /**
   * This signal holds the list of posicaoDeParto that have been fetched. It is updated when the posicaoDePartosResource emits a new value.
   * In case of error while fetching the posicaoDePartos, the signal is set to an empty array.
   */
  readonly posicaoDePartos = computed(() => (this.posicaoDePartosResource.hasValue() ? this.posicaoDePartosResource.value() : []));
  protected readonly resourceUrl = `${serverApiUrl}api/posicao-de-partos`;
}

@Service()
export class PosicaoDePartoService extends PosicaoDePartosService {
  protected readonly http = inject(HttpClient);

  create(posicaoDeParto: NewPosicaoDeParto): Observable<IPosicaoDeParto> {
    return this.http.post<IPosicaoDeParto>(this.resourceUrl, posicaoDeParto);
  }

  update(posicaoDeParto: IPosicaoDeParto): Observable<IPosicaoDeParto> {
    return this.http.put<IPosicaoDeParto>(
      `${this.resourceUrl}/${encodeURIComponent(this.getPosicaoDePartoIdentifier(posicaoDeParto))}`,
      posicaoDeParto,
    );
  }

  partialUpdate(posicaoDeParto: PartialUpdatePosicaoDeParto): Observable<IPosicaoDeParto> {
    return this.http.patch<IPosicaoDeParto>(
      `${this.resourceUrl}/${encodeURIComponent(this.getPosicaoDePartoIdentifier(posicaoDeParto))}`,
      posicaoDeParto,
    );
  }

  find(id: number): Observable<IPosicaoDeParto> {
    return this.http.get<IPosicaoDeParto>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  query(req?: any): Observable<HttpResponse<IPosicaoDeParto[]>> {
    const options = createRequestOption(req);
    return this.http.get<IPosicaoDeParto[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  delete(id: number): Observable<undefined> {
    return this.http.delete<undefined>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  getPosicaoDePartoIdentifier(posicaoDeParto: Pick<IPosicaoDeParto, 'id'>): number {
    return posicaoDeParto.id;
  }

  comparePosicaoDeParto(o1: Pick<IPosicaoDeParto, 'id'> | null, o2: Pick<IPosicaoDeParto, 'id'> | null): boolean {
    return o1 && o2 ? this.getPosicaoDePartoIdentifier(o1) === this.getPosicaoDePartoIdentifier(o2) : o1 === o2;
  }

  addPosicaoDePartoToCollectionIfMissing<Type extends Pick<IPosicaoDeParto, 'id'>>(
    posicaoDePartoCollection: Type[],
    ...posicaoDePartosToCheck: (Type | null | undefined)[]
  ): Type[] {
    const posicaoDePartos: Type[] = posicaoDePartosToCheck.filter(
      posicaoDePartoItem => posicaoDePartoItem !== null && posicaoDePartoItem !== undefined,
    );
    if (posicaoDePartos.length > 0) {
      const posicaoDePartoCollectionIdentifiers = posicaoDePartoCollection.map(posicaoDePartoItem =>
        this.getPosicaoDePartoIdentifier(posicaoDePartoItem),
      );
      const posicaoDePartosToAdd = posicaoDePartos.filter(posicaoDePartoItem => {
        const posicaoDePartoIdentifier = this.getPosicaoDePartoIdentifier(posicaoDePartoItem);
        if (posicaoDePartoCollectionIdentifiers.includes(posicaoDePartoIdentifier)) {
          return false;
        }
        posicaoDePartoCollectionIdentifiers.push(posicaoDePartoIdentifier);
        return true;
      });
      return [...posicaoDePartosToAdd, ...posicaoDePartoCollection];
    }
    return posicaoDePartoCollection;
  }
}
