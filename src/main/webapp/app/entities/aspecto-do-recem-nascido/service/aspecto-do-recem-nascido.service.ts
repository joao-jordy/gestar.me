import { HttpClient, HttpResponse, httpResource } from '@angular/common/http';
import { Service, computed, inject, signal } from '@angular/core';

import { Observable } from 'rxjs';

import { serverApiUrl } from 'app/config';
import { createRequestOption } from 'app/core/request';
import { IAspectoDoRecemNascido, NewAspectoDoRecemNascido } from '../aspecto-do-recem-nascido.model';

export type PartialUpdateAspectoDoRecemNascido = Partial<IAspectoDoRecemNascido> & Pick<IAspectoDoRecemNascido, 'id'>;

@Service()
export class AspectoDoRecemNascidosService {
  readonly aspectoDoRecemNascidosParams = signal<
    Record<string, string | number | boolean | readonly (string | number | boolean)[]> | undefined
  >(undefined);
  readonly aspectoDoRecemNascidosResource = httpResource<IAspectoDoRecemNascido[]>(() => {
    const params = this.aspectoDoRecemNascidosParams();
    if (!params) {
      return undefined;
    }
    return { url: this.resourceUrl, params };
  });
  /**
   * This signal holds the list of aspectoDoRecemNascido that have been fetched. It is updated when the aspectoDoRecemNascidosResource emits a new value.
   * In case of error while fetching the aspectoDoRecemNascidos, the signal is set to an empty array.
   */
  readonly aspectoDoRecemNascidos = computed(() =>
    this.aspectoDoRecemNascidosResource.hasValue() ? this.aspectoDoRecemNascidosResource.value() : [],
  );
  protected readonly resourceUrl = `${serverApiUrl}api/aspecto-do-recem-nascidos`;
}

@Service()
export class AspectoDoRecemNascidoService extends AspectoDoRecemNascidosService {
  protected readonly http = inject(HttpClient);

  create(aspectoDoRecemNascido: NewAspectoDoRecemNascido): Observable<IAspectoDoRecemNascido> {
    return this.http.post<IAspectoDoRecemNascido>(this.resourceUrl, aspectoDoRecemNascido);
  }

  update(aspectoDoRecemNascido: IAspectoDoRecemNascido): Observable<IAspectoDoRecemNascido> {
    return this.http.put<IAspectoDoRecemNascido>(
      `${this.resourceUrl}/${encodeURIComponent(this.getAspectoDoRecemNascidoIdentifier(aspectoDoRecemNascido))}`,
      aspectoDoRecemNascido,
    );
  }

  partialUpdate(aspectoDoRecemNascido: PartialUpdateAspectoDoRecemNascido): Observable<IAspectoDoRecemNascido> {
    return this.http.patch<IAspectoDoRecemNascido>(
      `${this.resourceUrl}/${encodeURIComponent(this.getAspectoDoRecemNascidoIdentifier(aspectoDoRecemNascido))}`,
      aspectoDoRecemNascido,
    );
  }

  find(id: number): Observable<IAspectoDoRecemNascido> {
    return this.http.get<IAspectoDoRecemNascido>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  query(req?: any): Observable<HttpResponse<IAspectoDoRecemNascido[]>> {
    const options = createRequestOption(req);
    return this.http.get<IAspectoDoRecemNascido[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  delete(id: number): Observable<undefined> {
    return this.http.delete<undefined>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  getAspectoDoRecemNascidoIdentifier(aspectoDoRecemNascido: Pick<IAspectoDoRecemNascido, 'id'>): number {
    return aspectoDoRecemNascido.id;
  }

  compareAspectoDoRecemNascido(o1: Pick<IAspectoDoRecemNascido, 'id'> | null, o2: Pick<IAspectoDoRecemNascido, 'id'> | null): boolean {
    return o1 && o2 ? this.getAspectoDoRecemNascidoIdentifier(o1) === this.getAspectoDoRecemNascidoIdentifier(o2) : o1 === o2;
  }

  addAspectoDoRecemNascidoToCollectionIfMissing<Type extends Pick<IAspectoDoRecemNascido, 'id'>>(
    aspectoDoRecemNascidoCollection: Type[],
    ...aspectoDoRecemNascidosToCheck: (Type | null | undefined)[]
  ): Type[] {
    const aspectoDoRecemNascidos: Type[] = aspectoDoRecemNascidosToCheck.filter(
      aspectoDoRecemNascidoItem => aspectoDoRecemNascidoItem !== null && aspectoDoRecemNascidoItem !== undefined,
    );
    if (aspectoDoRecemNascidos.length > 0) {
      const aspectoDoRecemNascidoCollectionIdentifiers = aspectoDoRecemNascidoCollection.map(aspectoDoRecemNascidoItem =>
        this.getAspectoDoRecemNascidoIdentifier(aspectoDoRecemNascidoItem),
      );
      const aspectoDoRecemNascidosToAdd = aspectoDoRecemNascidos.filter(aspectoDoRecemNascidoItem => {
        const aspectoDoRecemNascidoIdentifier = this.getAspectoDoRecemNascidoIdentifier(aspectoDoRecemNascidoItem);
        if (aspectoDoRecemNascidoCollectionIdentifiers.includes(aspectoDoRecemNascidoIdentifier)) {
          return false;
        }
        aspectoDoRecemNascidoCollectionIdentifiers.push(aspectoDoRecemNascidoIdentifier);
        return true;
      });
      return [...aspectoDoRecemNascidosToAdd, ...aspectoDoRecemNascidoCollection];
    }
    return aspectoDoRecemNascidoCollection;
  }
}
