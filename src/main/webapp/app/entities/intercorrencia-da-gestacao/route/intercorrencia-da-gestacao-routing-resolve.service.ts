import { HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, Router } from '@angular/router';

import { EMPTY, Observable, catchError, of } from 'rxjs';

import { IIntercorrenciaDaGestacao } from '../intercorrencia-da-gestacao.model';
import { IntercorrenciaDaGestacaoService } from '../service/intercorrencia-da-gestacao.service';

const intercorrenciaDaGestacaoResolve = (route: ActivatedRouteSnapshot): Observable<null | IIntercorrenciaDaGestacao> => {
  const { id } = route.params;
  if (id) {
    const router = inject(Router);
    const service = inject(IntercorrenciaDaGestacaoService);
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

export default intercorrenciaDaGestacaoResolve;
