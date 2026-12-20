import { HttpClient, HttpResponse, httpResource } from '@angular/common/http';
import { Service, computed, inject, signal } from '@angular/core';

import dayjs from 'dayjs/esm';
import { Observable, map } from 'rxjs';

import { serverApiUrl } from 'app/config';
import { createRequestOption } from 'app/core/request';
import { IAvaliacaoDaGestacao, NewAvaliacaoDaGestacao } from '../avaliacao-da-gestacao.model';

export type PartialUpdateAvaliacaoDaGestacao = Partial<IAvaliacaoDaGestacao> & Pick<IAvaliacaoDaGestacao, 'id'>;

type RestOf<T extends IAvaliacaoDaGestacao | NewAvaliacaoDaGestacao> = Omit<T, 'dataDaAvaliacao'> & {
  dataDaAvaliacao?: string | null;
};

export type RestAvaliacaoDaGestacao = RestOf<IAvaliacaoDaGestacao>;

export type NewRestAvaliacaoDaGestacao = RestOf<NewAvaliacaoDaGestacao>;

export type PartialUpdateRestAvaliacaoDaGestacao = RestOf<PartialUpdateAvaliacaoDaGestacao>;

@Service()
export class AvaliacaoDaGestacaosService {
  readonly avaliacaoDaGestacaosParams = signal<
    Record<string, string | number | boolean | readonly (string | number | boolean)[]> | undefined
  >(undefined);
  readonly avaliacaoDaGestacaosResource = httpResource<RestAvaliacaoDaGestacao[]>(() => {
    const params = this.avaliacaoDaGestacaosParams();
    if (!params) {
      return undefined;
    }
    return { url: this.resourceUrl, params };
  });
  /**
   * This signal holds the list of avaliacaoDaGestacao that have been fetched. It is updated when the avaliacaoDaGestacaosResource emits a new value.
   * In case of error while fetching the avaliacaoDaGestacaos, the signal is set to an empty array.
   */
  readonly avaliacaoDaGestacaos = computed(() =>
    (this.avaliacaoDaGestacaosResource.hasValue() ? this.avaliacaoDaGestacaosResource.value() : []).map(item =>
      this.convertValueFromServer(item),
    ),
  );
  protected readonly resourceUrl = `${serverApiUrl}api/avaliacao-da-gestacaos`;

  protected convertValueFromServer(restAvaliacaoDaGestacao: RestAvaliacaoDaGestacao): IAvaliacaoDaGestacao {
    return {
      ...restAvaliacaoDaGestacao,
      dataDaAvaliacao: restAvaliacaoDaGestacao.dataDaAvaliacao ? dayjs(restAvaliacaoDaGestacao.dataDaAvaliacao) : undefined,
    };
  }
}

@Service()
export class AvaliacaoDaGestacaoService extends AvaliacaoDaGestacaosService {
  protected readonly http = inject(HttpClient);

  create(avaliacaoDaGestacao: NewAvaliacaoDaGestacao): Observable<IAvaliacaoDaGestacao> {
    const copy = this.convertValueFromClient(avaliacaoDaGestacao);
    return this.http.post<RestAvaliacaoDaGestacao>(this.resourceUrl, copy).pipe(map(res => this.convertResponseFromServer(res)));
  }

