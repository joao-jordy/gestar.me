import { HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, Router } from '@angular/router';

import { EMPTY, Observable, catchError, of } from 'rxjs';

import { SexoService } from '../service/sexo.service';
import { ISexo } from '../sexo.model';

const sexoResolve = (route: ActivatedRouteSnapshot): Observable<null | ISexo> => {
  const { id } = route.params;
  if (id) {
    const router = inject(Router);
    const service = inject(SexoService);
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

export default sexoResolve;
