import { Routes } from '@angular/router';

import { ASC } from 'app/config';
import { userRouteAccessService } from 'app/core/auth';

import LocalDeNascimentoResolve from './route/local-de-nascimento-routing-resolve.service';

const localDeNascimentoRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/local-de-nascimento').then(m => m.LocalDeNascimento),
    data: {
      defaultSort: `id,${ASC}`,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/local-de-nascimento-detail').then(m => m.LocalDeNascimentoDetail),
    resolve: {
      localDeNascimento: LocalDeNascimentoResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/local-de-nascimento-update').then(m => m.LocalDeNascimentoUpdate),
    resolve: {
      localDeNascimento: LocalDeNascimentoResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/local-de-nascimento-update').then(m => m.LocalDeNascimentoUpdate),
    resolve: {
      localDeNascimento: LocalDeNascimentoResolve,
    },
    canActivate: [userRouteAccessService],
  },
];

export default localDeNascimentoRoute;
