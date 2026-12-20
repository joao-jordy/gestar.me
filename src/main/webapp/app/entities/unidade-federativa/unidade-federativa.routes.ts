import { Routes } from '@angular/router';

import { ASC } from 'app/config';
import { userRouteAccessService } from 'app/core/auth';

import UnidadeFederativaResolve from './route/unidade-federativa-routing-resolve.service';

const unidadeFederativaRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/unidade-federativa').then(m => m.UnidadeFederativa),
    data: {
      defaultSort: `id,${ASC}`,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/unidade-federativa-detail').then(m => m.UnidadeFederativaDetail),
    resolve: {
      unidadeFederativa: UnidadeFederativaResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/unidade-federativa-update').then(m => m.UnidadeFederativaUpdate),
    resolve: {
      unidadeFederativa: UnidadeFederativaResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/unidade-federativa-update').then(m => m.UnidadeFederativaUpdate),
    resolve: {
      unidadeFederativa: UnidadeFederativaResolve,
    },
    canActivate: [userRouteAccessService],
  },
];

export default unidadeFederativaRoute;
