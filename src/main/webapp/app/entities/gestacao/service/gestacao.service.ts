import { HttpClient, HttpResponse, httpResource } from '@angular/common/http';
import { Service, computed, inject, signal } from '@angular/core';

import dayjs from 'dayjs/esm';
import { Observable, map } from 'rxjs';

import { serverApiUrl } from 'app/config';
import { createRequestOption } from 'app/core/request';
import { IGestacao, NewGestacao } from '../gestacao.model';

export type PartialUpdateGestacao = Partial<IGestacao> & Pick<IGestacao, 'id'>;

type RestOf<T extends IGestacao | NewGestacao> = Omit<T, 'dataUltimaMenstruacao' | 'dataDePartoProvavel' | 'dataDePartoUltrassom'> & {
  dataUltimaMenstruacao?: string | null;
  dataDePartoProvavel?: string | null;
  dataDePartoUltrassom?: string | null;
};

export type RestGestacao = RestOf<IGestacao>;

export type NewRestGestacao = RestOf<NewGestacao>;

export type PartialUpdateRestGestacao = RestOf<PartialUpdateGestacao>;

@Service()
export class GestacaosService {
  readonly gestacaosParams = signal<Record<string, string | number | boolean | readonly (string | number | boolean)[]> | undefined>(
    undefined,
  );
  readonly gestacaosResource = httpResource<RestGestacao[]>(() => {
    const params = this.gestacaosParams();
    if (!params) {
      return undefined;
    }
    return { url: this.resourceUrl, params };
  });
  /**
   * This signal holds the list of gestacao that have been fetched. It is updated when the gestacaosResource emits a new value.
   * In case of error while fetching the gestacaos, the signal is set to an empty array.
   */
  readonly gestacaos = computed(() =>
    (this.gestacaosResource.hasValue() ? this.gestacaosResource.value() : []).map(item => this.convertValueFromServer(item)),
  );
  protected readonly resourceUrl = `${serverApiUrl}api/gestacaos`;

  protected convertValueFromServer(restGestacao: RestGestacao): IGestacao {
    return {
      ...restGestacao,
      dataUltimaMenstruacao: restGestacao.dataUltimaMenstruacao ? dayjs(restGestacao.dataUltimaMenstruacao) : undefined,
      dataDePartoProvavel: restGestacao.dataDePartoProvavel ? dayjs(restGestacao.dataDePartoProvavel) : undefined,
      dataDePartoUltrassom: restGestacao.dataDePartoUltrassom ? dayjs(restGestacao.dataDePartoUltrassom) : undefined,
    };
  }
}

@Service()
export class GestacaoService extends GestacaosService {
  protected readonly http = inject(HttpClient);

  create(gestacao: NewGestacao): Observable<IGestacao> {
    const copy = this.convertValueFromClient(gestacao);
    return this.http.post<RestGestacao>(this.resourceUrl, copy).pipe(map(res => this.convertResponseFromServer(res)));
  }

  update(gestacao: IGestacao): Observable<IGestacao> {
    const copy = this.convertValueFromClient(gestacao);
    return this.http
      .put<RestGestacao>(`${this.resourceUrl}/${encodeURIComponent(this.getGestacaoIdentifier(gestacao))}`, copy)
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  partialUpdate(gestacao: PartialUpdateGestacao): Observable<IGestacao> {
    const copy = this.convertValueFromClient(gestacao);
    return this.http
      .patch<RestGestacao>(`${this.resourceUrl}/${encodeURIComponent(this.getGestacaoIdentifier(gestacao))}`, copy)
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  find(id: number): Observable<IGestacao> {
    return this.http
      .get<RestGestacao>(`${this.resourceUrl}/${encodeURIComponent(id)}`)
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  query(req?: any): Observable<HttpResponse<IGestacao[]>> {
    const options = createRequestOption(req);
    return this.http
      .get<RestGestacao[]>(this.resourceUrl, { params: options, observe: 'response' })
      .pipe(map(res => res.clone({ body: this.convertResponseArrayFromServer(res.body!) })));
  }

  delete(id: number): Observable<undefined> {
    return this.http.delete<undefined>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  getGestacaoIdentifier(gestacao: Pick<IGestacao, 'id'>): number {
    return gestacao.id;
  }

  compareGestacao(o1: Pick<IGestacao, 'id'> | null, o2: Pick<IGestacao, 'id'> | null): boolean {
    return o1 && o2 ? this.getGestacaoIdentifier(o1) === this.getGestacaoIdentifier(o2) : o1 === o2;
  }

  addGestacaoToCollectionIfMissing<Type extends Pick<IGestacao, 'id'>>(
    gestacaoCollection: Type[],
    ...gestacaosToCheck: (Type | null | undefined)[]
  ): Type[] {
    const gestacaos: Type[] = gestacaosToCheck.filter(gestacaoItem => gestacaoItem !== null && gestacaoItem !== undefined);
    if (gestacaos.length > 0) {
      const gestacaoCollectionIdentifiers = gestacaoCollection.map(gestacaoItem => this.getGestacaoIdentifier(gestacaoItem));
      const gestacaosToAdd = gestacaos.filter(gestacaoItem => {
        const gestacaoIdentifier = this.getGestacaoIdentifier(gestacaoItem);
        if (gestacaoCollectionIdentifiers.includes(gestacaoIdentifier)) {
          return false;
        }
        gestacaoCollectionIdentifiers.push(gestacaoIdentifier);
        return true;
      });
      return [...gestacaosToAdd, ...gestacaoCollection];
    }
    return gestacaoCollection;
  }

  protected convertValueFromClient<T extends IGestacao | NewGestacao | PartialUpdateGestacao>(gestacao: T): RestOf<T> {
    return {
      ...gestacao,
      dataUltimaMenstruacao: gestacao.dataUltimaMenstruacao?.toJSON() ?? null,
      dataDePartoProvavel: gestacao.dataDePartoProvavel?.toJSON() ?? null,
      dataDePartoUltrassom: gestacao.dataDePartoUltrassom?.toJSON() ?? null,
    };
  }

  protected convertResponseFromServer(res: RestGestacao): IGestacao {
    return this.convertValueFromServer(res);
  }

  protected convertResponseArrayFromServer(res: RestGestacao[]): IGestacao[] {
    return res.map(item => this.convertValueFromServer(item));
  }
}
