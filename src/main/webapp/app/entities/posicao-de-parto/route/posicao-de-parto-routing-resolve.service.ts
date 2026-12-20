import { HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, Router } from '@angular/router';

import { EMPTY, Observable, catchError, of } from 'rxjs';

import { IPosicaoDeParto } from '../posicao-de-parto.model';
import { PosicaoDePartoService } from '../service/posicao-de-parto.service';

const posicaoDePartoResolve = (route: ActivatedRouteSnapshot): Observable<null | IPosicaoDeParto> => {
  const { id } = route.params;
  if (id) {
    const router = inject(Router);
    const service = inject(PosicaoDePartoService);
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

export default posicaoDePartoResolve;
