import { HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, Router } from '@angular/router';

import { EMPTY, Observable, catchError, of } from 'rxjs';

import { TipoSanguineoService } from '../service/tipo-sanguineo.service';
import { ITipoSanguineo } from '../tipo-sanguineo.model';

const tipoSanguineoResolve = (route: ActivatedRouteSnapshot): Observable<null | ITipoSanguineo> => {
  const { id } = route.params;
  if (id) {
    const router = inject(Router);
    const service = inject(TipoSanguineoService);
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

export default tipoSanguineoResolve;
