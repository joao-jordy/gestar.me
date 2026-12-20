import { HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, Router } from '@angular/router';

import { EMPTY, Observable, catchError, of } from 'rxjs';

import { IRegistroDeParto } from '../registro-de-parto.model';
import { RegistroDePartoService } from '../service/registro-de-parto.service';

const registroDePartoResolve = (route: ActivatedRouteSnapshot): Observable<null | IRegistroDeParto> => {
  const { id } = route.params;
  if (id) {
    const router = inject(Router);
    const service = inject(RegistroDePartoService);
    return service.find(id).pipe(
      catchError((error: HttpErrorResponse) => {
        if (error.status === 404) {
          router.navigate(['404']);
        } else {
          router.navigate(['error']);
        }
        return EMPTY;
      }),
    );
  }

  return of(null);
};

export default registroDePartoResolve;
