import { HttpClient, HttpResponse, httpResource } from '@angular/common/http';
import { Service, computed, inject, signal } from '@angular/core';

import { Observable } from 'rxjs';

import { serverApiUrl } from 'app/config';
import { createRequestOption } from 'app/core/request';
import { ILocalDeNascimento, NewLocalDeNascimento } from '../local-de-nascimento.model';

export type PartialUpdateLocalDeNascimento = Partial<ILocalDeNascimento> & Pick<ILocalDeNascimento, 'id'>;

@Service()
export class LocalDeNascimentosService {
  readonly localDeNascimentosParams = signal<
    Record<string, string | number | boolean | readonly (string | number | boolean)[]> | undefined
  >(undefined);
  readonly localDeNascimentosResource = httpResource<ILocalDeNascimento[]>(() => {
    const params = this.localDeNascimentosParams();
    if (!params) {
      return undefined;
    }
    return { url: this.resourceUrl, params };
  });
  /**
   * This signal holds the list of localDeNascimento that have been fetched. It is updated when the localDeNascimentosResource emits a new value.
   * In case of error while fetching the localDeNascimentos, the signal is set to an empty array.
   */
  readonly localDeNascimentos = computed(() => (this.localDeNascimentosResource.hasValue() ? this.localDeNascimentosResource.value() : []));
  protected readonly resourceUrl = `${serverApiUrl}api/local-de-nascimentos`;
}

@Service()
export class LocalDeNascimentoService extends LocalDeNascimentosService {
  protected readonly http = inject(HttpClient);

  create(localDeNascimento: NewLocalDeNascimento): Observable<ILocalDeNascimento> {
    return this.http.post<ILocalDeNascimento>(this.resourceUrl, localDeNascimento);
  }

  update(localDeNascimento: ILocalDeNascimento): Observable<ILocalDeNascimento> {
    return this.http.put<ILocalDeNascimento>(
      `${this.resourceUrl}/${encodeURIComponent(this.getLocalDeNascimentoIdentifier(localDeNascimento))}`,
      localDeNascimento,
    );
  }

  partialUpdate(localDeNascimento: PartialUpdateLocalDeNascimento): Observable<ILocalDeNascimento> {
    return this.http.patch<ILocalDeNascimento>(
      `${this.resourceUrl}/${encodeURIComponent(this.getLocalDeNascimentoIdentifier(localDeNascimento))}`,
      localDeNascimento,
    );
  }

  find(id: number): Observable<ILocalDeNascimento> {
    return this.http.get<ILocalDeNascimento>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  query(req?: any): Observable<HttpResponse<ILocalDeNascimento[]>> {
    const options = createRequestOption(req);
    return this.http.get<ILocalDeNascimento[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  delete(id: number): Observable<undefined> {
    return this.http.delete<undefined>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  getLocalDeNascimentoIdentifier(localDeNascimento: Pick<ILocalDeNascimento, 'id'>): number {
    return localDeNascimento.id;
  }

  compareLocalDeNascimento(o1: Pick<ILocalDeNascimento, 'id'> | null, o2: Pick<ILocalDeNascimento, 'id'> | null): boolean {
    return o1 && o2 ? this.getLocalDeNascimentoIdentifier(o1) === this.getLocalDeNascimentoIdentifier(o2) : o1 === o2;
  }

  addLocalDeNascimentoToCollectionIfMissing<Type extends Pick<ILocalDeNascimento, 'id'>>(
    localDeNascimentoCollection: Type[],
    ...localDeNascimentosToCheck: (Type | null | undefined)[]
  ): Type[] {
    const localDeNascimentos: Type[] = localDeNascimentosToCheck.filter(
      localDeNascimentoItem => localDeNascimentoItem !== null && localDeNascimentoItem !== undefined,
    );
    if (localDeNascimentos.length > 0) {
      const localDeNascimentoCollectionIdentifiers = localDeNascimentoCollection.map(localDeNascimentoItem =>
        this.getLocalDeNascimentoIdentifier(localDeNascimentoItem),
      );
      const localDeNascimentosToAdd = localDeNascimentos.filter(localDeNascimentoItem => {
        const localDeNascimentoIdentifier = this.getLocalDeNascimentoIdentifier(localDeNascimentoItem);
        if (localDeNascimentoCollectionIdentifiers.includes(localDeNascimentoIdentifier)) {
          return false;
        }
        localDeNascimentoCollectionIdentifiers.push(localDeNascimentoIdentifier);
        return true;
      });
      return [...localDeNascimentosToAdd, ...localDeNascimentoCollection];
    }
    return localDeNascimentoCollection;
  }
}
