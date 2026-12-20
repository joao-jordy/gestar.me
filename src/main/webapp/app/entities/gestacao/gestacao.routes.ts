import { Routes } from '@angular/router';

import { ASC } from 'app/config';
import { userRouteAccessService } from 'app/core/auth';

import GestacaoResolve from './route/gestacao-routing-resolve.service';

const gestacaoRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/gestacao').then(m => m.Gestacao),
    data: {
      defaultSort: `id,${ASC}`,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/gestacao-detail').then(m => m.GestacaoDetail),
    resolve: {
      gestacao: GestacaoResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/gestacao-update').then(m => m.GestacaoUpdate),
    resolve: {
      gestacao: GestacaoResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/gestacao-update').then(m => m.GestacaoUpdate),
    resolve: {
      gestacao: GestacaoResolve,
    },
    canActivate: [userRouteAccessService],
  },
];

export default gestacaoRoute;
