import { Routes } from '@angular/router';

import { ASC } from 'app/config';
import { userRouteAccessService } from 'app/core/auth';

import BebeResolve from './route/bebe-routing-resolve.service';

const bebeRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/bebe').then(m => m.Bebe),
    data: {
      defaultSort: `id,${ASC}`,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/bebe-detail').then(m => m.BebeDetail),
    resolve: {
      bebe: BebeResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/bebe-update').then(m => m.BebeUpdate),
    resolve: {
      bebe: BebeResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/bebe-update').then(m => m.BebeUpdate),
    resolve: {
      bebe: BebeResolve,
    },
    canActivate: [userRouteAccessService],
  },
];

export default bebeRoute;
