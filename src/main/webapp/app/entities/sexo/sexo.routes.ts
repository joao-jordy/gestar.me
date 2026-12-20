import { Routes } from '@angular/router';

import { ASC } from 'app/config';
import { userRouteAccessService } from 'app/core/auth';

import SexoResolve from './route/sexo-routing-resolve.service';

const sexoRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/sexo').then(m => m.Sexo),
    data: {
      defaultSort: `id,${ASC}`,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/sexo-detail').then(m => m.SexoDetail),
    resolve: {
      sexo: SexoResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/sexo-update').then(m => m.SexoUpdate),
    resolve: {
      sexo: SexoResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/sexo-update').then(m => m.SexoUpdate),
    resolve: {
      sexo: SexoResolve,
    },
    canActivate: [userRouteAccessService],
  },
];

export default sexoRoute;
