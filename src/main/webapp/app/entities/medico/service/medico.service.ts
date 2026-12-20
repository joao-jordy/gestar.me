import { HttpClient, HttpResponse, httpResource } from '@angular/common/http';
import { Service, computed, inject, signal } from '@angular/core';

import { Observable } from 'rxjs';

import { serverApiUrl } from 'app/config';
import { createRequestOption } from 'app/core/request';
import { IMedico, NewMedico } from '../medico.model';

export type PartialUpdateMedico = Partial<IMedico> & Pick<IMedico, 'id'>;

@Service()
export class MedicosService {
  readonly medicosParams = signal<Record<string, string | number | boolean | readonly (string | number | boolean)[]> | undefined>(
    undefined,
  );
  readonly medicosResource = httpResource<IMedico[]>(() => {
    const params = this.medicosParams();
    if (!params) {
      return undefined;
    }
    return { url: this.resourceUrl, params };
  });
  /**
   * This signal holds the list of medico that have been fetched. It is updated when the medicosResource emits a new value.
   * In case of error while fetching the medicos, the signal is set to an empty array.
   */
  readonly medicos = computed(() => (this.medicosResource.hasValue() ? this.medicosResource.value() : []));
  protected readonly resourceUrl = `${serverApiUrl}api/medicos`;
}

@Service()
export class MedicoService extends MedicosService {
  protected readonly http = inject(HttpClient);

  create(medico: NewMedico): Observable<IMedico> {
    return this.http.post<IMedico>(this.resourceUrl, medico);
  }

  update(medico: IMedico): Observable<IMedico> {
    return this.http.put<IMedico>(`${this.resourceUrl}/${encodeURIComponent(this.getMedicoIdentifier(medico))}`, medico);
  }

  partialUpdate(medico: PartialUpdateMedico): Observable<IMedico> {
    return this.http.patch<IMedico>(`${this.resourceUrl}/${encodeURIComponent(this.getMedicoIdentifier(medico))}`, medico);
  }

  find(id: number): Observable<IMedico> {
    return this.http.get<IMedico>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  query(req?: any): Observable<HttpResponse<IMedico[]>> {
    const options = createRequestOption(req);
    return this.http.get<IMedico[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  delete(id: number): Observable<undefined> {
    return this.http.delete<undefined>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  getMedicoIdentifier(medico: Pick<IMedico, 'id'>): number {
    return medico.id;
  }

  compareMedico(o1: Pick<IMedico, 'id'> | null, o2: Pick<IMedico, 'id'> | null): boolean {
    return o1 && o2 ? this.getMedicoIdentifier(o1) === this.getMedicoIdentifier(o2) : o1 === o2;
  }

  addMedicoToCollectionIfMissing<Type extends Pick<IMedico, 'id'>>(
    medicoCollection: Type[],
    ...medicosToCheck: (Type | null | undefined)[]
  ): Type[] {
    const medicos: Type[] = medicosToCheck.filter(medicoItem => medicoItem !== null && medicoItem !== undefined);
    if (medicos.length > 0) {
      const medicoCollectionIdentifiers = medicoCollection.map(medicoItem => this.getMedicoIdentifier(medicoItem));
      const medicosToAdd = medicos.filter(medicoItem => {
        const medicoIdentifier = this.getMedicoIdentifier(medicoItem);
        if (medicoCollectionIdentifiers.includes(medicoIdentifier)) {
          return false;
        }
        medicoCollectionIdentifiers.push(medicoIdentifier);
        return true;
      });
      return [...medicosToAdd, ...medicoCollection];
    }
    return medicoCollection;
  }
}
