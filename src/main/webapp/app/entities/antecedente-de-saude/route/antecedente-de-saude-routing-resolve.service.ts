import { HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, Router } from '@angular/router';

import { EMPTY, Observable, catchError, of } from 'rxjs';

import { IAntecedenteDeSaude } from '../antecedente-de-saude.model';
import { AntecedenteDeSaudeService } from '../service/antecedente-de-saude.service';

const antecedenteDeSaudeResolve = (route: ActivatedRouteSnapshot): Observable<null | IAntecedenteDeSaude> => {
  const { id } = route.params;
  if (id) {
    const router = inject(Router);
    const service = inject(AntecedenteDeSaudeService);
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

export default antecedenteDeSaudeResolve;
