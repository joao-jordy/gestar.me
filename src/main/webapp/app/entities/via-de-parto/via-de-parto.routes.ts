import { Routes } from '@angular/router';

import { ASC } from 'app/config';
import { userRouteAccessService } from 'app/core/auth';

import ViaDePartoResolve from './route/via-de-parto-routing-resolve.service';

const viaDePartoRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/via-de-parto').then(m => m.ViaDeParto),
    data: {
      defaultSort: `id,${ASC}`,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/via-de-parto-detail').then(m => m.ViaDePartoDetail),
    resolve: {
      viaDeParto: ViaDePartoResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/via-de-parto-update').then(m => m.ViaDePartoUpdate),
    resolve: {
      viaDeParto: ViaDePartoResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/via-de-parto-update').then(m => m.ViaDePartoUpdate),
    resolve: {
      viaDeParto: ViaDePartoResolve,
    },
    canActivate: [userRouteAccessService],
  },
];

export default viaDePartoRoute;
