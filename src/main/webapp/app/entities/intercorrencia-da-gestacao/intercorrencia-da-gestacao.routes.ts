import { Routes } from '@angular/router';

import { ASC } from 'app/config';
import { userRouteAccessService } from 'app/core/auth';

import IntercorrenciaDaGestacaoResolve from './route/intercorrencia-da-gestacao-routing-resolve.service';

const intercorrenciaDaGestacaoRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/intercorrencia-da-gestacao').then(m => m.IntercorrenciaDaGestacao),
    data: {
      defaultSort: `id,${ASC}`,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/intercorrencia-da-gestacao-detail').then(m => m.IntercorrenciaDaGestacaoDetail),
    resolve: {
      intercorrenciaDaGestacao: IntercorrenciaDaGestacaoResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/intercorrencia-da-gestacao-update').then(m => m.IntercorrenciaDaGestacaoUpdate),
    resolve: {
      intercorrenciaDaGestacao: IntercorrenciaDaGestacaoResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/intercorrencia-da-gestacao-update').then(m => m.IntercorrenciaDaGestacaoUpdate),
    resolve: {
      intercorrenciaDaGestacao: IntercorrenciaDaGestacaoResolve,
    },
    canActivate: [userRouteAccessService],
  },
];

export default intercorrenciaDaGestacaoRoute;
