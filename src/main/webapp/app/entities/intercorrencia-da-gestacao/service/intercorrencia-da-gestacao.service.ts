import { HttpClient, HttpResponse, httpResource } from '@angular/common/http';
import { Service, computed, inject, signal } from '@angular/core';

import { Observable } from 'rxjs';

import { serverApiUrl } from 'app/config';
import { createRequestOption } from 'app/core/request';
import { IIntercorrenciaDaGestacao, NewIntercorrenciaDaGestacao } from '../intercorrencia-da-gestacao.model';

export type PartialUpdateIntercorrenciaDaGestacao = Partial<IIntercorrenciaDaGestacao> & Pick<IIntercorrenciaDaGestacao, 'id'>;

@Service()
export class IntercorrenciaDaGestacaosService {
  readonly intercorrenciaDaGestacaosParams = signal<
    Record<string, string | number | boolean | readonly (string | number | boolean)[]> | undefined
  >(undefined);
  readonly intercorrenciaDaGestacaosResource = httpResource<IIntercorrenciaDaGestacao[]>(() => {
    const params = this.intercorrenciaDaGestacaosParams();
    if (!params) {
      return undefined;
    }
    return { url: this.resourceUrl, params };
  });
  /**
   * This signal holds the list of intercorrenciaDaGestacao that have been fetched. It is updated when the intercorrenciaDaGestacaosResource emits a new value.
   * In case of error while fetching the intercorrenciaDaGestacaos, the signal is set to an empty array.
   */
  readonly intercorrenciaDaGestacaos = computed(() =>
    this.intercorrenciaDaGestacaosResource.hasValue() ? this.intercorrenciaDaGestacaosResource.value() : [],
  );
  protected readonly resourceUrl = `${serverApiUrl}api/intercorrencia-da-gestacaos`;
}

@Service()
export class IntercorrenciaDaGestacaoService extends IntercorrenciaDaGestacaosService {
  protected readonly http = inject(HttpClient);

  create(intercorrenciaDaGestacao: NewIntercorrenciaDaGestacao): Observable<IIntercorrenciaDaGestacao> {
    return this.http.post<IIntercorrenciaDaGestacao>(this.resourceUrl, intercorrenciaDaGestacao);
  }

  update(intercorrenciaDaGestacao: IIntercorrenciaDaGestacao): Observable<IIntercorrenciaDaGestacao> {
    return this.http.put<IIntercorrenciaDaGestacao>(
      `${this.resourceUrl}/${encodeURIComponent(this.getIntercorrenciaDaGestacaoIdentifier(intercorrenciaDaGestacao))}`,
      intercorrenciaDaGestacao,
    );
  }

  partialUpdate(intercorrenciaDaGestacao: PartialUpdateIntercorrenciaDaGestacao): Observable<IIntercorrenciaDaGestacao> {
    return this.http.patch<IIntercorrenciaDaGestacao>(
      `${this.resourceUrl}/${encodeURIComponent(this.getIntercorrenciaDaGestacaoIdentifier(intercorrenciaDaGestacao))}`,
      intercorrenciaDaGestacao,
    );
  }

  find(id: number): Observable<IIntercorrenciaDaGestacao> {
    return this.http.get<IIntercorrenciaDaGestacao>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  query(req?: any): Observable<HttpResponse<IIntercorrenciaDaGestacao[]>> {
    const options = createRequestOption(req);
    return this.http.get<IIntercorrenciaDaGestacao[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  delete(id: number): Observable<undefined> {
    return this.http.delete<undefined>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  getIntercorrenciaDaGestacaoIdentifier(intercorrenciaDaGestacao: Pick<IIntercorrenciaDaGestacao, 'id'>): number {
    return intercorrenciaDaGestacao.id;
  }

  compareIntercorrenciaDaGestacao(
    o1: Pick<IIntercorrenciaDaGestacao, 'id'> | null,
    o2: Pick<IIntercorrenciaDaGestacao, 'id'> | null,
  ): boolean {
    return o1 && o2 ? this.getIntercorrenciaDaGestacaoIdentifier(o1) === this.getIntercorrenciaDaGestacaoIdentifier(o2) : o1 === o2;
  }

  addIntercorrenciaDaGestacaoToCollectionIfMissing<Type extends Pick<IIntercorrenciaDaGestacao, 'id'>>(
    intercorrenciaDaGestacaoCollection: Type[],
    ...intercorrenciaDaGestacaosToCheck: (Type | null | undefined)[]
  ): Type[] {
    const intercorrenciaDaGestacaos: Type[] = intercorrenciaDaGestacaosToCheck.filter(
      intercorrenciaDaGestacaoItem => intercorrenciaDaGestacaoItem !== null && intercorrenciaDaGestacaoItem !== undefined,
    );
    if (intercorrenciaDaGestacaos.length > 0) {
      const intercorrenciaDaGestacaoCollectionIdentifiers = intercorrenciaDaGestacaoCollection.map(intercorrenciaDaGestacaoItem =>
        this.getIntercorrenciaDaGestacaoIdentifier(intercorrenciaDaGestacaoItem),
      );
      const intercorrenciaDaGestacaosToAdd = intercorrenciaDaGestacaos.filter(intercorrenciaDaGestacaoItem => {
        const intercorrenciaDaGestacaoIdentifier = this.getIntercorrenciaDaGestacaoIdentifier(intercorrenciaDaGestacaoItem);
        if (intercorrenciaDaGestacaoCollectionIdentifiers.includes(intercorrenciaDaGestacaoIdentifier)) {
          return false;
        }
        intercorrenciaDaGestacaoCollectionIdentifiers.push(intercorrenciaDaGestacaoIdentifier);
        return true;
      });
      return [...intercorrenciaDaGestacaosToAdd, ...intercorrenciaDaGestacaoCollection];
    }
    return intercorrenciaDaGestacaoCollection;
  }
}
