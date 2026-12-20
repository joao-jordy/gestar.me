import { Routes } from '@angular/router';

import { ASC } from 'app/config';
import { userRouteAccessService } from 'app/core/auth';

import EstadoCivilResolve from './route/estado-civil-routing-resolve.service';

const estadoCivilRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/estado-civil').then(m => m.EstadoCivil),
    data: {
      defaultSort: `id,${ASC}`,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/estado-civil-detail').then(m => m.EstadoCivilDetail),
    resolve: {
      estadoCivil: EstadoCivilResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/estado-civil-update').then(m => m.EstadoCivilUpdate),
    resolve: {
      estadoCivil: EstadoCivilResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/estado-civil-update').then(m => m.EstadoCivilUpdate),
    resolve: {
      estadoCivil: EstadoCivilResolve,
    },
    canActivate: [userRouteAccessService],
  },
];

export default estadoCivilRoute;
