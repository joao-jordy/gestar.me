import { Routes } from '@angular/router';

import { ASC } from 'app/config';
import { userRouteAccessService } from 'app/core/auth';

import NivelDeEscolaridadeResolve from './route/nivel-de-escolaridade-routing-resolve.service';

const nivelDeEscolaridadeRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/nivel-de-escolaridade').then(m => m.NivelDeEscolaridade),
    data: {
      defaultSort: `id,${ASC}`,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/nivel-de-escolaridade-detail').then(m => m.NivelDeEscolaridadeDetail),
    resolve: {
      nivelDeEscolaridade: NivelDeEscolaridadeResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/nivel-de-escolaridade-update').then(m => m.NivelDeEscolaridadeUpdate),
    resolve: {
      nivelDeEscolaridade: NivelDeEscolaridadeResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/nivel-de-escolaridade-update').then(m => m.NivelDeEscolaridadeUpdate),
    resolve: {
      nivelDeEscolaridade: NivelDeEscolaridadeResolve,
    },
    canActivate: [userRouteAccessService],
  },
];

export default nivelDeEscolaridadeRoute;
