import { HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, Router } from '@angular/router';

import { EMPTY, Observable, catchError, of } from 'rxjs';

import { IDoula } from '../doula.model';
import { DoulaService } from '../service/doula.service';

const doulaResolve = (route: ActivatedRouteSnapshot): Observable<null | IDoula> => {
  const { id } = route.params;
  if (id) {
    const router = inject(Router);
    const service = inject(DoulaService);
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

export default doulaResolve;
