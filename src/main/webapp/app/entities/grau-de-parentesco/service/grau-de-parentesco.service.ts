import { HttpClient, HttpResponse, httpResource } from '@angular/common/http';
import { Service, computed, inject, signal } from '@angular/core';

import { Observable } from 'rxjs';

import { serverApiUrl } from 'app/config';
import { createRequestOption } from 'app/core/request';
import { IGrauDeParentesco, NewGrauDeParentesco } from '../grau-de-parentesco.model';

export type PartialUpdateGrauDeParentesco = Partial<IGrauDeParentesco> & Pick<IGrauDeParentesco, 'id'>;

@Service()
export class GrauDeParentescosService {
  readonly grauDeParentescosParams = signal<Record<string, string | number | boolean | readonly (string | number | boolean)[]> | undefined>(
    undefined,
  );
  readonly grauDeParentescosResource = httpResource<IGrauDeParentesco[]>(() => {
    const params = this.grauDeParentescosParams();
    if (!params) {
      return undefined;
    }
    return { url: this.resourceUrl, params };
  });
  /**
   * This signal holds the list of grauDeParentesco that have been fetched. It is updated when the grauDeParentescosResource emits a new value.
   * In case of error while fetching the grauDeParentescos, the signal is set to an empty array.
   */
  readonly grauDeParentescos = computed(() => (this.grauDeParentescosResource.hasValue() ? this.grauDeParentescosResource.value() : []));
  protected readonly resourceUrl = `${serverApiUrl}api/grau-de-parentescos`;
}

@Service()
export class GrauDeParentescoService extends GrauDeParentescosService {
  protected readonly http = inject(HttpClient);

  create(grauDeParentesco: NewGrauDeParentesco): Observable<IGrauDeParentesco> {
    return this.http.post<IGrauDeParentesco>(this.resourceUrl, grauDeParentesco);
  }

  update(grauDeParentesco: IGrauDeParentesco): Observable<IGrauDeParentesco> {
    return this.http.put<IGrauDeParentesco>(
      `${this.resourceUrl}/${encodeURIComponent(this.getGrauDeParentescoIdentifier(grauDeParentesco))}`,
      grauDeParentesco,
    );
  }

  partialUpdate(grauDeParentesco: PartialUpdateGrauDeParentesco): Observable<IGrauDeParentesco> {
    return this.http.patch<IGrauDeParentesco>(
      `${this.resourceUrl}/${encodeURIComponent(this.getGrauDeParentescoIdentifier(grauDeParentesco))}`,
      grauDeParentesco,
    );
  }

  find(id: number): Observable<IGrauDeParentesco> {
    return this.http.get<IGrauDeParentesco>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  query(req?: any): Observable<HttpResponse<IGrauDeParentesco[]>> {
    const options = createRequestOption(req);
    return this.http.get<IGrauDeParentesco[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  delete(id: number): Observable<undefined> {
    return this.http.delete<undefined>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  getGrauDeParentescoIdentifier(grauDeParentesco: Pick<IGrauDeParentesco, 'id'>): number {
    return grauDeParentesco.id;
  }

  compareGrauDeParentesco(o1: Pick<IGrauDeParentesco, 'id'> | null, o2: Pick<IGrauDeParentesco, 'id'> | null): boolean {
    return o1 && o2 ? this.getGrauDeParentescoIdentifier(o1) === this.getGrauDeParentescoIdentifier(o2) : o1 === o2;
  }

  addGrauDeParentescoToCollectionIfMissing<Type extends Pick<IGrauDeParentesco, 'id'>>(
    grauDeParentescoCollection: Type[],
    ...grauDeParentescosToCheck: (Type | null | undefined)[]
  ): Type[] {
    const grauDeParentescos: Type[] = grauDeParentescosToCheck.filter(
      grauDeParentescoItem => grauDeParentescoItem !== null && grauDeParentescoItem !== undefined,
    );
    if (grauDeParentescos.length > 0) {
      const grauDeParentescoCollectionIdentifiers = grauDeParentescoCollection.map(grauDeParentescoItem =>
        this.getGrauDeParentescoIdentifier(grauDeParentescoItem),
      );
      const grauDeParentescosToAdd = grauDeParentescos.filter(grauDeParentescoItem => {
        const grauDeParentescoIdentifier = this.getGrauDeParentescoIdentifier(grauDeParentescoItem);
        if (grauDeParentescoCollectionIdentifiers.includes(grauDeParentescoIdentifier)) {
          return false;
        }
        grauDeParentescoCollectionIdentifiers.push(grauDeParentescoIdentifier);
        return true;
      });
      return [...grauDeParentescosToAdd, ...grauDeParentescoCollection];
    }
    return grauDeParentescoCollection;
  }
}
