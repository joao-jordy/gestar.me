import { HttpClient, HttpResponse, httpResource } from '@angular/common/http';
import { Service, computed, inject, signal } from '@angular/core';

import { Observable } from 'rxjs';

import { serverApiUrl } from 'app/config';
import { createRequestOption } from 'app/core/request';
import { IProfissao, NewProfissao } from '../profissao.model';

export type PartialUpdateProfissao = Partial<IProfissao> & Pick<IProfissao, 'id'>;

@Service()
export class ProfissaosService {
  readonly profissaosParams = signal<Record<string, string | number | boolean | readonly (string | number | boolean)[]> | undefined>(
    undefined,
  );
  readonly profissaosResource = httpResource<IProfissao[]>(() => {
    const params = this.profissaosParams();
    if (!params) {
      return undefined;
    }
    return { url: this.resourceUrl, params };
  });
  /**
   * This signal holds the list of profissao that have been fetched. It is updated when the profissaosResource emits a new value.
   * In case of error while fetching the profissaos, the signal is set to an empty array.
   */
  readonly profissaos = computed(() => (this.profissaosResource.hasValue() ? this.profissaosResource.value() : []));
  protected readonly resourceUrl = `${serverApiUrl}api/profissaos`;
}

@Service()
export class ProfissaoService extends ProfissaosService {
  protected readonly http = inject(HttpClient);

  create(profissao: NewProfissao): Observable<IProfissao> {
    return this.http.post<IProfissao>(this.resourceUrl, profissao);
  }

  update(profissao: IProfissao): Observable<IProfissao> {
    return this.http.put<IProfissao>(`${this.resourceUrl}/${encodeURIComponent(this.getProfissaoIdentifier(profissao))}`, profissao);
  }

  partialUpdate(profissao: PartialUpdateProfissao): Observable<IProfissao> {
    return this.http.patch<IProfissao>(`${this.resourceUrl}/${encodeURIComponent(this.getProfissaoIdentifier(profissao))}`, profissao);
  }

  find(id: number): Observable<IProfissao> {
    return this.http.get<IProfissao>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  query(req?: any): Observable<HttpResponse<IProfissao[]>> {
    const options = createRequestOption(req);
    return this.http.get<IProfissao[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  delete(id: number): Observable<undefined> {
    return this.http.delete<undefined>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  getProfissaoIdentifier(profissao: Pick<IProfissao, 'id'>): number {
    return profissao.id;
  }

  compareProfissao(o1: Pick<IProfissao, 'id'> | null, o2: Pick<IProfissao, 'id'> | null): boolean {
    return o1 && o2 ? this.getProfissaoIdentifier(o1) === this.getProfissaoIdentifier(o2) : o1 === o2;
  }

  addProfissaoToCollectionIfMissing<Type extends Pick<IProfissao, 'id'>>(
    profissaoCollection: Type[],
    ...profissaosToCheck: (Type | null | undefined)[]
  ): Type[] {
    const profissaos: Type[] = profissaosToCheck.filter(profissaoItem => profissaoItem !== null && profissaoItem !== undefined);
    if (profissaos.length > 0) {
      const profissaoCollectionIdentifiers = profissaoCollection.map(profissaoItem => this.getProfissaoIdentifier(profissaoItem));
      const profissaosToAdd = profissaos.filter(profissaoItem => {
        const profissaoIdentifier = this.getProfissaoIdentifier(profissaoItem);
        if (profissaoCollectionIdentifiers.includes(profissaoIdentifier)) {
          return false;
        }
        profissaoCollectionIdentifiers.push(profissaoIdentifier);
        return true;
      });
      return [...profissaosToAdd, ...profissaoCollection];
    }
    return profissaoCollection;
  }
}
