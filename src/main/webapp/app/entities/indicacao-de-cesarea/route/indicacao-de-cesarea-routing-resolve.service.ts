import { HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, Router } from '@angular/router';

import { EMPTY, Observable, catchError, of } from 'rxjs';

import { IIndicacaoDeCesarea } from '../indicacao-de-cesarea.model';
import { IndicacaoDeCesareaService } from '../service/indicacao-de-cesarea.service';

const indicacaoDeCesareaResolve = (route: ActivatedRouteSnapshot): Observable<null | IIndicacaoDeCesarea> => {
  const { id } = route.params;
  if (id) {
    const router = inject(Router);
    const service = inject(IndicacaoDeCesareaService);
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

export default indicacaoDeCesareaResolve;
