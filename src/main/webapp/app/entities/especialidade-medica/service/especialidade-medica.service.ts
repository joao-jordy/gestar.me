import { HttpClient, HttpResponse, httpResource } from '@angular/common/http';
import { Service, computed, inject, signal } from '@angular/core';

import { Observable } from 'rxjs';

import { serverApiUrl } from 'app/config';
import { createRequestOption } from 'app/core/request';
import { IEspecialidadeMedica, NewEspecialidadeMedica } from '../especialidade-medica.model';

export type PartialUpdateEspecialidadeMedica = Partial<IEspecialidadeMedica> & Pick<IEspecialidadeMedica, 'id'>;

@Service()
export class EspecialidadeMedicasService {
  readonly especialidadeMedicasParams = signal<
    Record<string, string | number | boolean | readonly (string | number | boolean)[]> | undefined
  >(undefined);
  readonly especialidadeMedicasResource = httpResource<IEspecialidadeMedica[]>(() => {
    const params = this.especialidadeMedicasParams();
    if (!params) {
      return undefined;
    }
    return { url: this.resourceUrl, params };
  });
  /**
   * This signal holds the list of especialidadeMedica that have been fetched. It is updated when the especialidadeMedicasResource emits a new value.
   * In case of error while fetching the especialidadeMedicas, the signal is set to an empty array.
   */
  readonly especialidadeMedicas = computed(() =>
    this.especialidadeMedicasResource.hasValue() ? this.especialidadeMedicasResource.value() : [],
  );
  protected readonly resourceUrl = `${serverApiUrl}api/especialidade-medicas`;
}

@Service()
export class EspecialidadeMedicaService extends EspecialidadeMedicasService {
  protected readonly http = inject(HttpClient);

  create(especialidadeMedica: NewEspecialidadeMedica): Observable<IEspecialidadeMedica> {
    return this.http.post<IEspecialidadeMedica>(this.resourceUrl, especialidadeMedica);
  }

  update(especialidadeMedica: IEspecialidadeMedica): Observable<IEspecialidadeMedica> {
    return this.http.put<IEspecialidadeMedica>(
      `${this.resourceUrl}/${encodeURIComponent(this.getEspecialidadeMedicaIdentifier(especialidadeMedica))}`,
      especialidadeMedica,
    );
  }

  partialUpdate(especialidadeMedica: PartialUpdateEspecialidadeMedica): Observable<IEspecialidadeMedica> {
    return this.http.patch<IEspecialidadeMedica>(
      `${this.resourceUrl}/${encodeURIComponent(this.getEspecialidadeMedicaIdentifier(especialidadeMedica))}`,
      especialidadeMedica,
    );
  }

  find(id: number): Observable<IEspecialidadeMedica> {
    return this.http.get<IEspecialidadeMedica>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  query(req?: any): Observable<HttpResponse<IEspecialidadeMedica[]>> {
    const options = createRequestOption(req);
    return this.http.get<IEspecialidadeMedica[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  delete(id: number): Observable<undefined> {
    return this.http.delete<undefined>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  getEspecialidadeMedicaIdentifier(especialidadeMedica: Pick<IEspecialidadeMedica, 'id'>): number {
    return especialidadeMedica.id;
  }

  compareEspecialidadeMedica(o1: Pick<IEspecialidadeMedica, 'id'> | null, o2: Pick<IEspecialidadeMedica, 'id'> | null): boolean {
    return o1 && o2 ? this.getEspecialidadeMedicaIdentifier(o1) === this.getEspecialidadeMedicaIdentifier(o2) : o1 === o2;
  }

  addEspecialidadeMedicaToCollectionIfMissing<Type extends Pick<IEspecialidadeMedica, 'id'>>(
    especialidadeMedicaCollection: Type[],
    ...especialidadeMedicasToCheck: (Type | null | undefined)[]
  ): Type[] {
    const especialidadeMedicas: Type[] = especialidadeMedicasToCheck.filter(
      especialidadeMedicaItem => especialidadeMedicaItem !== null && especialidadeMedicaItem !== undefined,
    );
    if (especialidadeMedicas.length > 0) {
      const especialidadeMedicaCollectionIdentifiers = especialidadeMedicaCollection.map(especialidadeMedicaItem =>
        this.getEspecialidadeMedicaIdentifier(especialidadeMedicaItem),
      );
      const especialidadeMedicasToAdd = especialidadeMedicas.filter(especialidadeMedicaItem => {
        const especialidadeMedicaIdentifier = this.getEspecialidadeMedicaIdentifier(especialidadeMedicaItem);
        if (especialidadeMedicaCollectionIdentifiers.includes(especialidadeMedicaIdentifier)) {
          return false;
        }
        especialidadeMedicaCollectionIdentifiers.push(especialidadeMedicaIdentifier);
        return true;
      });
      return [...especialidadeMedicasToAdd, ...especialidadeMedicaCollection];
    }
    return especialidadeMedicaCollection;
  }
}
