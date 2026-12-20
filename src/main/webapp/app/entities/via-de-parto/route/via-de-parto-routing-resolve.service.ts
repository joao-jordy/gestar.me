import { HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, Router } from '@angular/router';

import { EMPTY, Observable, catchError, of } from 'rxjs';

import { ViaDePartoService } from '../service/via-de-parto.service';
import { IViaDeParto } from '../via-de-parto.model';

const viaDePartoResolve = (route: ActivatedRouteSnapshot): Observable<null | IViaDeParto> => {
  const { id } = route.params;
  if (id) {
    const router = inject(Router);
    const service = inject(ViaDePartoService);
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

export default viaDePartoResolve;
