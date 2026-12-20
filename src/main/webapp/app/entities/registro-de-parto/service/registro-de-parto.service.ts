import { HttpClient, HttpResponse, httpResource } from '@angular/common/http';
import { Service, computed, inject, signal } from '@angular/core';

import dayjs from 'dayjs/esm';
import { Observable, map } from 'rxjs';

import { serverApiUrl } from 'app/config';
import { createRequestOption } from 'app/core/request';
import { IRegistroDeParto, NewRegistroDeParto } from '../registro-de-parto.model';

export type PartialUpdateRegistroDeParto = Partial<IRegistroDeParto> & Pick<IRegistroDeParto, 'id'>;

type RestOf<T extends IRegistroDeParto | NewRegistroDeParto> = Omit<T, 'dataDoParto'> & {
  dataDoParto?: string | null;
};

export type RestRegistroDeParto = RestOf<IRegistroDeParto>;

export type NewRestRegistroDeParto = RestOf<NewRegistroDeParto>;

export type PartialUpdateRestRegistroDeParto = RestOf<PartialUpdateRegistroDeParto>;

@Service()
export class RegistroDePartosService {
  readonly registroDePartosParams = signal<Record<string, string | number | boolean | readonly (string | number | boolean)[]> | undefined>(
    undefined,
  );
  readonly registroDePartosResource = httpResource<RestRegistroDeParto[]>(() => {
    const params = this.registroDePartosParams();
    if (!params) {
      return undefined;
    }
    return { url: this.resourceUrl, params };
  });
  /**
   * This signal holds the list of registroDeParto that have been fetched. It is updated when the registroDePartosResource emits a new value.
   * In case of error while fetching the registroDePartos, the signal is set to an empty array.
   */
  readonly registroDePartos = computed(() =>
    (this.registroDePartosResource.hasValue() ? this.registroDePartosResource.value() : []).map(item => this.convertValueFromServer(item)),
  );
  protected readonly resourceUrl = `${serverApiUrl}api/registro-de-partos`;

  protected convertValueFromServer(restRegistroDeParto: RestRegistroDeParto): IRegistroDeParto {
    return {
      ...restRegistroDeParto,
      dataDoParto: restRegistroDeParto.dataDoParto ? dayjs(restRegistroDeParto.dataDoParto) : undefined,
    };
  }
}

@Service()
export class RegistroDePartoService extends RegistroDePartosService {
  protected readonly http = inject(HttpClient);

  create(registroDeParto: NewRegistroDeParto): Observable<IRegistroDeParto> {
    const copy = this.convertValueFromClient(registroDeParto);
    return this.http.post<RestRegistroDeParto>(this.resourceUrl, copy).pipe(map(res => this.convertResponseFromServer(res)));
  }

  update(registroDeParto: IRegistroDeParto): Observable<IRegistroDeParto> {
    const copy = this.convertValueFromClient(registroDeParto);
    return this.http
      .put<RestRegistroDeParto>(`${this.resourceUrl}/${encodeURIComponent(this.getRegistroDePartoIdentifier(registroDeParto))}`, copy)
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  partialUpdate(registroDeParto: PartialUpdateRegistroDeParto): Observable<IRegistroDeParto> {
    const copy = this.convertValueFromClient(registroDeParto);
    return this.http
      .patch<RestRegistroDeParto>(`${this.resourceUrl}/${encodeURIComponent(this.getRegistroDePartoIdentifier(registroDeParto))}`, copy)
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  find(id: number): Observable<IRegistroDeParto> {
    return this.http
      .get<RestRegistroDeParto>(`${this.resourceUrl}/${encodeURIComponent(id)}`)
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  query(req?: any): Observable<HttpResponse<IRegistroDeParto[]>> {
    const options = createRequestOption(req);
    return this.http
      .get<RestRegistroDeParto[]>(this.resourceUrl, { params: options, observe: 'response' })
      .pipe(map(res => res.clone({ body: this.convertResponseArrayFromServer(res.body!) })));
  }

  delete(id: number): Observable<undefined> {
    return this.http.delete<undefined>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  getRegistroDePartoIdentifier(registroDeParto: Pick<IRegistroDeParto, 'id'>): number {
    return registroDeParto.id;
  }

  compareRegistroDeParto(o1: Pick<IRegistroDeParto, 'id'> | null, o2: Pick<IRegistroDeParto, 'id'> | null): boolean {
    return o1 && o2 ? this.getRegistroDePartoIdentifier(o1) === this.getRegistroDePartoIdentifier(o2) : o1 === o2;
  }

  addRegistroDePartoToCollectionIfMissing<Type extends Pick<IRegistroDeParto, 'id'>>(
    registroDePartoCollection: Type[],
    ...registroDePartosToCheck: (Type | null | undefined)[]
  ): Type[] {
    const registroDePartos: Type[] = registroDePartosToCheck.filter(
      registroDePartoItem => registroDePartoItem !== null && registroDePartoItem !== undefined,
    );
    if (registroDePartos.length > 0) {
      const registroDePartoCollectionIdentifiers = registroDePartoCollection.map(registroDePartoItem =>
        this.getRegistroDePartoIdentifier(registroDePartoItem),
      );
      const registroDePartosToAdd = registroDePartos.filter(registroDePartoItem => {
        const registroDePartoIdentifier = this.getRegistroDePartoIdentifier(registroDePartoItem);
        if (registroDePartoCollectionIdentifiers.includes(registroDePartoIdentifier)) {
          return false;
        }
        registroDePartoCollectionIdentifiers.push(registroDePartoIdentifier);
        return true;
      });
      return [...registroDePartosToAdd, ...registroDePartoCollection];
    }
    return registroDePartoCollection;
  }

  protected convertValueFromClient<T extends IRegistroDeParto | NewRegistroDeParto | PartialUpdateRegistroDeParto>(
    registroDeParto: T,
  ): RestOf<T> {
    return {
      ...registroDeParto,
      dataDoParto: registroDeParto.dataDoParto?.toJSON() ?? null,
    };
  }

  protected convertResponseFromServer(res: RestRegistroDeParto): IRegistroDeParto {
    return this.convertValueFromServer(res);
  }

  protected convertResponseArrayFromServer(res: RestRegistroDeParto[]): IRegistroDeParto[] {
    return res.map(item => this.convertValueFromServer(item));
  }
}
