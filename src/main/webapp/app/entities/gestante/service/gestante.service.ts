import { HttpClient, HttpResponse, httpResource } from '@angular/common/http';
import { Service, computed, inject, signal } from '@angular/core';

import dayjs from 'dayjs/esm';
import { Observable, map } from 'rxjs';

import { serverApiUrl } from 'app/config';
import { createRequestOption } from 'app/core/request';
import { IGestante, NewGestante } from '../gestante.model';

export type PartialUpdateGestante = Partial<IGestante> & Pick<IGestante, 'id'>;

type RestOf<T extends IGestante | NewGestante> = Omit<T, 'dataDeCadastro' | 'dataDeNascimento'> & {
  dataDeCadastro?: string | null;
  dataDeNascimento?: string | null;
};

export type RestGestante = RestOf<IGestante>;

export type NewRestGestante = RestOf<NewGestante>;

export type PartialUpdateRestGestante = RestOf<PartialUpdateGestante>;

@Service()
export class GestantesService {
  readonly gestantesParams = signal<Record<string, string | number | boolean | readonly (string | number | boolean)[]> | undefined>(
    undefined,
  );
  readonly gestantesResource = httpResource<RestGestante[]>(() => {
    const params = this.gestantesParams();
    if (!params) {
      return undefined;
    }
    return { url: this.resourceUrl, params };
  });
  /**
   * This signal holds the list of gestante that have been fetched. It is updated when the gestantesResource emits a new value.
   * In case of error while fetching the gestantes, the signal is set to an empty array.
   */
  readonly gestantes = computed(() =>
    (this.gestantesResource.hasValue() ? this.gestantesResource.value() : []).map(item => this.convertValueFromServer(item)),
  );
  protected readonly resourceUrl = `${serverApiUrl}api/gestantes`;

  protected convertValueFromServer(restGestante: RestGestante): IGestante {
    return {
      ...restGestante,
      dataDeCadastro: restGestante.dataDeCadastro ? dayjs(restGestante.dataDeCadastro) : undefined,
      dataDeNascimento: restGestante.dataDeNascimento ? dayjs(restGestante.dataDeNascimento) : undefined,
    };
  }
}

@Service()
export class GestanteService extends GestantesService {
  protected readonly http = inject(HttpClient);

  create(gestante: NewGestante): Observable<IGestante> {
    const copy = this.convertValueFromClient(gestante);
    return this.http.post<RestGestante>(this.resourceUrl, copy).pipe(map(res => this.convertResponseFromServer(res)));
  }

  update(gestante: IGestante): Observable<IGestante> {
    const copy = this.convertValueFromClient(gestante);
    return this.http
      .put<RestGestante>(`${this.resourceUrl}/${encodeURIComponent(this.getGestanteIdentifier(gestante))}`, copy)
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  partialUpdate(gestante: PartialUpdateGestante): Observable<IGestante> {
    const copy = this.convertValueFromClient(gestante);
    return this.http
      .patch<RestGestante>(`${this.resourceUrl}/${encodeURIComponent(this.getGestanteIdentifier(gestante))}`, copy)
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  find(id: number): Observable<IGestante> {
    return this.http
      .get<RestGestante>(`${this.resourceUrl}/${encodeURIComponent(id)}`)
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  query(req?: any): Observable<HttpResponse<IGestante[]>> {
    const options = createRequestOption(req);
    return this.http
      .get<RestGestante[]>(this.resourceUrl, { params: options, observe: 'response' })
      .pipe(map(res => res.clone({ body: this.convertResponseArrayFromServer(res.body!) })));
  }

  delete(id: number): Observable<undefined> {
    return this.http.delete<undefined>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  getGestanteIdentifier(gestante: Pick<IGestante, 'id'>): number {
    return gestante.id;
  }

  compareGestante(o1: Pick<IGestante, 'id'> | null, o2: Pick<IGestante, 'id'> | null): boolean {
    return o1 && o2 ? this.getGestanteIdentifier(o1) === this.getGestanteIdentifier(o2) : o1 === o2;
  }

  addGestanteToCollectionIfMissing<Type extends Pick<IGestante, 'id'>>(
    gestanteCollection: Type[],
    ...gestantesToCheck: (Type | null | undefined)[]
  ): Type[] {
    const gestantes: Type[] = gestantesToCheck.filter(gestanteItem => gestanteItem !== null && gestanteItem !== undefined);
    if (gestantes.length > 0) {
      const gestanteCollectionIdentifiers = gestanteCollection.map(gestanteItem => this.getGestanteIdentifier(gestanteItem));
      const gestantesToAdd = gestantes.filter(gestanteItem => {
        const gestanteIdentifier = this.getGestanteIdentifier(gestanteItem);
        if (gestanteCollectionIdentifiers.includes(gestanteIdentifier)) {
          return false;
        }
        gestanteCollectionIdentifiers.push(gestanteIdentifier);
        return true;
      });
      return [...gestantesToAdd, ...gestanteCollection];
    }
    return gestanteCollection;
  }

  protected convertValueFromClient<T extends IGestante | NewGestante | PartialUpdateGestante>(gestante: T): RestOf<T> {
    return {
      ...gestante,
      dataDeCadastro: gestante.dataDeCadastro?.toJSON() ?? null,
      dataDeNascimento: gestante.dataDeNascimento?.toJSON() ?? null,
    };
  }

  protected convertResponseFromServer(res: RestGestante): IGestante {
    return this.convertValueFromServer(res);
  }

  protected convertResponseArrayFromServer(res: RestGestante[]): IGestante[] {
    return res.map(item => this.convertValueFromServer(item));
  }
}
