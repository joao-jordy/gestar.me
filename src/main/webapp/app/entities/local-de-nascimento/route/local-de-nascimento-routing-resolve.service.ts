import { HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, Router } from '@angular/router';

import { EMPTY, Observable, catchError, of } from 'rxjs';

import { ILocalDeNascimento } from '../local-de-nascimento.model';
import { LocalDeNascimentoService } from '../service/local-de-nascimento.service';

const localDeNascimentoResolve = (route: ActivatedRouteSnapshot): Observable<null | ILocalDeNascimento> => {
  const { id } = route.params;
  if (id) {
    const router = inject(Router);
    const service = inject(LocalDeNascimentoService);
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

export default localDeNascimentoResolve;
