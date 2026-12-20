import { HttpClient, HttpResponse, httpResource } from '@angular/common/http';
import { Service, computed, inject, signal } from '@angular/core';

import { Observable } from 'rxjs';

import { serverApiUrl } from 'app/config';
import { createRequestOption } from 'app/core/request';
import { IIntercorrenciaDoParto, NewIntercorrenciaDoParto } from '../intercorrencia-do-parto.model';

export type PartialUpdateIntercorrenciaDoParto = Partial<IIntercorrenciaDoParto> & Pick<IIntercorrenciaDoParto, 'id'>;

@Service()
export class IntercorrenciaDoPartosService {
  readonly intercorrenciaDoPartosParams = signal<
    Record<string, string | number | boolean | readonly (string | number | boolean)[]> | undefined
  >(undefined);
  readonly intercorrenciaDoPartosResource = httpResource<IIntercorrenciaDoParto[]>(() => {
    const params = this.intercorrenciaDoPartosParams();
    if (!params) {
      return undefined;
    }
    return { url: this.resourceUrl, params };
  });
  /**
   * This signal holds the list of intercorrenciaDoParto that have been fetched. It is updated when the intercorrenciaDoPartosResource emits a new value.
   * In case of error while fetching the intercorrenciaDoPartos, the signal is set to an empty array.
   */
  readonly intercorrenciaDoPartos = computed(() =>
    this.intercorrenciaDoPartosResource.hasValue() ? this.intercorrenciaDoPartosResource.value() : [],
  );
  protected readonly resourceUrl = `${serverApiUrl}api/intercorrencia-do-partos`;
}

@Service()
export class IntercorrenciaDoPartoService extends IntercorrenciaDoPartosService {
  protected readonly http = inject(HttpClient);

  create(intercorrenciaDoParto: NewIntercorrenciaDoParto): Observable<IIntercorrenciaDoParto> {
    return this.http.post<IIntercorrenciaDoParto>(this.resourceUrl, intercorrenciaDoParto);
  }

  update(intercorrenciaDoParto: IIntercorrenciaDoParto): Observable<IIntercorrenciaDoParto> {
    return this.http.put<IIntercorrenciaDoParto>(
      `${this.resourceUrl}/${encodeURIComponent(this.getIntercorrenciaDoPartoIdentifier(intercorrenciaDoParto))}`,
      intercorrenciaDoParto,
    );
  }

  partialUpdate(intercorrenciaDoParto: PartialUpdateIntercorrenciaDoParto): Observable<IIntercorrenciaDoParto> {
    return this.http.patch<IIntercorrenciaDoParto>(
      `${this.resourceUrl}/${encodeURIComponent(this.getIntercorrenciaDoPartoIdentifier(intercorrenciaDoParto))}`,
      intercorrenciaDoParto,
    );
  }

  find(id: number): Observable<IIntercorrenciaDoParto> {
    return this.http.get<IIntercorrenciaDoParto>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  query(req?: any): Observable<HttpResponse<IIntercorrenciaDoParto[]>> {
    const options = createRequestOption(req);
    return this.http.get<IIntercorrenciaDoParto[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  delete(id: number): Observable<undefined> {
    return this.http.delete<undefined>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  getIntercorrenciaDoPartoIdentifier(intercorrenciaDoParto: Pick<IIntercorrenciaDoParto, 'id'>): number {
    return intercorrenciaDoParto.id;
  }

  compareIntercorrenciaDoParto(o1: Pick<IIntercorrenciaDoParto, 'id'> | null, o2: Pick<IIntercorrenciaDoParto, 'id'> | null): boolean {
    return o1 && o2 ? this.getIntercorrenciaDoPartoIdentifier(o1) === this.getIntercorrenciaDoPartoIdentifier(o2) : o1 === o2;
  }

  addIntercorrenciaDoPartoToCollectionIfMissing<Type extends Pick<IIntercorrenciaDoParto, 'id'>>(
    intercorrenciaDoPartoCollection: Type[],
    ...intercorrenciaDoPartosToCheck: (Type | null | undefined)[]
  ): Type[] {
    const intercorrenciaDoPartos: Type[] = intercorrenciaDoPartosToCheck.filter(
      intercorrenciaDoPartoItem => intercorrenciaDoPartoItem !== null && intercorrenciaDoPartoItem !== undefined,
    );
    if (intercorrenciaDoPartos.length > 0) {
      const intercorrenciaDoPartoCollectionIdentifiers = intercorrenciaDoPartoCollection.map(intercorrenciaDoPartoItem =>
        this.getIntercorrenciaDoPartoIdentifier(intercorrenciaDoPartoItem),
      );
      const intercorrenciaDoPartosToAdd = intercorrenciaDoPartos.filter(intercorrenciaDoPartoItem => {
        const intercorrenciaDoPartoIdentifier = this.getIntercorrenciaDoPartoIdentifier(intercorrenciaDoPartoItem);
        if (intercorrenciaDoPartoCollectionIdentifiers.includes(intercorrenciaDoPartoIdentifier)) {
          return false;
        }
        intercorrenciaDoPartoCollectionIdentifiers.push(intercorrenciaDoPartoIdentifier);
        return true;
      });
      return [...intercorrenciaDoPartosToAdd, ...intercorrenciaDoPartoCollection];
    }
    return intercorrenciaDoPartoCollection;
  }
}
