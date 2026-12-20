import { HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, Router } from '@angular/router';

import { EMPTY, Observable, catchError, of } from 'rxjs';

import { INivelDeEscolaridade } from '../nivel-de-escolaridade.model';
import { NivelDeEscolaridadeService } from '../service/nivel-de-escolaridade.service';

const nivelDeEscolaridadeResolve = (route: ActivatedRouteSnapshot): Observable<null | INivelDeEscolaridade> => {
  const { id } = route.params;
  if (id) {
    const router = inject(Router);
    const service = inject(NivelDeEscolaridadeService);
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

export default nivelDeEscolaridadeResolve;
