import { HttpClient, HttpResponse, httpResource } from '@angular/common/http';
import { Service, computed, inject, signal } from '@angular/core';

import { Observable } from 'rxjs';

import { serverApiUrl } from 'app/config';
import { createRequestOption } from 'app/core/request';
import { INivelDeEscolaridade, NewNivelDeEscolaridade } from '../nivel-de-escolaridade.model';

export type PartialUpdateNivelDeEscolaridade = Partial<INivelDeEscolaridade> & Pick<INivelDeEscolaridade, 'id'>;

@Service()
export class NivelDeEscolaridadesService {
  readonly nivelDeEscolaridadesParams = signal<
    Record<string, string | number | boolean | readonly (string | number | boolean)[]> | undefined
  >(undefined);
  readonly nivelDeEscolaridadesResource = httpResource<INivelDeEscolaridade[]>(() => {
    const params = this.nivelDeEscolaridadesParams();
    if (!params) {
      return undefined;
    }
    return { url: this.resourceUrl, params };
  });
  /**
   * This signal holds the list of nivelDeEscolaridade that have been fetched. It is updated when the nivelDeEscolaridadesResource emits a new value.
   * In case of error while fetching the nivelDeEscolaridades, the signal is set to an empty array.
   */
  readonly nivelDeEscolaridades = computed(() =>
    this.nivelDeEscolaridadesResource.hasValue() ? this.nivelDeEscolaridadesResource.value() : [],
  );
  protected readonly resourceUrl = `${serverApiUrl}api/nivel-de-escolaridades`;
}

@Service()
export class NivelDeEscolaridadeService extends NivelDeEscolaridadesService {
  protected readonly http = inject(HttpClient);

  create(nivelDeEscolaridade: NewNivelDeEscolaridade): Observable<INivelDeEscolaridade> {
    return this.http.post<INivelDeEscolaridade>(this.resourceUrl, nivelDeEscolaridade);
  }

  update(nivelDeEscolaridade: INivelDeEscolaridade): Observable<INivelDeEscolaridade> {
    return this.http.put<INivelDeEscolaridade>(
      `${this.resourceUrl}/${encodeURIComponent(this.getNivelDeEscolaridadeIdentifier(nivelDeEscolaridade))}`,
      nivelDeEscolaridade,
    );
  }

  partialUpdate(nivelDeEscolaridade: PartialUpdateNivelDeEscolaridade): Observable<INivelDeEscolaridade> {
    return this.http.patch<INivelDeEscolaridade>(
      `${this.resourceUrl}/${encodeURIComponent(this.getNivelDeEscolaridadeIdentifier(nivelDeEscolaridade))}`,
      nivelDeEscolaridade,
    );
  }

  find(id: number): Observable<INivelDeEscolaridade> {
    return this.http.get<INivelDeEscolaridade>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  query(req?: any): Observable<HttpResponse<INivelDeEscolaridade[]>> {
    const options = createRequestOption(req);
    return this.http.get<INivelDeEscolaridade[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  delete(id: number): Observable<undefined> {
    return this.http.delete<undefined>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  getNivelDeEscolaridadeIdentifier(nivelDeEscolaridade: Pick<INivelDeEscolaridade, 'id'>): number {
    return nivelDeEscolaridade.id;
  }

  compareNivelDeEscolaridade(o1: Pick<INivelDeEscolaridade, 'id'> | null, o2: Pick<INivelDeEscolaridade, 'id'> | null): boolean {
    return o1 && o2 ? this.getNivelDeEscolaridadeIdentifier(o1) === this.getNivelDeEscolaridadeIdentifier(o2) : o1 === o2;
  }

  addNivelDeEscolaridadeToCollectionIfMissing<Type extends Pick<INivelDeEscolaridade, 'id'>>(
    nivelDeEscolaridadeCollection: Type[],
    ...nivelDeEscolaridadesToCheck: (Type | null | undefined)[]
  ): Type[] {
    const nivelDeEscolaridades: Type[] = nivelDeEscolaridadesToCheck.filter(
      nivelDeEscolaridadeItem => nivelDeEscolaridadeItem !== null && nivelDeEscolaridadeItem !== undefined,
    );
    if (nivelDeEscolaridades.length > 0) {
      const nivelDeEscolaridadeCollectionIdentifiers = nivelDeEscolaridadeCollection.map(nivelDeEscolaridadeItem =>
        this.getNivelDeEscolaridadeIdentifier(nivelDeEscolaridadeItem),
      );
      const nivelDeEscolaridadesToAdd = nivelDeEscolaridades.filter(nivelDeEscolaridadeItem => {
        const nivelDeEscolaridadeIdentifier = this.getNivelDeEscolaridadeIdentifier(nivelDeEscolaridadeItem);
        if (nivelDeEscolaridadeCollectionIdentifiers.includes(nivelDeEscolaridadeIdentifier)) {
          return false;
        }
        nivelDeEscolaridadeCollectionIdentifiers.push(nivelDeEscolaridadeIdentifier);
        return true;
      });
      return [...nivelDeEscolaridadesToAdd, ...nivelDeEscolaridadeCollection];
    }
    return nivelDeEscolaridadeCollection;
  }
}
