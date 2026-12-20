import { HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, Router } from '@angular/router';

import { EMPTY, Observable, catchError, of } from 'rxjs';

import { IAspectoDoRecemNascido } from '../aspecto-do-recem-nascido.model';
import { AspectoDoRecemNascidoService } from '../service/aspecto-do-recem-nascido.service';

const aspectoDoRecemNascidoResolve = (route: ActivatedRouteSnapshot): Observable<null | IAspectoDoRecemNascido> => {
  const { id } = route.params;
  if (id) {
    const router = inject(Router);
    const service = inject(AspectoDoRecemNascidoService);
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

export default aspectoDoRecemNascidoResolve;