  update(avaliacaoDaGestacao: IAvaliacaoDaGestacao): Observable<IAvaliacaoDaGestacao> {
    const copy = this.convertValueFromClient(avaliacaoDaGestacao);
    return this.http
      .put<RestAvaliacaoDaGestacao>(
        `${this.resourceUrl}/${encodeURIComponent(this.getAvaliacaoDaGestacaoIdentifier(avaliacaoDaGestacao))}`,
        copy,
      )
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  partialUpdate(avaliacaoDaGestacao: PartialUpdateAvaliacaoDaGestacao): Observable<IAvaliacaoDaGestacao> {
    const copy = this.convertValueFromClient(avaliacaoDaGestacao);
    return this.http
      .patch<RestAvaliacaoDaGestacao>(
        `${this.resourceUrl}/${encodeURIComponent(this.getAvaliacaoDaGestacaoIdentifier(avaliacaoDaGestacao))}`,
        copy,
      )
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  find(id: number): Observable<IAvaliacaoDaGestacao> {
    return this.http
      .get<RestAvaliacaoDaGestacao>(`${this.resourceUrl}/${encodeURIComponent(id)}`)
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  query(req?: any): Observable<HttpResponse<IAvaliacaoDaGestacao[]>> {
    const options = createRequestOption(req);
    return this.http
      .get<RestAvaliacaoDaGestacao[]>(this.resourceUrl, { params: options, observe: 'response' })
      .pipe(map(res => res.clone({ body: this.convertResponseArrayFromServer(res.body!) })));
  }

  delete(id: number): Observable<undefined> {
    return this.http.delete<undefined>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  getAvaliacaoDaGestacaoIdentifier(avaliacaoDaGestacao: Pick<IAvaliacaoDaGestacao, 'id'>): number {
    return avaliacaoDaGestacao.id;
  }

  compareAvaliacaoDaGestacao(o1: Pick<IAvaliacaoDaGestacao, 'id'> | null, o2: Pick<IAvaliacaoDaGestacao, 'id'> | null): boolean {
    return o1 && o2 ? this.getAvaliacaoDaGestacaoIdentifier(o1) === this.getAvaliacaoDaGestacaoIdentifier(o2) : o1 === o2;
  }

  addAvaliacaoDaGestacaoToCollectionIfMissing<Type extends Pick<IAvaliacaoDaGestacao, 'id'>>(
    avaliacaoDaGestacaoCollection: Type[],
    ...avaliacaoDaGestacaosToCheck: (Type | null | undefined)[]
  ): Type[] {
    const avaliacaoDaGestacaos: Type[] = avaliacaoDaGestacaosToCheck.filter(
      avaliacaoDaGestacaoItem => avaliacaoDaGestacaoItem !== null && avaliacaoDaGestacaoItem !== undefined,
    );
    if (avaliacaoDaGestacaos.length > 0) {
      const avaliacaoDaGestacaoCollectionIdentifiers = avaliacaoDaGestacaoCollection.map(avaliacaoDaGestacaoItem =>
        this.getAvaliacaoDaGestacaoIdentifier(avaliacaoDaGestacaoItem),
      );
      const avaliacaoDaGestacaosToAdd = avaliacaoDaGestacaos.filter(avaliacaoDaGestacaoItem => {
        const avaliacaoDaGestacaoIdentifier = this.getAvaliacaoDaGestacaoIdentifier(avaliacaoDaGestacaoItem);
        if (avaliacaoDaGestacaoCollectionIdentifiers.includes(avaliacaoDaGestacaoIdentifier)) {
          return false;
        }
        avaliacaoDaGestacaoCollectionIdentifiers.push(avaliacaoDaGestacaoIdentifier);
        return true;
      });
      return [...avaliacaoDaGestacaosToAdd, ...avaliacaoDaGestacaoCollection];
    }
    return avaliacaoDaGestacaoCollection;
  }

  protected convertValueFromClient<T extends IAvaliacaoDaGestacao | NewAvaliacaoDaGestacao | PartialUpdateAvaliacaoDaGestacao>(
    avaliacaoDaGestacao: T,
  ): RestOf<T> {
    return {
      ...avaliacaoDaGestacao,
      dataDaAvaliacao: avaliacaoDaGestacao.dataDaAvaliacao?.toJSON() ?? null,
    };
  }

  protected convertResponseFromServer(res: RestAvaliacaoDaGestacao): IAvaliacaoDaGestacao {
    return this.convertValueFromServer(res);
  }

  protected convertResponseArrayFromServer(res: RestAvaliacaoDaGestacao[]): IAvaliacaoDaGestacao[] {
    return res.map(item => this.convertValueFromServer(item));
  }
}
