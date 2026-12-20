import { Routes } from '@angular/router';

import { ASC } from 'app/config';
import { userRouteAccessService } from 'app/core/auth';

import AvaliacaoDaGestacaoResolve from './route/avaliacao-da-gestacao-routing-resolve.service';

const avaliacaoDaGestacaoRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/avaliacao-da-gestacao').then(m => m.AvaliacaoDaGestacao),
    data: {
      defaultSort: `id,${ASC}`,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/avaliacao-da-gestacao-detail').then(m => m.AvaliacaoDaGestacaoDetail),
    resolve: {
      avaliacaoDaGestacao: AvaliacaoDaGestacaoResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/avaliacao-da-gestacao-update').then(m => m.AvaliacaoDaGestacaoUpdate),
    resolve: {
      avaliacaoDaGestacao: AvaliacaoDaGestacaoResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/avaliacao-da-gestacao-update').then(m => m.AvaliacaoDaGestacaoUpdate),
    resolve: {
      avaliacaoDaGestacao: AvaliacaoDaGestacaoResolve,
    },
    canActivate: [userRouteAccessService],
  },
];

export default avaliacaoDaGestacaoRoute;
