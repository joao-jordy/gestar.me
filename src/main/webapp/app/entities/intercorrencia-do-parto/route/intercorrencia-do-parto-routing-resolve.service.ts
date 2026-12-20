import { HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, Router } from '@angular/router';

import { EMPTY, Observable, catchError, of } from 'rxjs';

import { IIntercorrenciaDoParto } from '../intercorrencia-do-parto.model';
import { IntercorrenciaDoPartoService } from '../service/intercorrencia-do-parto.service';

const intercorrenciaDoPartoResolve = (route: ActivatedRouteSnapshot): Observable<null | IIntercorrenciaDoParto> => {
  const { id } = route.params;
  if (id) {
    const router = inject(Router);
    const service = inject(IntercorrenciaDoPartoService);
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

export default intercorrenciaDoPartoResolve;
