import { Routes } from '@angular/router';

import { ASC } from 'app/config';
import { userRouteAccessService } from 'app/core/auth';

import GestanteResolve from './route/gestante-routing-resolve.service';

const gestanteRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/gestante').then(m => m.Gestante),
    data: {
      defaultSort: `id,${ASC}`,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/gestante-detail').then(m => m.GestanteDetail),
    resolve: {
      gestante: GestanteResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/gestante-update').then(m => m.GestanteUpdate),
    resolve: {
      gestante: GestanteResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/gestante-update').then(m => m.GestanteUpdate),
    resolve: {
      gestante: GestanteResolve,
    },
    canActivate: [userRouteAccessService],
  },
];

export default gestanteRoute;
