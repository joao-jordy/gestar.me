import { HttpClient, HttpResponse, httpResource } from '@angular/common/http';
import { Service, computed, inject, signal } from '@angular/core';

import { Observable } from 'rxjs';

import { serverApiUrl } from 'app/config';
import { createRequestOption } from 'app/core/request';
import { IHospital, NewHospital } from '../hospital.model';

export type PartialUpdateHospital = Partial<IHospital> & Pick<IHospital, 'id'>;

@Service()
export class HospitalsService {
  readonly hospitalsParams = signal<Record<string, string | number | boolean | readonly (string | number | boolean)[]> | undefined>(
    undefined,
  );
  readonly hospitalsResource = httpResource<IHospital[]>(() => {
    const params = this.hospitalsParams();
    if (!params) {
      return undefined;
    }
    return { url: this.resourceUrl, params };
  });
  /**
   * This signal holds the list of hospital that have been fetched. It is updated when the hospitalsResource emits a new value.
   * In case of error while fetching the hospitals, the signal is set to an empty array.
   */
  readonly hospitals = computed(() => (this.hospitalsResource.hasValue() ? this.hospitalsResource.value() : []));
  protected readonly resourceUrl = `${serverApiUrl}api/hospitals`;
}

@Service()
export class HospitalService extends HospitalsService {
  protected readonly http = inject(HttpClient);

  create(hospital: NewHospital): Observable<IHospital> {
    return this.http.post<IHospital>(this.resourceUrl, hospital);
  }

  update(hospital: IHospital): Observable<IHospital> {
    return this.http.put<IHospital>(`${this.resourceUrl}/${encodeURIComponent(this.getHospitalIdentifier(hospital))}`, hospital);
  }

  partialUpdate(hospital: PartialUpdateHospital): Observable<IHospital> {
    return this.http.patch<IHospital>(`${this.resourceUrl}/${encodeURIComponent(this.getHospitalIdentifier(hospital))}`, hospital);
  }

  find(id: number): Observable<IHospital> {
    return this.http.get<IHospital>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  query(req?: any): Observable<HttpResponse<IHospital[]>> {
    const options = createRequestOption(req);
    return this.http.get<IHospital[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  delete(id: number): Observable<undefined> {
    return this.http.delete<undefined>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  getHospitalIdentifier(hospital: Pick<IHospital, 'id'>): number {
    return hospital.id;
  }

  compareHospital(o1: Pick<IHospital, 'id'> | null, o2: Pick<IHospital, 'id'> | null): boolean {
    return o1 && o2 ? this.getHospitalIdentifier(o1) === this.getHospitalIdentifier(o2) : o1 === o2;
  }

  addHospitalToCollectionIfMissing<Type extends Pick<IHospital, 'id'>>(
    hospitalCollection: Type[],
    ...hospitalsToCheck: (Type | null | undefined)[]
  ): Type[] {
    const hospitals: Type[] = hospitalsToCheck.filter(hospitalItem => hospitalItem !== null && hospitalItem !== undefined);
    if (hospitals.length > 0) {
      const hospitalCollectionIdentifiers = hospitalCollection.map(hospitalItem => this.getHospitalIdentifier(hospitalItem));
      const hospitalsToAdd = hospitals.filter(hospitalItem => {
        const hospitalIdentifier = this.getHospitalIdentifier(hospitalItem);
        if (hospitalCollectionIdentifiers.includes(hospitalIdentifier)) {
          return false;
        }
        hospitalCollectionIdentifiers.push(hospitalIdentifier);
        return true;
      });
      return [...hospitalsToAdd, ...hospitalCollection];
    }
    return hospitalCollection;
  }
}
