import { Routes } from '@angular/router';

import { ASC } from 'app/config';
import { userRouteAccessService } from 'app/core/auth';

import AspectoDoRecemNascidoResolve from './route/aspecto-do-recem-nascido-routing-resolve.service';

const aspectoDoRecemNascidoRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/aspecto-do-recem-nascido').then(m => m.AspectoDoRecemNascido),
    data: {
      defaultSort: `id,${ASC}`,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/aspecto-do-recem-nascido-detail').then(m => m.AspectoDoRecemNascidoDetail),
    resolve: {
      aspectoDoRecemNascido: AspectoDoRecemNascidoResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/aspecto-do-recem-nascido-update').then(m => m.AspectoDoRecemNascidoUpdate),
    resolve: {
      aspectoDoRecemNascido: AspectoDoRecemNascidoResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/aspecto-do-recem-nascido-update').then(m => m.AspectoDoRecemNascidoUpdate),
    resolve: {
      aspectoDoRecemNascido: AspectoDoRecemNascidoResolve,
    },
    canActivate: [userRouteAccessService],
  },
];

export default aspectoDoRecemNascidoRoute;
