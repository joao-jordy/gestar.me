import { HttpClient, HttpResponse, httpResource } from '@angular/common/http';
import { Service, computed, inject, signal } from '@angular/core';

import { Observable } from 'rxjs';

import { serverApiUrl } from 'app/config';
import { createRequestOption } from 'app/core/request';
import { IIndicacaoDeCesarea, NewIndicacaoDeCesarea } from '../indicacao-de-cesarea.model';

export type PartialUpdateIndicacaoDeCesarea = Partial<IIndicacaoDeCesarea> & Pick<IIndicacaoDeCesarea, 'id'>;

@Service()
export class IndicacaoDeCesareasService {
  readonly indicacaoDeCesareasParams = signal<
    Record<string, string | number | boolean | readonly (string | number | boolean)[]> | undefined
  >(undefined);
  readonly indicacaoDeCesareasResource = httpResource<IIndicacaoDeCesarea[]>(() => {
    const params = this.indicacaoDeCesareasParams();
    if (!params) {
      return undefined;
    }
    return { url: this.resourceUrl, params };
  });
  /**
   * This signal holds the list of indicacaoDeCesarea that have been fetched. It is updated when the indicacaoDeCesareasResource emits a new value.
   * In case of error while fetching the indicacaoDeCesareas, the signal is set to an empty array.
   */
  readonly indicacaoDeCesareas = computed(() =>
    this.indicacaoDeCesareasResource.hasValue() ? this.indicacaoDeCesareasResource.value() : [],
  );
  protected readonly resourceUrl = `${serverApiUrl}api/indicacao-de-cesareas`;
}

@Service()
export class IndicacaoDeCesareaService extends IndicacaoDeCesareasService {
  protected readonly http = inject(HttpClient);

  create(indicacaoDeCesarea: NewIndicacaoDeCesarea): Observable<IIndicacaoDeCesarea> {
    return this.http.post<IIndicacaoDeCesarea>(this.resourceUrl, indicacaoDeCesarea);
  }

  update(indicacaoDeCesarea: IIndicacaoDeCesarea): Observable<IIndicacaoDeCesarea> {
    return this.http.put<IIndicacaoDeCesarea>(
      `${this.resourceUrl}/${encodeURIComponent(this.getIndicacaoDeCesareaIdentifier(indicacaoDeCesarea))}`,
      indicacaoDeCesarea,
    );
  }

  partialUpdate(indicacaoDeCesarea: PartialUpdateIndicacaoDeCesarea): Observable<IIndicacaoDeCesarea> {
    return this.http.patch<IIndicacaoDeCesarea>(
      `${this.resourceUrl}/${encodeURIComponent(this.getIndicacaoDeCesareaIdentifier(indicacaoDeCesarea))}`,
      indicacaoDeCesarea,
    );
  }

  find(id: number): Observable<IIndicacaoDeCesarea> {
    return this.http.get<IIndicacaoDeCesarea>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  query(req?: any): Observable<HttpResponse<IIndicacaoDeCesarea[]>> {
    const options = createRequestOption(req);
    return this.http.get<IIndicacaoDeCesarea[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  delete(id: number): Observable<undefined> {
    return this.http.delete<undefined>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  getIndicacaoDeCesareaIdentifier(indicacaoDeCesarea: Pick<IIndicacaoDeCesarea, 'id'>): number {
    return indicacaoDeCesarea.id;
  }

  compareIndicacaoDeCesarea(o1: Pick<IIndicacaoDeCesarea, 'id'> | null, o2: Pick<IIndicacaoDeCesarea, 'id'> | null): boolean {
    return o1 && o2 ? this.getIndicacaoDeCesareaIdentifier(o1) === this.getIndicacaoDeCesareaIdentifier(o2) : o1 === o2;
  }

  addIndicacaoDeCesareaToCollectionIfMissing<Type extends Pick<IIndicacaoDeCesarea, 'id'>>(
    indicacaoDeCesareaCollection: Type[],
    ...indicacaoDeCesareasToCheck: (Type | null | undefined)[]
  ): Type[] {
    const indicacaoDeCesareas: Type[] = indicacaoDeCesareasToCheck.filter(
      indicacaoDeCesareaItem => indicacaoDeCesareaItem !== null && indicacaoDeCesareaItem !== undefined,
    );
    if (indicacaoDeCesareas.length > 0) {
      const indicacaoDeCesareaCollectionIdentifiers = indicacaoDeCesareaCollection.map(indicacaoDeCesareaItem =>
        this.getIndicacaoDeCesareaIdentifier(indicacaoDeCesareaItem),
      );
      const indicacaoDeCesareasToAdd = indicacaoDeCesareas.filter(indicacaoDeCesareaItem => {
        const indicacaoDeCesareaIdentifier = this.getIndicacaoDeCesareaIdentifier(indicacaoDeCesareaItem);
        if (indicacaoDeCesareaCollectionIdentifiers.includes(indicacaoDeCesareaIdentifier)) {
          return false;
        }
        indicacaoDeCesareaCollectionIdentifiers.push(indicacaoDeCesareaIdentifier);
        return true;
      });
      return [...indicacaoDeCesareasToAdd, ...indicacaoDeCesareaCollection];
    }
    return indicacaoDeCesareaCollection;
  }
}
